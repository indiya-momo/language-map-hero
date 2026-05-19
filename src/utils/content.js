import { C } from "../theme/colors";

export function kataToHira(str = "") {
  return str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

export function isKatakanaWord(value = "") {
  const text = String(value).trim();
  if (!text) return false;
  return [...text].every(
    (char) =>
      (char >= "\u30A0" && char <= "\u30FF") || char === "ー" || char === "・"
  );
}

export function getReadingColor(type) {
  if (type === "on") return C.onColor;
  if (type === "kun") return C.kunColor;
  if (type === "kata") return C.kataColor;
  if (type === "katakana") return C.kataColor;
  return C.goldLight;
}

export function getReadingLabel(type) {
  if (type === "on") return "音";
  if (type === "kun") return "訓";
  if (type === "kata" || type === "katakana") return "カ";
  if (type === "mixed") return "混";
  return "特";
}

export function speakJapanese(text) {
  if (!text || typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export function splitList(value = "") {
  if (Array.isArray(value)) return value;
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function normalizeKanjiChar(value = "") {
  const KANJI_LEGACY_VARIANTS = { 靑: "青" };
  const normalized = String(value).trim().normalize("NFKC");
  return KANJI_LEGACY_VARIANTS[normalized] || normalized;
}

export function getWordKanji(word) {
  if (!word) return [];
  if (Array.isArray(word.kanji)) {
    return word.kanji.map(normalizeKanjiChar).filter(Boolean);
  }
  return splitKanjiList(word.kanji);
}

export function wordHasKanji(word, char) {
  const hub = normalizeKanjiChar(char);
  return getWordKanji(word).some((item) => normalizeKanjiChar(item) === hub);
}

export function getKanjiInfo(kanjiInfo, char) {
  return kanjiInfo[normalizeKanjiChar(char)] || {};
}

export function hasKanjiSheetEntry(kanjiInfo, char) {
  const info = kanjiInfo[normalizeKanjiChar(char)];
  if (!info) return false;
  return Boolean(
    info.meaning ||
      info.koreanName ||
      info.onyomi ||
      info.kunyomi ||
      info.structure ||
      info.note
  );
}

export function splitKanjiList(value = "") {
  return splitList(value)
    .map(normalizeKanjiChar)
    .filter((item) => item && item !== "-" && item !== "ー");
}

export function parseCharacterLines(row, baseKey) {
  const single = String(row[baseKey] || "").trim();
  if (single) {
    return single
      .split(/\r?\n|\|/)
      .map((line) => line.trim())
      .filter(Boolean);
  }

  return [1, 2, 3]
    .map((index) => String(row[`${baseKey}_${index}`] || "").trim())
    .filter(Boolean);
}

export function normalizeWord(row) {
  const kanji = splitKanjiList(row.kanji);
  const readingType =
    row.readingType ||
    (kanji.length === 0 && isKatakanaWord(row.word) ? "katakana" : "on");
  const readingParts = [1, 2, 3, 4]
    .map((index) => ({
      text: row[`reading_part_${index}`],
      type: row[`reading_part_${index}_type`] || readingType,
    }))
    .filter((part) => part.text);
  const reading =
    row.reading ||
    (readingType === "katakana" ? kataToHira(row.word || "") : "");
  const characterLinesJa = parseCharacterLines(row, "character_line_ja");
  const characterLinesKo = parseCharacterLines(row, "character_line_ko");
  const legacyCharacterLine = String(row.characterLine || "").trim();

  return {
    ...row,
    kanji,
    reading,
    tags: splitList(row.tags),
    stars: Number(row.stars || 0),
    readingType,
    readingParts:
      readingParts.length > 0
        ? readingParts
        : [{ text: reading, type: readingType }],
    desc: row.desc || `${row.word}는 ${row.meaning}을 뜻하는 단어.`,
    characterLinesJa:
      characterLinesJa.length > 0
        ? characterLinesJa
        : legacyCharacterLine
          ? [legacyCharacterLine]
          : [],
    characterLinesKo,
  };
}

export function normalizeSituationInput(row) {
  if (row.title_ko || row.selectable_1) {
    return normalizeSituation(row);
  }

  return {
    id: row.id,
    title: row.title || "",
    titleJa: row.titleJa || "",
    description: row.description || "",
    thumbnail: row.thumbnail || row.image || "",
    image: row.image || "",
    kanjiIds: (row.kanjiIds || []).map(normalizeKanjiChar).filter(Boolean),
    wordIds: (row.wordIds || []).filter(Boolean),
    dialogues: row.dialogues || [],
  };
}

export function validateSituations(situations, words) {
  situations.forEach((situation) => {
    const missing = (situation.wordIds || []).filter(
      (id) => id && !words.some((word) => word.id === id)
    );
    if (missing.length > 0) {
      console.warn(
        `[situation:${situation.id}] words 시트에 없는 id:`,
        missing.join(", ")
      );
    }
  });
}

export function normalizeSituation(row) {
  const kanjiIds = [row.kanji_1, row.kanji_2, row.kanji_3, row.kanji_4]
    .map(normalizeKanjiChar)
    .filter(Boolean);
  const wordIds = [
    row.selectable_1,
    row.selectable_2,
    row.selectable_3,
    row.selectable_4,
    row.selectable_5,
    row.selectable_6,
    row.selectable_7,
    row.selectable_8,
  ].filter(Boolean);
  const dialogues = [1, 2, 3, 4, 5]
    .map((i) => ({
      ja: row[`dialogue_${i}_ja`],
      ko: row[`dialogue_${i}_ko`],
    }))
    .filter((line) => line.ja || line.ko);

  return {
    id: row.id,
    title: row.title_ko,
    titleJa: row.title_ja,
    description: row.description || "",
    thumbnail: row.thumbnail || row.image || "",
    image: row.image || "",
    kanjiIds,
    wordIds,
    dialogues,
  };
}

export function normalizeKanji(rows) {
  return rows.reduce((acc, row) => {
    if (!row.char) return acc;
    const char = normalizeKanjiChar(row.char);
    acc[char] = {
      meaning: row.meaning_ko || "",
      koreanName: row.korean_name || row.meaning_ko || "",
      radical: row.radical || "",
      radicalMeaning: row.radical_meaning || "",
      structure: row.structure || "",
      onyomi: row.onyomi || "",
      kunyomi: row.kunyomi || "",
      note: row.note || "",
      stars: Number(row.stars || 0),
      jlpt: row.jlpt || "",
      grade: row.grade || "",
      tags: splitList(row.tags),
      connectedWordIds: splitList(row.connected_word_ids),
      characterId: row.character_id || "",
      characterImage: row.character_image || "",
      characterLinesJa: parseCharacterLines(row, "character_line_ja"),
      characterLinesKo: parseCharacterLines(row, "character_line_ko"),
    };
    return acc;
  }, {});
}


