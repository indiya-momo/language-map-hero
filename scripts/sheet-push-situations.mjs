/**
 * Push public/data/situations.local.json onto the Google Sheet (situations tab).
 * Requires a service account JSON — see docs/google-sheet-write-setup.md
 */
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { columnIndexToA1 } from "./lib/sheet-column.mjs";

const SPREADSHEET_ID =
  process.env.SPREADSHEET_ID || "1vm04PrTvd6WeF_7G0zbeHdw6YP7hUSkechNo9CrYmLI";
const SHEET_NAME = "situations";
const CREDENTIALS_PATH =
  process.env.GOOGLE_SHEETS_CREDENTIALS ||
  path.resolve("secrets/google-sheets-service-account.json");

async function loadJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

function buildHeaderIndex(headerRow) {
  const map = {};
  headerRow.forEach((header, index) => {
    const key = String(header || "").trim();
    if (key) map[key] = index;
  });
  return map;
}

async function getSheetsClient() {
  try {
    await access(CREDENTIALS_PATH);
  } catch {
    console.error(
      "Service account JSON not found.\n" +
        `  Expected: ${CREDENTIALS_PATH}\n` +
        "  Setup: docs/google-sheet-write-setup.md"
    );
    process.exitCode = 1;
    return null;
  }

  const { google } = await import("googleapis");
  const credentials = await loadJson(CREDENTIALS_PATH);
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return google.sheets({ version: "v4", auth: await auth.getClient() });
}

async function main() {
  const sheets = await getSheetsClient();
  if (!sheets) return;

  const localPath = path.resolve("public/data/situations.local.json");
  const localRows = await loadJson(localPath);
  if (!Array.isArray(localRows) || !localRows.length) {
    console.error(`No rows in ${localPath}`);
    process.exitCode = 1;
    return;
  }

  const { data } = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAME}!A:ZZ`,
  });

  const values = data.values || [];
  if (!values.length) {
    console.error(`Sheet "${SHEET_NAME}" is empty.`);
    process.exitCode = 1;
    return;
  }

  const headerIndex = buildHeaderIndex(values[0]);
  const idCol = headerIndex.id;
  if (idCol === undefined) {
    console.error('Header row must include column "id".');
    process.exitCode = 1;
    return;
  }

  const rowById = new Map();
  values.forEach((row, index) => {
    if (index === 0) return;
    const id = String(row[idCol] || "").trim();
    if (id) rowById.set(id, index + 1);
  });

  const dataUpdates = [];
  const skippedColumns = new Set();

  localRows.forEach((patch) => {
    const id = String(patch.id || "").trim();
    if (!id) return;

    const rowNumber = rowById.get(id);
    if (!rowNumber) {
      console.warn(`  ! sheet has no row for id=${id} (skipped)`);
      return;
    }

    Object.entries(patch).forEach(([key, value]) => {
      if (key === "id") return;
      const col = headerIndex[key];
      if (col === undefined) {
        skippedColumns.add(key);
        return;
      }
      const cell = `${columnIndexToA1(col)}${rowNumber}`;
      dataUpdates.push({
        range: `${SHEET_NAME}!${cell}`,
        values: [[String(value ?? "")]],
      });
    });

    console.log(`  ↑ ${id} (row ${rowNumber})`);
  });

  if (skippedColumns.size) {
    console.warn(
      "\nThese columns are not in the sheet header (add them in row 1, then re-run):"
    );
    [...skippedColumns].sort().forEach((key) => console.warn(`  - ${key}`));
  }

  if (!dataUpdates.length) {
    console.log("Nothing to update.");
    return;
  }

  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId: SPREADSHEET_ID,
    requestBody: {
      valueInputOption: "RAW",
      data: dataUpdates,
    },
  });

  console.log(`\nUpdated ${dataUpdates.length} cells on sheet "${SHEET_NAME}".`);
  console.log("Run: npm run sync-data");
}

main().catch((error) => {
  console.error(error.message || error);
  process.exitCode = 1;
});
