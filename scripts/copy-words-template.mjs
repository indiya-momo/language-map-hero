import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tsvPath = path.resolve(root, "docs/templates/words_sheet_template.tsv");

const tsv = await readFile(tsvPath, "utf8");

if (process.platform === "win32") {
  const escaped = tsvPath.replace(/'/g, "''");
  const result = spawnSync(
    "powershell",
    [
      "-NoProfile",
      "-Command",
      `[Console]::OutputEncoding = [Text.UTF8Encoding]::UTF8; Get-Content -LiteralPath '${escaped}' -Raw -Encoding UTF8 | Set-Clipboard`,
    ],
    { encoding: "utf8" }
  );

  if (result.status !== 0) {
    console.error(result.stderr || "Clipboard copy failed");
    process.exitCode = 1;
  } else {
    console.log("TSV copied to clipboard. Paste into Google Sheets at A1 (Ctrl+V).");
  }
} else {
  console.log(tsv);
  console.log("\nCopy the text above and paste into Google Sheets at A1.");
}
