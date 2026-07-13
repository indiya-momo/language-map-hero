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
  if (type === "neutral") return C.text;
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

function extractKatakanaSuffix(surface = "") {
  const match = String(surface).match(/[\u30A0-\u30FFー・]+$/);
  return match ? match[0] : "";
}

function splitHiraganaReadingPrefix(surface = "", reading = "") {
  const match = String(surface).match(/^([ぁ-んー]+)/);
  if (!match) return null;
  const prefixHira = kataToHira(match[1]);
  if (!prefixHira || !String(reading).startsWith(prefixHira)) return null;
  const rest = String(reading).slice(prefixHira.length);
  if (!rest) return null;
  return { prefix: prefixHira, rest };
}

/** Colored yomi line on word cards: お=neutral, kanji reading=on/kun, loanword katakana=neutral. */
export function getWordReadingDisplayParts(word) {
  if (!word) return [];

  const surface = word.word || "";
  const reading = word.reading || "";
  const kanji = getWordKanji(word);
  const readingType = word.readingType || "on";
  const parts = (word.readingParts || []).filter((part) => part.text);

  if (parts.length > 1) {
    return parts.map((part) => ({
      text: part.text,
      type: part.type || readingType,
    }));
  }

  const kataSuffix = extractKatakanaSuffix(surface);
  if (kataSuffix && kanji.length > 0) {
    const kanjiParts = parts.length > 0 ? parts : [{ text: reading, type: readingType }];
    return [
      ...kanjiParts.map((part) => ({
        text: part.text,
        type: part.type || readingType,
      })),
      { text: kataSuffix, type: "neutral" },
    ];
  }

  const prefixSplit = splitHiraganaReadingPrefix(surface, reading);
  if (prefixSplit && kanji.length > 0) {
    const kanjiType = parts[0]?.type || readingType;
    return [
      { text: prefixSplit.prefix, type: "neutral" },
      { text: prefixSplit.rest, type: kanjiType },
    ];
  }

  if (parts.length === 1) {
    return [{ text: parts[0].text, type: parts[0].type || readingType }];
  }

  return reading ? [{ text: reading, type: readingType }] : [];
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
    seriesId: row.seriesId || "",
    seriesTitleKo: row.seriesTitleKo || "",
    episode: Number(row.episode) || 0,
    presentation: row.presentation || "",
    seriesBackground: row.seriesBackground || "",
    autoCharacterId: row.autoCharacterId || "",
    autoCharacterKey: row.autoCharacterKey || "",
    autoPromptLabel: row.autoPromptLabel || "",
    autoPromptJa: row.autoPromptJa || "",
    autoPromptKo: row.autoPromptKo || "",
    sceneCharacterImage: row.sceneCharacterImage || "",
    sceneCharacterPose: row.sceneCharacterPose || "",
    autoPromptCharacterImage: row.autoPromptCharacterImage || "",
    autoPromptPose: row.autoPromptPose || "",
    autoReactionOkImage: row.autoReactionOkImage || "",
    autoReactionOkPose: row.autoReactionOkPose || "",
    autoReactionHmmImage: row.autoReactionHmmImage || "",
    autoReactionHmmPose: row.autoReactionHmmPose || "",
    autoReactionNewImage: row.autoReactionNewImage || "",
    autoReactionNewPose: row.autoReactionNewPose || "",
    kanjiIds: (row.kanjiIds || []).map(normalizeKanjiChar).filter(Boolean),
    wordIds: (row.wordIds || [])
      .map((id) => String(id || "").trim())
      .filter(Boolean),
    dialogues: (row.dialogues || []).map((line) => ({
      ja: line.ja || "",
      ko: line.ko || "",
      characterImage: line.characterImage || "",
      pose: line.pose || "",
    })),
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

const AUTO_REACTION_BUCKETS = ["ok", "hmm", "new"];

export function parseAutoReactionsFromRow(row = {}) {
  const reactions = {};
  AUTO_REACTION_BUCKETS.forEach((bucket) => {
    const lines = [];
    for (let index = 1; index <= 3; index += 1) {
      const ja = String(row[`auto_reaction_${bucket}_ja_${index}`] || "").trim();
      const ko = String(row[`auto_reaction_${bucket}_ko_${index}`] || "").trim();
      if (ja || ko) {
        lines.push({ ja, ko });
      }
    }
    if (lines.length) {
      reactions[bucket] = lines;
    }
  });
  return reactions;
}

export function normalizeSituation(row) {
  const kanjiIds = [1, 2, 3, 4, 5, 6, 7, 8]
    .map((i) => row[`kanji_${i}`])
    .map(normalizeKanjiChar)
    .filter(Boolean);
  const wordIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    .map((i) => String(row[`selectable_${i}`] || "").trim())
    .filter(Boolean);
  return {
    id: row.id,
    title: row.title_ko,
    titleJa: row.title_ja,
    description: row.description || "",
    thumbnail: row.thumbnail || row.image || "",
    image: row.image || "",
    seriesId: row.series_id || "",
    seriesTitleKo: row.series_title_ko || "",
    episode: Number(row.episode) || 0,
    presentation: row.presentation || "",
    seriesBackground: row.series_background || "",
    autoCharacterId: row.auto_character_id || "",
    autoCharacterKey: row.auto_character_key || "",
    autoPromptLabel: row.auto_prompt_label || "",
    autoPromptJa: row.auto_prompt_ja || "",
    autoPromptKo: row.auto_prompt_ko || "",
    sceneCharacterImage: row.scene_character_image || "",
    sceneCharacterPose: row.scene_character_pose || "",
    autoPromptCharacterImage: row.auto_prompt_character_image || "",
    autoPromptPose: row.auto_prompt_pose || "",
    autoReactionOkImage: row.auto_reaction_ok_image || "",
    autoReactionOkPose: row.auto_reaction_ok_pose || "",
    autoReactionHmmImage: row.auto_reaction_hmm_image || "",
    autoReactionHmmPose: row.auto_reaction_hmm_pose || "",
    autoReactionNewImage: row.auto_reaction_new_image || "",
    autoReactionNewPose: row.auto_reaction_new_pose || "",
    autoReactions: parseAutoReactionsFromRow(row),
    kanjiIds,
    wordIds,
    dialogues: [1, 2, 3, 4, 5]
      .map((i) => ({
        ja: row[`dialogue_${i}_ja`],
        ko: row[`dialogue_${i}_ko`],
        characterImage: row[`dialogue_${i}_character_image`] || "",
        pose: row[`dialogue_${i}_pose`] || "",
      }))
      .filter((line) => line.ja || line.ko),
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


