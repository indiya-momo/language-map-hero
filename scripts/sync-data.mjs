import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SPREADSHEET_ID =
  process.env.SPREADSHEET_ID || "1Ru6S5GYoDLg9KgFG4hxbJ7joWjSEcHOWV9JNnlviNfs";

const sheets = [
  { sheetName: "situations", outputPath: "public/data/situations.json" },
  { sheetName: "words", outputPath: "public/data/words.json" },
  { sheetName: "kanji", outputPath: "public/data/kanji.json" },
];

function parseCsv(csv) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < csv.length; i += 1) {
    const char = csv[i];
    const next = csv[i + 1];

    if (char === '"' && inQuotes && next === '"') {
      cell += '"';
      i += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === "," && !inQuotes) {
      row.push(cell);
      cell = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      continue;
    }

    cell += char;
  }

  row.push(cell);
  rows.push(row);

  return rows.filter((items) => items.some((item) => item.trim() !== ""));
}

function rowsToObjects(rows) {
  const [headers, ...dataRows] = rows;
  if (!headers) return [];

  const cleanHeaders = headers.map((header) => header.trim());

  return dataRows
    .map((row) =>
      cleanHeaders.reduce((object, header, index) => {
        if (!header) return object;
        object[header] = (row[index] || "").trim();
        return object;
      }, {})
    )
    .filter((object) => Object.values(object).some((value) => value !== ""));
}

async function fetchSheet(sheetName) {
  const url = new URL(
    `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq`
  );
  url.searchParams.set("tqx", "out:csv");
  url.searchParams.set("sheet", sheetName);
  url.searchParams.set("_", Date.now().toString());

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `${sheetName} fetch failed: ${response.status} ${response.statusText}`
    );
  }

  const csv = await response.text();
  if (csv.includes("<!DOCTYPE html>")) {
    throw new Error(`${sheetName} returned HTML instead of CSV`);
  }

  return rowsToObjects(parseCsv(csv));
}

async function main() {
  console.log(`Syncing Google Sheet: ${SPREADSHEET_ID}`);

  for (const sheet of sheets) {
    const rows = await fetchSheet(sheet.sheetName);
    const outputPath = path.resolve(sheet.outputPath);

    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, `${JSON.stringify(rows, null, 2)}\n`, "utf8");

    console.log(`- ${sheet.sheetName}: ${rows.length} rows -> ${sheet.outputPath}`);
  }

  console.log("Done.");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
