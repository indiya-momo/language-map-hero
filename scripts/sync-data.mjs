import { mkdir, readFile, writeFile } from "node:fs/promises";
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

const KANJI_LEGACY_VARIANTS = {
  靑: "青",
};

function normalizeKanjiChar(value = "") {
  const normalized = String(value).trim().normalize("NFKC");
  return KANJI_LEGACY_VARIANTS[normalized] || normalized;
}

function isGarbageSituationRow(row) {
  const id = String(row.id || "").trim();
  if (!id || id === "id") return true;
  if (String(row.title_ko || "").trim() === "title_ja") return true;
  return false;
}

function normalizeSituationRows(rows) {
  return rows
    .filter((row) => !isGarbageSituationRow(row))
    .map((row) => {
      const next = { ...row };
      for (let index = 1; index <= 8; index += 1) {
        const key = `kanji_${index}`;
        if (next[key]) next[key] = normalizeKanjiChar(next[key]);
      }
      return next;
    });
}

function normalizeKanjiRows(rows) {
  return rows.map((row) => {
    if (!row.char) return row;
    return { ...row, char: normalizeKanjiChar(row.char) };
  });
}

const READING_PATCH_KEYS = new Set([
  "reading",
  "readingType",
  "kanji",
  "reading_part_1",
  "reading_part_1_type",
  "reading_part_2",
  "reading_part_2_type",
  "reading_part_3",
  "reading_part_3_type",
  "reading_part_4",
  "reading_part_4_type",
]);

function kataToHira(value = "") {
  return String(value).replace(/[\u30A1-\u30F6]/g, (char) =>
    String.fromCharCode(char.charCodeAt(0) - 0x60)
  );
}

function isKatakanaWord(value = "") {
  const text = String(value).trim();
  if (!text) return false;
  return [...text].every(
    (char) =>
      (char >= "\u30A0" && char <= "\u30FF") || char === "ー" || char === "・"
  );
}

function hasKanjiColumn(value = "") {
  const text = String(value).trim();
  return Boolean(text && text !== "-");
}

function splitKanjiList(value = "") {
  return String(value)
    .split(",")
    .map((item) => normalizeKanjiChar(item.trim()))
    .filter((item) => item && item !== "-" && item !== "ー");
}

function countReadingParts(row) {
  let count = 0;
  for (let index = 1; index <= 4; index += 1) {
    if (String(row[`reading_part_${index}`] || "").trim()) count += 1;
  }
  return count;
}

function validateWordRowsForKanjiMap(words) {
  words.forEach((row) => {
    if (row.readingType === "katakana" || !hasKanjiColumn(row.kanji)) return;

    const kanji = splitKanjiList(row.kanji);
    const partCount = countReadingParts(row);
    if (kanji.length < 2 || partCount === 0 || partCount === kanji.length) return;

    // 2한자 + part 1개: getWordMiniSegments가 발음을 길이 반으로 나눔 (例: 海老 + えび)
    if (kanji.length === 2 && partCount === 1) return;

    // 熟字訓 등 특수 읽기: 시트를 part 한 덩어리로 둘 수 있음 (맵·미니패는 per-char로 파생)
    if (row.readingType === "special") return;

    console.warn(
      `  ! map reading parts: ${row.id} kanji=${kanji.length} parts=${partCount} (should match 1:1)`
    );
  });
}

function normalizeWordRow(row) {
  const next = { ...row };
  const word = String(next.word || "").trim();

  if (!hasKanjiColumn(next.kanji)) {
    next.kanji = "-";
  }

  if (!next.readingType) {
    if (next.kanji === "-" && isKatakanaWord(word)) {
      next.readingType = "katakana";
    } else if (next.kanji !== "-") {
      next.readingType = "on";
    }
  }

  if (next.readingType === "katakana") {
    next.kanji = "-";
    if (!next.reading && word) {
      next.reading = kataToHira(word);
    }
  }

  return next;
}

function mergeWordReadingPatches(words, patches) {
  if (!patches.length) {
    return words.map(normalizeWordRow);
  }

  const patchById = new Map(patches.map((row) => [row.id, row]));

  return words.map((row) => {
    const patch = patchById.get(row.id);
    if (!patch) return normalizeWordRow(row);

    const merged = { ...row };
    Object.entries(patch).forEach(([key, value]) => {
      if (key === "id" || !READING_PATCH_KEYS.has(key)) return;
      if (value !== undefined && value !== null && String(value).trim() !== "") {
        merged[key] = String(value).trim();
      }
    });
    return normalizeWordRow(merged);
  });
}

function mergeSituationLocalOverlay(situations, localRows) {
  if (!localRows.length) return situations;

  const byId = new Map(situations.map((row) => [row.id, row]));
  localRows.forEach((row) => {
    if (!row.id) return;
    byId.set(row.id, { ...(byId.get(row.id) || {}), ...row });
    console.log(`  ~ local situation: ${row.id}`);
  });

  return [...byId.values()];
}

function mergeWordLocalOverlay(words, localRows) {
  if (!localRows.length) return words;

  const byId = new Map(words.map((row) => [row.id, row]));
  localRows.forEach((row) => {
    if (!row.id) return;
    byId.set(row.id, { ...(byId.get(row.id) || {}), ...row });
    console.log(`  ~ local word: ${row.id}`);
  });

  return [...byId.values()];
}

function mergeWordSupplements(words, situations, supplements, { allowUpsert = false } = {}) {
  const wordIds = new Set(words.map((row) => row.id));
  const referencedIds = new Set();

  situations.forEach((situation) => {
    for (let index = 1; index <= 12; index += 1) {
      const wordId = situation[`selectable_${index}`];
      if (wordId) referencedIds.add(wordId);
    }
  });

  const merged = [...words];
  supplements.forEach((row) => {
    if (!row.id) return;

    const existingIndex = merged.findIndex((item) => item.id === row.id);
    if (existingIndex >= 0) {
      if (!allowUpsert) return;
      merged[existingIndex] = { ...merged[existingIndex], ...row };
      console.log(`  ~ supplement word: ${row.id}`);
      return;
    }

    if (!referencedIds.has(row.id)) return;
    merged.push(row);
    wordIds.add(row.id);
    console.log(`  + supplement word: ${row.id}`);
  });

  return merged;
}

async function loadJsonIfExists(filePath) {
  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch {
    return [];
  }
}

async function writeJson(outputPath, rows) {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(rows, null, 2)}\n`, "utf8");
}

async function main() {
  const localMode = process.argv.includes("--local");
  const dataDir = path.resolve("public/data");

  let situations;
  let words;
  let kanji;

  if (localMode) {
    console.log("Local data mode (Google Sheet skipped).");
    situations = normalizeSituationRows(
      await loadJsonIfExists(path.join(dataDir, "situations.json"))
    );
    words = await loadJsonIfExists(path.join(dataDir, "words.json"));
    kanji = normalizeKanjiRows(await loadJsonIfExists(path.join(dataDir, "kanji.json")));
  } else {
    console.log(`Syncing Google Sheet: ${SPREADSHEET_ID}`);
    situations = normalizeSituationRows(await fetchSheet("situations"));
    words = await fetchSheet("words");
    kanji = normalizeKanjiRows(await fetchSheet("kanji"));
  }

  const localSituations = await loadJsonIfExists(
    path.join(dataDir, "situations.local.json")
  );
  situations = mergeSituationLocalOverlay(situations, localSituations);

  const supplements = await loadJsonIfExists(path.join(dataDir, "words.supplement.json"));
  const readingPatches = await loadJsonIfExists(path.join(dataDir, "words.reading-patch.json"));
  const localWords = await loadJsonIfExists(path.join(dataDir, "words.local.json"));

  words = mergeWordLocalOverlay(words, localWords);
  words = mergeWordSupplements(words, situations, supplements, {
    allowUpsert: localMode,
  });
  words = mergeWordReadingPatches(words, readingPatches);
  validateWordRowsForKanjiMap(words);

  const outputs = [
    { sheetName: "situations", rows: situations, outputPath: "public/data/situations.json" },
    { sheetName: "words", rows: words, outputPath: "public/data/words.json" },
    { sheetName: "kanji", rows: kanji, outputPath: "public/data/kanji.json" },
  ];

  for (const sheet of outputs) {
    const outputPath = path.resolve(sheet.outputPath);
    await writeJson(outputPath, sheet.rows);
    console.log(`- ${sheet.sheetName}: ${sheet.rows.length} rows -> ${sheet.outputPath}`);
  }

  console.log(localMode ? "Done (local)." : "Done.");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
