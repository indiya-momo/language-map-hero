import React, { useEffect, useState, useCallback, useRef } from "react";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const INITIAL_KANJI_INFO = {
  学: { meaning: "배울 학", onyomi: "ガク", kunyomi: "まな" },
  校: { meaning: "학교 교", onyomi: "コウ", kunyomi: "" },
  生: { meaning: "날 생", onyomi: "セイ", kunyomi: "い" },
  先: { meaning: "먼저 선", onyomi: "セン", kunyomi: "さき" },
  大: { meaning: "클 대", onyomi: "ダイ", kunyomi: "おお" },
  日: { meaning: "날 일", onyomi: "ニチ", kunyomi: "ひ" },
  本: { meaning: "근본 본", onyomi: "ホン", kunyomi: "もと" },
  語: { meaning: "말씀 어", onyomi: "ゴ", kunyomi: "かた" },
  山: { meaning: "메 산", onyomi: "サン", kunyomi: "やま" },
  火: { meaning: "불 화", onyomi: "カ", kunyomi: "ひ" },
  水: { meaning: "물 수", onyomi: "スイ", kunyomi: "みず" },
  牛: { meaning: "소 우", onyomi: "ギュウ", kunyomi: "うし" },
  乳: { meaning: "젖 유", onyomi: "ニュウ", kunyomi: "ちち" },
  緑: { meaning: "초록 록", onyomi: "リョク", kunyomi: "みどり" },
  茶: { meaning: "차 다", onyomi: "チャ", kunyomi: "" },
  紅: { meaning: "붉을 홍", onyomi: "コウ", kunyomi: "べに" },
  人: { meaning: "사람 인", onyomi: "ジン", kunyomi: "ひと" },
  口: { meaning: "입 구", onyomi: "コウ", kunyomi: "くち" },
  手: { meaning: "손 수", onyomi: "シュ", kunyomi: "て" },
  足: { meaning: "발 족", onyomi: "ソク", kunyomi: "あし" },
};

const INITIAL_WORDS = [
  {
    id: "w1",
    word: "学校",
    reading: "がっこう",
    meaning: "학교",
    kanji: ["学", "校"],
    readingType: "on",
    desc: "학생들이 공부하는 곳.",
  },
  {
    id: "w2",
    word: "学生",
    reading: "がくせい",
    meaning: "학생",
    kanji: ["学", "生"],
    readingType: "on",
    desc: "공부를 하는 사람.",
  },
  {
    id: "w3",
    word: "先生",
    reading: "せんせい",
    meaning: "선생님",
    kanji: ["先", "生"],
    readingType: "on",
    desc: "가르치는 사람.",
  },
  {
    id: "w4",
    word: "大学",
    reading: "だいがく",
    meaning: "대학교",
    kanji: ["大", "学"],
    readingType: "on",
    desc: "고등학교 이후 진학하는 기관.",
  },
  {
    id: "w5",
    word: "日本語",
    reading: "にほんご",
    meaning: "일본어",
    kanji: ["日", "本", "語"],
    readingType: "on",
    desc: "일본에서 사용하는 언어.",
  },
  {
    id: "w6",
    word: "日本",
    reading: "にほん",
    meaning: "일본",
    kanji: ["日", "本"],
    readingType: "on",
    desc: "동아시아의 섬나라.",
  },
  {
    id: "w7",
    word: "火山",
    reading: "かざん",
    meaning: "화산",
    kanji: ["火", "山"],
    readingType: "on",
    desc: "마그마가 분출하는 산.",
  },
  {
    id: "w8",
    word: "水口",
    reading: "みずぐち",
    meaning: "수도꼭지",
    kanji: ["水", "口"],
    readingType: "kun",
    desc: "물이 나오는 입구.",
  },
  {
    id: "w9",
    word: "人口",
    reading: "じんこう",
    meaning: "인구",
    kanji: ["人", "口"],
    readingType: "on",
    desc: "어떤 지역에 사는 사람의 수.",
  },
  {
    id: "w10",
    word: "手足",
    reading: "てあし",
    meaning: "손발",
    kanji: ["手", "足"],
    readingType: "kun",
    desc: "손과 발을 함께 이르는 말.",
  },
  {
    id: "w_gyunyu",
    word: "牛乳",
    reading: "ぎゅうにゅう",
    meaning: "우유",
    kanji: ["牛", "乳"],
    readingType: "on",
    breakdown: "牛(ぎゅう) + 乳(にゅう)",
    learningPoint: "牛乳는 한 글자씩 따로 해석하기보다 ぎゅうにゅう로 통째로 외우는 고정 단어.",
    characterLine: "...맛있어. 6점.",
    exampleJa: "牛乳を買います。",
    exampleKo: "우유를 삽니다.",
    desc: "편의점 음료 코너에서 자주 보는 기본 단어.",
  },
  {
    id: "w_ryokucha",
    word: "緑茶",
    reading: "りょくちゃ",
    meaning: "녹차",
    kanji: ["緑", "茶"],
    readingType: "on",
    breakdown: "緑(りょく) + 茶(ちゃ)",
    learningPoint: "茶가 들어간 단어들은 お茶, 紅茶처럼 차 종류로 확장된다.",
    characterLine: "お茶、買う。緑茶。",
    exampleJa: "緑茶をください。",
    exampleKo: "녹차 주세요.",
    desc: "緑은 초록, 茶는 차. 둘이 합쳐 녹차.",
  },
  {
    id: "w_kocha",
    word: "紅茶",
    reading: "こうちゃ",
    meaning: "홍차",
    kanji: ["紅", "茶"],
    readingType: "on",
    breakdown: "紅(こう) + 茶(ちゃ)",
    learningPoint: "緑茶와 같은 茶 계열 단어. 앞 글자가 차 종류를 바꾼다.",
    characterLine: "...お茶?",
    exampleJa: "紅茶もあります。",
    exampleKo: "홍차도 있어요.",
    desc: "紅은 붉은색, 茶는 차. 둘이 합쳐 홍차.",
  },
  {
    id: "w_ocha",
    word: "お茶",
    reading: "おちゃ",
    meaning: "차",
    kanji: ["茶"],
    readingType: "on",
    breakdown: "お + 茶(ちゃ)",
    learningPoint: "일상에서는 茶 앞에 お를 붙여 お茶라고 자주 말한다.",
    characterLine: "...お茶?",
    exampleJa: "お茶を飲みます。",
    exampleKo: "차를 마십니다.",
    desc: "차를 부드럽게 말하는 기본 표현.",
  },
];

const INITIAL_SITUATIONS = [
  {
    id: "conbini_drinks",
    title: "편의점 음료",
    titleJa: "コンビニの飲み物",
    description: "고양이가 음료 코너에서 무엇을 살지 고르는 장면",
    thumbnail: "",
    image: "",
    kanjiIds: ["水", "茶"],
    wordIds: ["w_mizu", "w_gyunyu", "w_ryokucha", "w_kocha"],
    dialogues: [
      { ja: "水？", ko: "물?" },
      { ja: "...お茶？", ko: "...차?" },
      { ja: "牛乳は...今はいい。", ko: "우유는... 지금은 됐어." },
      { ja: "お茶、買う。緑茶。", ko: "차, 살래. 녹차." },
      { ja: "...美味しい。6点。", ko: "...맛있어. 6점." },
    ],
  },
  {
    id: "school",
    title: "学校",
    thumbnail: "",
    image: "",
    wordIds: ["w1", "w2", "w4"],
  },
  {
    id: "home",
    title: "家の中",
    thumbnail: "",
    image: "",
    wordIds: ["w8", "w10"],
  },
];

// ─────────────────────────────────────────────
// 색상
// ─────────────────────────────────────────────
const C = {
  bg: "#f5f3ee",
  panel: "#ffffff",
  border: "#ddd8cc",
  gold: "#8a6d22",
  goldLight: "#a8842a",
  brown: "#7a5c2e",
  brownDark: "#ebe4d4",
  brownLight: "#9a7b3a",
  gray: "#eceae4",
  grayMid: "#d8d4cc",
  grayLight: "#6a665c",
  text: "#1c1a16",
  textDim: "#5a5648",
  textMuted: "#8a8472",
  green: "#3d7a52",
  onColor: "#c53030",
  kunColor: "#2563eb",
  cardInset: "#f0ece4",
  illoBg: "#e8e6e0",
};

// ─────────────────────────────────────────────
// 헬퍼
// ─────────────────────────────────────────────
function kataToHira(str = "") {
  return str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function getReadingColor(type) {
  if (type === "on") return C.onColor;
  if (type === "kun") return C.kunColor;
  return C.goldLight;
}

function getReadingLabel(type) {
  if (type === "on") return "音";
  if (type === "kun") return "訓";
  return "特";
}

const MAP_CATEGORY_STYLES = {
  편의점: {
    label: "편의점",
    ja: "コンビニ",
    color: "#c49a3a",
    bg: "rgba(240, 220, 168, 0.34)",
  },
  교통: {
    label: "교통",
    ja: "駅・交通",
    color: "#5f7fb8",
    bg: "rgba(184, 207, 240, 0.28)",
  },
  음식: {
    label: "음식",
    ja: "食べ物",
    color: "#b57a48",
    bg: "rgba(239, 202, 170, 0.28)",
  },
  여행: {
    label: "여행",
    ja: "旅行",
    color: "#6f9f7a",
    bg: "rgba(194, 226, 196, 0.26)",
  },
  기타: {
    label: "기타",
    ja: "その他",
    color: "#8a8472",
    bg: "rgba(210, 206, 194, 0.26)",
  },
};

function getMapCategory(word) {
  const tags = word.tags || [];
  return tags[0] || "기타";
}

function speakJapanese(text) {
  if (!text || typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

function splitList(value = "") {
  if (Array.isArray(value)) return value;
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeKanjiChar(value = "") {
  return String(value).trim().normalize("NFKC");
}

function splitKanjiList(value = "") {
  return splitList(value)
    .map(normalizeKanjiChar)
    .filter((item) => item && item !== "-" && item !== "ー");
}

function normalizeWord(row) {
  const readingType = row.readingType || "on";
  const readingParts = [1, 2, 3, 4]
    .map((index) => ({
      text: row[`reading_part_${index}`],
      type: row[`reading_part_${index}_type`] || readingType,
    }))
    .filter((part) => part.text);

  return {
    ...row,
    kanji: splitKanjiList(row.kanji),
    tags: splitList(row.tags),
    stars: Number(row.stars || 0),
    readingType,
    readingParts:
      readingParts.length > 0
        ? readingParts
        : [{ text: row.reading || "", type: readingType }],
    desc: row.desc || `${row.word}는 ${row.meaning}을 뜻하는 단어.`,
    characterLinesJa: [
      row.character_line_ja_1,
      row.character_line_ja_2,
      row.character_line_ja_3,
    ].filter(Boolean),
    characterLinesKo: [
      row.character_line_ko_1,
      row.character_line_ko_2,
      row.character_line_ko_3,
    ].filter(Boolean),
  };
}

function normalizeSituation(row) {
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

function normalizeKanji(rows) {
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
      characterLinesJa: [
        row.character_line_ja_1,
        row.character_line_ja_2,
        row.character_line_ja_3,
      ].filter(Boolean),
      characterLinesKo: [
        row.character_line_ko_1,
        row.character_line_ko_2,
        row.character_line_ko_3,
      ].filter(Boolean),
    };
    return acc;
  }, {});
}

// ─────────────────────────────────────────────
// 벽돌 한자 셀
// ─────────────────────────────────────────────
function BrickChar({ ch, isBrown, size = 40 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.14,
        flexShrink: 0,
        background: isBrown
          ? `linear-gradient(145deg, ${C.brownLight}, ${C.brown})`
          : `linear-gradient(145deg, ${C.gray}, ${C.grayMid})`,
        border: isBrown
          ? `1.5px solid ${C.goldLight}66`
          : `1.5px solid ${C.grayLight}33`,
        boxShadow: isBrown
          ? `0 3px 8px #00000055, inset 0 1px 0 ${C.goldLight}22`
          : `0 2px 4px #00000044, inset 0 1px 0 #ffffff06`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontSize: size * 0.52,
          fontFamily: "'Noto Serif JP', serif",
          fontWeight: 700,
          color: isBrown ? C.goldLight : C.grayLight,
          textShadow: isBrown ? "0 1px 4px #00000099" : "none",
          lineHeight: 1,
        }}
      >
        {ch}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAP SCREEN
// ─────────────────────────────────────────────
const MAP_FIXED_KANJI_LAYOUT = {
  水: { x: 80, y: 90 },
  牛: { x: 300, y: 90 },
  乳: { x: 520, y: 90 },
  緑: { x: 80, y: 310 },
  茶: { x: 300, y: 310 },
  紅: { x: 520, y: 310 },
  海: { x: 80, y: 540 },
  老: { x: 300, y: 540 },
  玉: { x: 520, y: 540 },
  子: { x: 740, y: 540 },
  駅: { x: 80, y: 800 },
  入: { x: 300, y: 800 },
  口: { x: 520, y: 800 },
  出: { x: 300, y: 1020 },
  切: { x: 80, y: 1020 },
  符: { x: 520, y: 1020 },
};

const MAP_FIXED_WORD_LAYOUT = {
  w_omizu: { x: 20, y: 190 },
  w_gyunyu: { x: 410, y: 124 },
  w_ryokucha: { x: 190, y: 344 },
  w_ocha: { x: 410, y: 344 },
  w_kocha: { x: 630, y: 344 },
  w_eki: { x: 190, y: 834 },
  w_iriguchi: { x: 156, y: 834 },
  w_deguchi: { x: 156, y: 1054 },
  w_kippu: { x: 190, y: 1054 },
  w_ebi: { x: 190, y: 674 },
  w_tamago: { x: 410, y: 574 },
};

function buildKanjiMap(learnedWords, learnedKanji = new Set(), allWords = []) {
  const kanjiSet = new Set();
  (allWords.length ? allWords : learnedWords).forEach((w) =>
    w.kanji.forEach((k) => kanjiSet.add(k))
  );
  learnedKanji.forEach((k) => kanjiSet.add(normalizeKanjiChar(k)));
  const kanjiArr = [...kanjiSet];
  const learnedWordIds = new Set(learnedWords.map((word) => word.id));
  const displayWords = (allWords.length ? allWords : learnedWords)
    .filter((word) => word.kanji.length > 0)
    .filter(
      (word) => learnedWordIds.has(word.id) || word.kanji.some((k) => kanjiSet.has(k))
    );

  const kanjiPos = {};
  kanjiArr.forEach((k, i) => {
    const fixed = MAP_FIXED_KANJI_LAYOUT[k];
    kanjiPos[k] =
      fixed || {
        x: 80 + (i % 4) * 220,
        y: 1240 + Math.floor(i / 4) * 220,
      };
  });

  const wordPos = {};
  const wordsByKanji = {};
  kanjiArr.forEach((k) => {
    wordsByKanji[k] = { on: [], kun: [], special: [] };
  });

  displayWords.forEach((w) => {
    w.kanji.forEach((k) => {
      if (wordsByKanji[k]) {
        if (w.readingType === "on") wordsByKanji[k].on.push(w);
        else if (w.readingType === "kun") wordsByKanji[k].kun.push(w);
        else wordsByKanji[k].special.push(w);
      }
    });
  });

  const occupiedWordRects = [];
  const wordW = 108;
  const wordH = 78;
  const wordGap = 12;
  Object.values(kanjiPos).forEach((kp) => {
    occupiedWordRects.push({
      x: kp.x - 42,
      y: kp.y,
      width: 160,
      height: 132,
    });
  });
  const overlapsExistingWord = (rect) =>
    occupiedWordRects.some(
      (other) =>
        rect.x < other.x + other.width + wordGap &&
        rect.x + rect.width + wordGap > other.x &&
        rect.y < other.y + other.height + wordGap &&
        rect.y + rect.height + wordGap > other.y
    );
  const placeWord = (word, candidates) => {
    let rect = null;
    for (const candidate of candidates) {
      const next = {
        x: Math.max(20, candidate.x),
        y: Math.max(20, candidate.y),
        width: wordW,
        height: wordH,
      };
      if (!overlapsExistingWord(next)) {
        rect = next;
        break;
      }
    }

    if (!rect) {
      rect = {
        x: Math.max(20, candidates[0].x),
        y: Math.max(20, candidates[0].y),
        width: wordW,
        height: wordH,
      };
      while (overlapsExistingWord(rect)) {
        rect.y += wordH + wordGap;
      }
    }

    occupiedWordRects.push(rect);
    wordPos[word.id] = { x: rect.x, y: rect.y };
  };

  displayWords.forEach((word) => {
    const fixed = MAP_FIXED_WORD_LAYOUT[word.id];
    if (fixed) {
      const rect = { x: fixed.x, y: fixed.y, width: wordW, height: wordH };
      occupiedWordRects.push(rect);
      wordPos[word.id] = { x: rect.x, y: rect.y };
      return;
    }

    const anchor = kanjiPos[word.kanji[0]];
    if (!anchor || wordPos[word.id]) return;

    if (word.readingType === "kun") {
      const x = anchor.x - wordW - 36;
      placeWord(word, [
        { x, y: anchor.y + 30 },
        { x, y: anchor.y + 124 },
        { x, y: anchor.y - 64 },
        { x, y: anchor.y + 218 },
      ]);
      return;
    }

    if (word.readingType === "on") {
      const x = anchor.x + 76 + 36;
      placeWord(word, [
        { x, y: anchor.y + 30 },
        { x, y: anchor.y + 124 },
        { x, y: anchor.y - 64 },
        { x, y: anchor.y + 218 },
      ]);
      return;
    }

    const x = anchor.x + 38 - wordW / 2;
    placeWord(word, [
      { x, y: anchor.y + 142 },
      { x, y: anchor.y + 236 },
      { x: anchor.x - wordW - 36, y: anchor.y + 30 },
      { x: anchor.x + 76 + 36, y: anchor.y + 30 },
    ]);
  });

  const categoryBounds = {};
  const includeCategoryRect = (category, x, y, width, height) => {
    if (!categoryBounds[category]) {
      categoryBounds[category] = {
        minX: x,
        minY: y,
        maxX: x + width,
        maxY: y + height,
      };
      return;
    }

    categoryBounds[category].minX = Math.min(categoryBounds[category].minX, x);
    categoryBounds[category].minY = Math.min(categoryBounds[category].minY, y);
    categoryBounds[category].maxX = Math.max(
      categoryBounds[category].maxX,
      x + width
    );
    categoryBounds[category].maxY = Math.max(
      categoryBounds[category].maxY,
      y + height
    );
  };

  displayWords.forEach((word) => {
    const wp = wordPos[word.id];
    if (!wp) return;

    const category = getMapCategory(word);
    includeCategoryRect(category, wp.x, wp.y, 108, 78);
    word.kanji.forEach((k) => {
      const kp = kanjiPos[k];
      if (kp) includeCategoryRect(category, kp.x - 34, kp.y, 144, 124);
    });
  });

  const categoryRegions = Object.entries(categoryBounds).map(
    ([category, bounds]) => {
      const style = MAP_CATEGORY_STYLES[category] || MAP_CATEGORY_STYLES.기타;
      const paddingX = 58;
      const paddingY = 46;
      return {
        category,
        ...style,
        x: bounds.minX - paddingX,
        y: bounds.minY - paddingY,
        width: bounds.maxX - bounds.minX + paddingX * 2,
        height: bounds.maxY - bounds.minY + paddingY * 2,
      };
    }
  );

  const canvasW =
    Math.max(
      ...Object.values(kanjiPos).map((p) => p.x + 170),
      ...Object.values(wordPos).map((p) => p.x + wordW + 60)
    ) + 80;
  const canvasH =
    Math.max(
      ...Object.values(kanjiPos).map((p) => p.y + 160),
      ...Object.values(wordPos).map((p) => p.y + wordH + 60)
    ) + 80;

  return {
    kanjiPos,
    wordPos,
    displayWords,
    kanjiArr,
    wordsByKanji,
    categoryRegions,
    canvasW,
    canvasH,
  };
}

function MapScreen({ learned, learnedKanji, words, kanjiInfo }) {
  const [mapMode, setMapMode] = useState("zone");
  const offsetRef = useRef({ x: 0, y: 0 });
  const [offsetState, setOffsetState] = useState({ x: 0, y: 0 });
  const [selectedKanji, setSelectedKanji] = useState(null);
  const [selectedWordId, setSelectedWordId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const panStart = useRef(null);
  const isPanning = useRef(false);

  const mapSourceWords = words.filter((w) => w.kanji.length > 0);
  const categorySummaries = Object.values(
    mapSourceWords.reduce((acc, word) => {
      const category = getMapCategory(word);
      if (!acc[category]) {
        const style = MAP_CATEGORY_STYLES[category] || MAP_CATEGORY_STYLES.기타;
        acc[category] = {
          category,
          ...style,
          words: [],
          kanji: new Set(),
        };
      }
      acc[category].words.push(word);
      word.kanji.forEach((k) => acc[category].kanji.add(k));
      return acc;
    }, {})
  );
  const selectedCategoryWords = selectedCategory
    ? mapSourceWords.filter((word) => (word.tags || []).includes(selectedCategory))
    : mapSourceWords;
  const learnedWords = selectedCategoryWords.filter((w) => learned.has(w.id));
  const mapWords = learnedWords.filter((w) => w.kanji.length > 0);
  const hasMapContent = mapSourceWords.length > 0 || learnedKanji.size > 0;

  const handlePointerDown = useCallback((e) => {
    if (e.target.closest("button")) return;
    isPanning.current = true;
    panStart.current = {
      cx: e.clientX,
      cy: e.clientY,
      ox: offsetRef.current.x,
      oy: offsetRef.current.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (!isPanning.current || !panStart.current) return;
    const nx = panStart.current.ox + e.clientX - panStart.current.cx;
    const ny = panStart.current.oy + e.clientY - panStart.current.cy;
    offsetRef.current = { x: nx, y: ny };
    setOffsetState({ x: nx, y: ny });
  }, []);

  const handlePointerUp = useCallback(() => {
    isPanning.current = false;
    panStart.current = null;
  }, []);

  if (!hasMapContent) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          opacity: 0.4,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontFamily: "'Noto Serif JP', serif",
            color: C.grayMid,
          }}
        >
          漢
        </div>
        <div style={{ fontSize: 13, color: C.textMuted }}>
          한자가 연결된 단어를 학습하면 지도가 펼쳐집니다
        </div>
      </div>
    );
  }

  const modeToggle = (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: 4,
        background: "rgba(255,255,255,.72)",
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        padding: 4,
        boxShadow: "0 8px 18px rgba(70,54,30,.08)",
      }}
    >
      {[
        ["zone", "구역 맵"],
        ["kanji", "한자 맵"],
      ].map(([key, label]) => (
        <button
          key={key}
          type="button"
          onClick={() => {
            setMapMode(key);
            setSelectedKanji(null);
            setSelectedWordId(null);
            if (key === "kanji") setSelectedCategory(null);
            offsetRef.current = { x: 0, y: 0 };
            setOffsetState({ x: 0, y: 0 });
          }}
          style={{
            border: "none",
            borderRadius: 12,
            background: mapMode === key ? C.brownDark : "transparent",
            color: mapMode === key ? C.goldLight : C.textMuted,
            padding: "7px 14px",
            fontSize: 12,
            fontWeight: 900,
            cursor: "pointer",
            minWidth: 76,
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );

  if (mapMode === "zone") {
    if (selectedCategory) {
      const summary = categorySummaries.find(
        (item) => item.category === selectedCategory
      );
      const zoneWords = mapSourceWords.filter((word) =>
        (word.tags || []).includes(selectedCategory)
      );
      const learnedCount = zoneWords.filter((word) => learned.has(word.id)).length;
      const progress =
        zoneWords.length > 0 ? Math.round((learnedCount / zoneWords.length) * 100) : 0;
      const style = summary || MAP_CATEGORY_STYLES.기타;

      return (
        <div
          style={{
            height: "100%",
            overflow: "auto",
            padding: 16,
            background:
              "linear-gradient(180deg, #f8f4e8 0%, #f2ead8 52%, #eef1df 100%)",
          }}
        >
          <div style={{ maxWidth: 520, margin: "0 auto", display: "grid", gap: 14 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                style={{
                  border: `1px solid ${C.border}`,
                  borderRadius: 999,
                  background: "rgba(255,255,255,.82)",
                  color: C.text,
                  padding: "8px 12px",
                  fontSize: 12,
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                ← 구역 목록
              </button>
              {modeToggle}
            </div>

            <div
              style={{
                borderRadius: 26,
                background: `linear-gradient(135deg, ${style.bg}, rgba(255,255,255,.78))`,
                border: `1.5px solid ${style.color}33`,
                padding: 18,
                boxShadow: `0 14px 28px ${style.color}18`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ color: C.text, fontSize: 22, fontWeight: 900 }}>
                    {style.label} 구역
                  </div>
                  <div style={{ color: style.color, fontSize: 12, fontWeight: 800 }}>
                    {style.ja}
                  </div>
                  <div style={{ color: C.textMuted, fontSize: 12, marginTop: 8 }}>
                    이 태그에 들어있는 카드들이 모이는 곳
                  </div>
                </div>
                <div
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: "50%",
                    background: `conic-gradient(${style.color} ${progress * 3.6}deg, rgba(255,255,255,.62) 0deg)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "inset 0 0 0 7px rgba(255,255,255,.62)",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,.86)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      color: C.text,
                      fontWeight: 900,
                    }}
                  >
                    <span>{learnedCount}</span>
                    <span style={{ fontSize: 10, color: C.textMuted }}>
                      / {zoneWords.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 10,
              }}
            >
              {zoneWords.map((word) => {
                const isLearnedWord = learned.has(word.id);
                return (
                  <div
                    key={word.id}
                    style={{
                      minHeight: 106,
                      background: isLearnedWord
                        ? C.panel
                        : "rgba(255,255,255,.42)",
                      border: `2px solid ${isLearnedWord ? C.border : `${C.border}88`}`,
                      borderRadius: 18,
                      padding: "12px 14px",
                      boxShadow: isLearnedWord
                        ? "0 10px 22px rgba(40,32,18,0.08)"
                        : "none",
                      opacity: isLearnedWord ? 1 : 0.58,
                    }}
                  >
                    <div
                      style={{
                        color: C.textMuted,
                        fontSize: 12,
                        minHeight: 16,
                        fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                      }}
                    >
                      {isLearnedWord ? word.reading : "???"}
                    </div>
                    <div
                      style={{
                        color: C.gold,
                        fontFamily: "'Noto Serif JP', serif",
                        fontSize: 30,
                        fontWeight: 900,
                        lineHeight: 1.08,
                        marginTop: 2,
                      }}
                    >
                      {isLearnedWord ? word.word : "?"}
                    </div>
                    <div style={{ color: C.text, fontSize: 13, marginTop: 6 }}>
                      {isLearnedWord ? word.meaning : "아직 발견 전"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    const zonePositions = [
      { left: "8%", top: 42, rotate: "-4deg" },
      { right: "8%", top: 82, rotate: "5deg" },
      { left: "14%", top: 250, rotate: "3deg" },
      { right: "12%", top: 294, rotate: "-5deg" },
      { left: "28%", top: 470, rotate: "2deg" },
    ];
    const previewKanji = [
      ...new Set(mapSourceWords.flatMap((word) => word.kanji)),
    ].slice(0, 8);
    const previewWords = mapSourceWords.slice(0, 4);

    return (
      <div
        style={{
          height: "100%",
          overflow: "auto",
          background:
            "linear-gradient(180deg, #f8f4e8 0%, #f2ead8 52%, #eef1df 100%)",
          position: "relative",
          padding: "18px 16px 26px",
        }}
      >
        <div
          style={{
            maxWidth: 520,
            minHeight: 640,
            margin: "0 auto",
            position: "relative",
            borderRadius: 28,
            overflow: "hidden",
            background:
              "radial-gradient(circle at 18% 18%, rgba(158,190,138,.34), transparent 28%), radial-gradient(circle at 78% 28%, rgba(226,185,132,.34), transparent 26%), radial-gradient(circle at 35% 72%, rgba(145,190,210,.30), transparent 28%), #f7f1df",
            border: `1px solid ${C.border}`,
            boxShadow: "0 18px 42px rgba(70,54,30,0.12)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.35,
              backgroundImage:
                "linear-gradient(rgba(130,110,72,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(130,110,72,.12) 1px, transparent 1px)",
              backgroundSize: "42px 42px",
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 1,
              padding: "20px 18px 0",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    color: C.gold,
                    fontWeight: 900,
                    fontSize: 20,
                    letterSpacing: "-.03em",
                  }}
                >
                  일본어 탐험 지도
                </div>
                <div style={{ color: C.textMuted, fontSize: 12, marginTop: 4 }}>
                  구역을 골라 한자 세계를 열어봐요
                </div>
              </div>
            </div>
          </div>

          {categorySummaries.map((summary, index) => {
            const learnedCount = summary.words.filter((word) =>
              learned.has(word.id)
            ).length;
            const progress =
              summary.words.length > 0
                ? Math.round((learnedCount / summary.words.length) * 100)
                : 0;
            const pos = zonePositions[index % zonePositions.length];

            return (
              <button
                key={summary.category}
                type="button"
                onClick={() => {
                  setSelectedCategory(summary.category);
                  setSelectedKanji(null);
                  setSelectedWordId(null);
                  offsetRef.current = { x: 0, y: 0 };
                  setOffsetState({ x: 0, y: 0 });
                }}
                style={{
                  position: "absolute",
                  ...pos,
                  width: 178,
                  minHeight: 146,
                  border: `1.5px solid ${summary.color}33`,
                  borderRadius: "48% 42% 44% 50%",
                  background: `linear-gradient(145deg, ${summary.bg}, rgba(255,255,255,.72))`,
                  boxShadow: `0 14px 28px ${summary.color}18, inset 0 0 0 1px rgba(255,255,255,.42)`,
                  padding: 16,
                  cursor: "pointer",
                  transform: `rotate(${pos.rotate})`,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: 30,
                    marginBottom: 6,
                    filter: "drop-shadow(0 3px 3px rgba(80,60,30,.12))",
                  }}
                >
                  {summary.category.includes("교통")
                    ? "🚉"
                    : summary.category.includes("여행")
                      ? "🧳"
                      : summary.category.includes("음식")
                        ? "🍙"
                        : "🏪"}
                </div>
                <div
                  style={{
                    color: C.text,
                    fontWeight: 900,
                    fontSize: 15,
                  }}
                >
                  {summary.label} 구역
                </div>
                <div
                  style={{
                    color: summary.color,
                    fontSize: 11,
                    fontWeight: 800,
                    marginTop: 2,
                  }}
                >
                  {summary.ja}
                </div>
                <div
                  style={{
                    margin: "10px auto 0",
                    width: 86,
                    height: 86,
                    borderRadius: "50%",
                    background: `conic-gradient(${summary.color} ${progress * 3.6}deg, rgba(255,255,255,.62) 0deg)`,
                    border: `1px solid ${summary.color}22`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "inset 0 0 0 7px rgba(255,255,255,.62)",
                  }}
                >
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,.82)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      color: C.text,
                      fontWeight: 900,
                      lineHeight: 1.05,
                    }}
                  >
                    <span style={{ fontSize: 17 }}>{learnedCount}</span>
                    <span style={{ fontSize: 10, color: C.textMuted }}>
                      / {summary.words.length}
                    </span>
                  </div>
                </div>
                <div style={{ color: C.textMuted, fontSize: 11, marginTop: 6 }}>
                  {progress}% · 한자 {summary.kanji.size}개
                </div>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            setMapMode("kanji");
            setSelectedCategory(null);
            setSelectedKanji(null);
            setSelectedWordId(null);
            offsetRef.current = { x: 0, y: 0 };
            setOffsetState({ x: 0, y: 0 });
          }}
          style={{
            maxWidth: 520,
            width: "100%",
            minHeight: 260,
            margin: "18px auto 0",
            display: "block",
            border: `1px solid ${C.border}`,
            borderRadius: 28,
            background:
              "linear-gradient(180deg, rgba(255,255,255,.72), rgba(245,238,220,.82))",
            boxShadow: "0 18px 42px rgba(70,54,30,0.10)",
            padding: 18,
            cursor: "pointer",
            textAlign: "left",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.32,
              backgroundImage:
                "linear-gradient(rgba(130,110,72,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(130,110,72,.12) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }}
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div>
                <div style={{ color: C.gold, fontSize: 20, fontWeight: 900 }}>
                  한자 맵
                </div>
                <div style={{ color: C.textMuted, fontSize: 12, marginTop: 4 }}>
                  한자와 단어의 연결을 퍼즐처럼 보기
                </div>
              </div>
              <div
                style={{
                  borderRadius: 999,
                  background: C.brownDark,
                  color: C.goldLight,
                  padding: "8px 12px",
                  fontSize: 12,
                  fontWeight: 900,
                }}
              >
                열기
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 18,
              }}
            >
              {previewKanji.map((char) => {
                const isLearnedKanji =
                  learnedKanji.has(char) ||
                  mapWords.some((word) => word.kanji.includes(char));
                return (
                  <div
                    key={char}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 14,
                      background: "#f0e6c8",
                      border: "2px solid #f0e6c8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: C.gold,
                      fontFamily: "'Noto Serif JP', serif",
                      fontSize: 30,
                      fontWeight: 900,
                      opacity: isLearnedKanji ? 1 : 0.38,
                    }}
                  >
                    {char}
                  </div>
                );
              })}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 8,
                marginTop: 14,
              }}
            >
              {previewWords.map((word) => {
                const isLearnedWord = learned.has(word.id);
                return (
                  <div
                    key={word.id}
                    style={{
                      minHeight: 48,
                      borderRadius: 14,
                      background: isLearnedWord
                        ? C.panel
                        : "rgba(255,255,255,.42)",
                      border: `1.5px solid ${C.border}`,
                      padding: "8px 10px",
                      opacity: isLearnedWord ? 1 : 0.44,
                    }}
                  >
                    <div
                      style={{
                        color: C.gold,
                        fontFamily: "'Noto Serif JP', serif",
                        fontSize: 20,
                        fontWeight: 900,
                        lineHeight: 1.05,
                      }}
                    >
                      {isLearnedWord ? word.word : "?"}
                    </div>
                    <div style={{ color: C.textMuted, fontSize: 11, marginTop: 2 }}>
                      {isLearnedWord ? word.meaning : "미발견"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </button>
      </div>
    );
  }

  const {
    kanjiPos,
    wordPos,
    displayWords,
    kanjiArr,
    wordsByKanji,
    categoryRegions,
    canvasW,
    canvasH,
  } = buildKanjiMap(mapWords, learnedKanji, selectedCategoryWords);
  const selectedWord = selectedWordId
    ? displayWords.find((word) => word.id === selectedWordId)
    : null;
  const activeConnections = selectedKanji
    ? displayWords
        .filter((word) => learned.has(word.id) && word.kanji.includes(selectedKanji))
        .map((word) => ({ kanji: selectedKanji, word }))
    : selectedWord && learned.has(selectedWord.id)
      ? selectedWord.kanji.map((kanji) => ({ kanji, word: selectedWord }))
      : [];

  return (
    <div
      style={{
        position: "relative",
        height: "100%",
        overflow: "hidden",
        cursor: isPanning.current ? "grabbing" : "grab",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div
        style={{
          position: "absolute",
          top: 14,
          left: 14,
          zIndex: 20,
          display: "flex",
          gap: 8,
          alignItems: "center",
        }}
      >
        <button
          type="button"
          onClick={() => {
            setMapMode("zone");
            setSelectedKanji(null);
            setSelectedWordId(null);
            offsetRef.current = { x: 0, y: 0 };
            setOffsetState({ x: 0, y: 0 });
          }}
          style={{
            border: `1px solid ${C.border}`,
            borderRadius: 999,
            background: "rgba(255,255,255,.82)",
            color: C.text,
            padding: "8px 12px",
            fontSize: 12,
            fontWeight: 800,
            boxShadow: "0 8px 18px rgba(70,54,30,.10)",
            cursor: "pointer",
          }}
        >
          ← 구역 맵
        </button>
        {modeToggle}
      </div>
      {/* 그리드 배경 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: `linear-gradient(${C.border}44 1px,transparent 1px),linear-gradient(90deg,${C.border}44 1px,transparent 1px)`,
          backgroundSize: "40px 40px",
          backgroundPosition: `${offsetState.x % 40}px ${offsetState.y % 40}px`,
        }}
      />

      {/* 캔버스 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${offsetState.x}px,${offsetState.y}px)`,
          width: canvasW,
          height: canvasH,
        }}
      >
        {/* 연결선 SVG */}
        {categoryRegions.map((region) => (
          <div
            key={region.category}
            style={{
              position: "absolute",
              left: region.x,
              top: region.y,
              width: region.width,
              height: region.height,
              borderRadius: 28,
              background: `linear-gradient(135deg, ${region.bg}, rgba(255,255,255,0.08))`,
              border: `1px solid ${region.color}22`,
              boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.28), 0 18px 45px ${region.color}12`,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 18,
                top: 14,
                color: `${region.color}cc`,
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: ".08em",
              }}
            >
              {region.label}
            </div>
            <div
              style={{
                position: "absolute",
                right: 18,
                bottom: 12,
                color: `${region.color}33`,
                fontSize: 32,
                fontFamily: "'Noto Serif JP', serif",
                fontWeight: 800,
                letterSpacing: ".04em",
              }}
            >
              {region.ja}
            </div>
          </div>
        ))}
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {activeConnections.map(({ kanji, word }) => {
            const kp = kanjiPos[kanji];
            const wp = wordPos[word.id];
            if (!kp || !wp) return null;
            const isOn = word.readingType === "on";
            const isSpecial = word.readingType !== "on" && word.readingType !== "kun";
            return (
              <line
                key={`${kanji}-${word.id}`}
                x1={kp.x + 38}
                y1={kp.y + 68}
                x2={wp.x + 54}
                y2={wp.y + 39}
                stroke={
                  isSpecial ? "#b08a35aa" : isOn ? "#ff7070aa" : "#70aaffaa"
                }
                strokeWidth="2.5"
                strokeDasharray="5 6"
                filter="url(#glow)"
              />
            );
          })}
        </svg>

        {/* 한자 중심 노드 */}
        {kanjiArr.map((k) => {
          const info = kanjiInfo[k] || {};
          const kp = kanjiPos[k];
          const isSelected = selectedKanji === k;
            const isLearnedKanji =
            learnedKanji.has(k) || mapWords.some((word) => word.kanji.includes(k));
            const isActiveKanji =
              isSelected || selectedWord?.kanji.includes(k);
          return (
            <button
              key={k}
              type="button"
              onClick={() => {
                setSelectedWordId(null);
                setSelectedKanji((current) => (current === k ? null : k));
              }}
              style={{
                position: "absolute",
                left: kp.x - 34,
                top: kp.y,
                width: 144,
                border: "none",
                padding: 0,
                background: "transparent",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                cursor: "pointer",
                opacity: isLearnedKanji ? 1 : 0.42,
                filter: isLearnedKanji ? "none" : "grayscale(0.35)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  display: "grid",
                  gridTemplateColumns: "34px 76px 34px",
                  alignItems: "end",
                  minHeight: 28,
                  marginBottom: 2,
                }}
              >
                <div
                  style={{
                    color: C.kunColor,
                    fontSize: 9,
                    lineHeight: 1.2,
                    textAlign: "right",
                    overflowWrap: "anywhere",
                  }}
                >
                  {info.kunyomi || ""}
                </div>
                <div />
                <div
                  style={{
                    color: C.onColor,
                    fontSize: 9,
                    lineHeight: 1.2,
                    textAlign: "left",
                    overflowWrap: "anywhere",
                  }}
                >
                  {kataToHira(info.onyomi || "")}
                </div>
              </div>
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: 16,
                  background: "#f0e6c8",
                  border: `2px solid ${isActiveKanji ? C.gold : "#f0e6c8"}`,
                  boxShadow: isActiveKanji
                    ? `0 0 0 4px ${C.gold}22, 0 12px 24px rgba(40,32,18,0.14)`
                    : "0 10px 22px rgba(40,32,18,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 44,
                  fontFamily: "'Noto Serif JP', serif",
                  color: C.gold,
                  fontWeight: 800,
                }}
              >
                {k}
              </div>
              <div
                style={{
                  width: 76,
                  fontSize: 9,
                  color: C.textMuted,
                  textAlign: "center",
                  lineHeight: 1.25,
                }}
              >
                {info.meaning || ""}
              </div>
            </button>
          );
        })}

        {/* 단어 노드 */}
        {displayWords.map((w) => {
          const wp = wordPos[w.id];
          if (!wp) return null;
          const isLearnedWord = learned.has(w.id);
          const isSelectedWord = selectedWordId === w.id;
          const wordLength = [...w.word].length;
          const titleFontSize =
            wordLength >= 5 ? 19 : wordLength >= 4 ? 21 : wordLength >= 3 ? 23 : 25;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                if (!isLearnedWord) return;
                setSelectedKanji(null);
                setSelectedWordId((current) => (current === w.id ? null : w.id));
              }}
              style={{
                position: "absolute",
                left: wp.x,
                top: wp.y,
                width: 108,
                border: "none",
                padding: 0,
                background: "transparent",
                textAlign: "left",
                cursor: isLearnedWord ? "pointer" : "default",
              }}
            >
              <div
                style={{
                  minHeight: 78,
                  background: isLearnedWord ? C.panel : "rgba(255,255,255,0.22)",
                  border: isLearnedWord
                    ? `2px solid ${isSelectedWord ? C.gold : C.border}`
                    : `1.5px dashed ${C.border}88`,
                  borderRadius: 16,
                  padding: "8px 10px",
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  boxShadow: isLearnedWord
                    ? "0 10px 22px rgba(40,32,18,0.10)"
                    : "none",
                  overflow: "hidden",
                  opacity: isLearnedWord ? 1 : 0.34,
                  filter: isLearnedWord ? "none" : "grayscale(0.4)",
                  cursor: isLearnedWord ? "pointer" : "default",
                }}
              >
                {isLearnedWord ? (
                  <>
                    <div
                      style={{
                        fontSize: 11,
                        color: C.textMuted,
                        minHeight: 14,
                        fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                        lineHeight: 1.1,
                      }}
                    >
                      {w.reading}
                    </div>
                    <div
                      style={{
                        color: C.gold,
                        fontFamily: "'Noto Serif JP', serif",
                        fontSize: titleFontSize,
                        fontWeight: 800,
                        lineHeight: 1.08,
                        marginTop: 2,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {w.word}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: C.text,
                        lineHeight: 1.25,
                        marginTop: 4,
                        overflowWrap: "break-word",
                      }}
                    >
                      {w.meaning}
                    </div>
                  </>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>

      {/* HUD */}
      <div
        style={{
          position: "absolute",
          top: 14,
          right: 14,
          zIndex: 10,
          background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(8px)",
          border: `1px solid ${C.border}`,
          borderRadius: 8,
          padding: "8px 14px",
          display: "flex",
          gap: 14,
          pointerEvents: "none",
        }}
      >
        {selectedCategory && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 10, color: C.gold, fontWeight: 900 }}>
              {selectedCategory}
            </div>
            <div
              style={{
                fontSize: 8,
                color: C.textMuted,
                letterSpacing: ".08em",
                marginTop: 1,
              }}
            >
              구역
            </div>
          </div>
        )}
        {[
          ["완료", mapWords.length],
          ["한자", kanjiArr.length],
        ].map(([l, v]) => (
          <div key={l} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 16, color: C.gold, lineHeight: 1 }}>
              {v}
            </div>
            <div
              style={{
                fontSize: 8,
                color: C.textMuted,
                letterSpacing: ".08em",
                marginTop: 1,
              }}
            >
              {l}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 12,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 10,
          color: C.textMuted,
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        드래그로 이동
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
/* ---------- VOCA WordScreen (상황 갤러리 -> 상황 상세 -> 기존 WordCard 호출) ---------- */
function WordScreen({
  learned,
  onLearn,
  onLearnKanji,
  words,
  setWords,
  situations,
  kanjiInfo,
  setKanjiInfo,
}) {
  const [phase, setPhase] = useState("gallery"); // gallery | situation | word | kanji
  const [selectedSituation, setSelectedSituation] = useState(null);
  const [selectedWord, setSelectedWord] = useState(null);
  const [selectedKanji, setSelectedKanji] = useState(null);
  const [revealedKanji, setRevealedKanji] = useState(new Set());

  function openSituation(sit) {
    setSelectedSituation(sit);
    setSelectedWord(null);
    setSelectedKanji(null);
    setPhase("situation");
  }
  function openWordById(id) {
    const w = words.find((x) => x.id === id);
    if (w) {
      onLearn(id);
      setSelectedWord(w);
      setSelectedKanji(null);
      setPhase("word");
    }
  }
  function openKanji(k) {
    const char = normalizeKanjiChar(k);
    onLearnKanji(char);
    setSelectedKanji(char);
    setPhase("kanji");
  }
  function unlockKanji(k) {
    setKanjiInfo((prev) => ({
      ...prev,
      [k]: prev[k] || { meaning: "", onyomi: "", kunyomi: "" },
    }));
  }

  // 상황 갤러리
  function renderGallery() {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: 12,
        }}
      >
        {situations.map((s) => (
          <div
            key={s.id}
            onClick={() => openSituation(s)}
            style={{
              cursor: "pointer",
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 10,
              background: C.panel,
              boxShadow: "0 8px 24px rgba(40,32,18,0.08)",
            }}
          >
            <div
              style={{
                aspectRatio: "4 / 3",
                height: "auto",
                background: C.illoBg,
                borderRadius: 8,
                marginBottom: 8,
                position: "relative",
                overflow: "hidden",
                color: C.textMuted,
                fontSize: 12,
              }}
            >
              {s.thumbnail && (
                <img
                  src={s.thumbnail}
                  alt={s.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    position: "relative",
                    zIndex: 1,
                  }}
                />
              )}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 0,
                }}
              >
                {s.id === "conbini_drinks" ? "편의점 음료 일러스트" : "Illustration"}
              </div>
            </div>
            <div style={{ color: C.text, fontSize: 13, fontWeight: 700 }}>
              {s.title}
            </div>
            {s.titleJa && (
              <div style={{ fontSize: 11, color: C.gold, marginTop: 2 }}>
                {s.titleJa}
              </div>
            )}
            <div style={{ fontSize: 11, color: C.textMuted, marginTop: 4 }}>
              {s.wordIds.length}개의 단어
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 상황 상세: 전체 일러스트 + 장면 속 단어/한자 리스트 (WordCard는 기존 함수 사용)
  function renderSituation() {
    if (!selectedSituation) return null;
    const sceneWords = selectedSituation.wordIds
      .map((id) => words.find((w) => w.id === id))
      .filter(Boolean)
      .slice(0, 8);
    const sceneKanji = (selectedSituation.kanjiIds || [])
      .filter(Boolean)
      .slice(0, 4);
    return (
      <div
        className="situation-screen"
      >
        <div
          className="situation-image-card"
          style={{
            overflow: "hidden",
            background: C.illoBg,
            position: "relative",
            boxShadow: "0 16px 34px rgba(40,32,18,0.16)",
          }}
        >
          {selectedSituation.image && (
            <img
              src={selectedSituation.image}
              alt={selectedSituation.title}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                zIndex: 1,
              }}
            />
          )}
          <div className="situation-image-placeholder">
            <div
              style={{
                fontSize: 54,
                fontFamily: "'Noto Serif JP', serif",
                color: C.gold,
                marginBottom: 10,
              }}
            >
              水・茶・乳
            </div>
            <div style={{ fontSize: 14, color: C.textDim, lineHeight: 1.6 }}>
              편의점 음료 코너 일러스트 영역
              <br />
              나중에 시트의 image 경로로 교체
            </div>
          </div>
        </div>

        <div
          className="situation-content"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 26,
          }}
        >
          <div>
            <div
              style={{
                marginBottom: 10,
                color: C.gold,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              한자
            </div>
            <div
              className="situation-card-grid situation-kanji-grid"
              style={{
                display: "grid",
                gap: 18,
              }}
            >
              {sceneKanji.map((k) => {
                return (
                  <button
                    key={k}
                    className="situation-kanji-card"
                    onClick={() => openKanji(k)}
                    style={{
                      borderRadius: 16,
                      background: "#f0e6c8",
                      border: "2px solid #f0e6c8",
                      textAlign: "left",
                      cursor: "pointer",
                      boxShadow: "0 10px 22px rgba(40,32,18,0.08)",
                    }}
                  >
                    <span
                      className="situation-kanji-char"
                      style={{
                        lineHeight: 1,
                        color: C.gold,
                        fontFamily: "'Noto Serif JP', serif",
                        fontWeight: 800,
                      }}
                    >
                      {k}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div
              style={{
                marginBottom: 10,
                color: C.gold,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              단어
            </div>
          <div
            className="situation-card-grid situation-word-grid"
            style={{
              display: "grid",
              gap: 18,
            }}
          >
            {sceneWords.map((w) => {
              const isLearned = learned.has(w.id);
              const wordLength = [...w.word].length;
              const titleFontSize =
                wordLength >= 5 ? 24 : wordLength >= 4 ? 28 : undefined;
              return (
                <div
                  key={w.id}
                  className="situation-word-card"
                  onClick={() => openWordById(w.id)}
                  style={{
                    borderRadius: 16,
                    background: isLearned ? C.brownDark : C.panel,
                    border: `2px solid ${isLearned ? C.brownLight : C.border}`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 6,
                    cursor: "pointer",
                    boxShadow: "0 10px 22px rgba(40,32,18,0.10)",
                  }}
                >
                  <div
                    style={{
                      textAlign: "left",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      minHeight: "100%",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 13,
                        color: C.textMuted,
                        minHeight: 18,
                        fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                      }}
                    >
                      {w.reading}
                    </div>
                    <span
                      className="situation-word-title"
                      style={{
                        fontSize: titleFontSize,
                        color: C.gold,
                        fontFamily: "'Noto Serif JP', serif",
                        fontWeight: 800,
                        lineHeight: 1.08,
                        marginTop: 2,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {w.word}
                    </span>
                    <div
                      style={{
                        fontSize: 14,
                        color: C.text,
                        lineHeight: 1.35,
                        marginTop: 6,
                        overflowWrap: "break-word",
                      }}
                    >
                      {w.meaning}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </div>
        <div className="situation-back-row">
          <button
            onClick={() => {
              setSelectedSituation(null);
              setPhase("gallery");
            }}
            className="situation-back-button"
          >
            ← 돌아가기
          </button>
        </div>
      </div>
    );
  }

  // 한자 상세: 정보 + 이 한자가 쓰인 다른 단어들로 확장
  function renderKanji() {
    if (!selectedKanji) return null;
    const info = kanjiInfo[selectedKanji] || {
      meaning: "",
      onyomi: "",
      kunyomi: "",
    };
    const relatedIds = info.connectedWordIds || [];
    const related =
      relatedIds.length > 0
        ? relatedIds.map((id) => words.find((w) => w.id === id)).filter(Boolean)
        : words.filter((w) => w.kanji.includes(selectedKanji));
    const exampleWords = related.slice(0, 2);
    const kunyomiReading = info.kunyomi || "";
    const kunExamples = exampleWords.filter(
      (word) => kunyomiReading && word.reading.includes(kunyomiReading)
    );
    const onExamples = exampleWords.filter((word) => !kunExamples.includes(word));
    const kunReadingText = info.kunyomi || "-";
    const onReadingText = kataToHira(info.onyomi || "") || "-";
    const hasCharacterLines =
      (info.characterLinesJa?.length || 0) > 0 ||
      (info.characterLinesKo?.length || 0) > 0;
    const isKanjiLearned = revealedKanji.has(selectedKanji);
    const handleKanjiQuestionClick = () => {
      setRevealedKanji((prev) => new Set([...prev, selectedKanji]));
    };
    const kanjiMetaRows = [
      {
        key: "stars",
        items: info.stars ? ["★".repeat(info.stars)] : [],
      },
      {
        key: "level",
        items: [info.jlpt ? `JLPT ${info.jlpt}` : null].filter(Boolean),
      },
      {
        key: "grade",
        items: [info.grade || null].filter(Boolean),
      },
      {
        key: "tags",
        items: (info.tags || []).map((tag) => `#${tag}`),
      },
    ].filter((row) => row.items.length > 0);
    const badge = (label, color) => (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: `${color}cc`,
          color: "#fff",
          fontSize: 10,
          fontWeight: 800,
          marginRight: 5,
        }}
      >
        {label}
      </span>
    );
    const softBadge = (label, color) => (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 999,
          background: "transparent",
          color,
          fontSize: 10,
          fontWeight: 900,
          padding: 0,
          flexShrink: 0,
        }}
      >
        {label}
      </span>
    );
    const exampleWordCard = (word) => (
      <button
        key={word.id}
        onClick={() => openWordById(word.id)}
        style={{
          width: "100%",
          textAlign: "left",
          padding: "10px 12px",
          borderRadius: 12,
          background: C.panel,
          border: `1px solid ${C.border}`,
          cursor: "pointer",
          marginTop: 8,
        }}
      >
        <div
          style={{
            fontSize: 13,
            color: C.onColor,
            marginBottom: 4,
            fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
          }}
        >
          {word.reading}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <span
            style={{
              fontSize: 24,
              color: C.gold,
              fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
              fontWeight: 800,
            }}
          >
            {word.word}
          </span>
          <span style={{ fontSize: 14, color: C.text }}>{word.meaning}</span>
        </div>
      </button>
    );
    const speakerButton = (reading, color, label) => (
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          speakJapanese(reading);
        }}
        disabled={!reading || reading === "-"}
        aria-label={`${label} 듣기`}
        title={`${label} 듣기`}
        style={{
          width: 24,
          height: 24,
          border: "none",
          borderRadius: 8,
          background: `${color}22`,
          color,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 13,
          fontWeight: 900,
          cursor: reading && reading !== "-" ? "pointer" : "default",
          opacity: reading && reading !== "-" ? 1 : 0.35,
          marginLeft: "auto",
        }}
      >
        🔊
      </button>
    );
    return (
      <div
        style={{
          maxWidth: 440,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: C.panel,
            border: `1px solid ${C.border}`,
            borderRadius: 18,
            padding: "24px 20px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 14,
              alignItems: "flex-start",
              marginBottom: 18,
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 72,
                    color: C.text,
                    fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                    fontWeight: 800,
                    lineHeight: 1,
                  }}
                >
                  {selectedKanji}
                </span>
              </div>
            </div>

            {kanjiMetaRows.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 2,
                  maxWidth: 160,
                }}
              >
                {kanjiMetaRows.map((row) => (
                  <div key={row.key} style={{ display: "flex", gap: 5 }}>
                    {row.items.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        title="추후 이 카테고리로 모아보기"
                        style={{
                          border: "none",
                          background: "transparent",
                          color: chip.startsWith("★") ? `${C.gold}aa` : C.textMuted,
                          fontSize: chip.startsWith("★") ? 13 : 11,
                          fontWeight: 800,
                          padding: "1px 4px",
                          whiteSpace: "nowrap",
                          cursor: "pointer",
                        }}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
            }}
          >
            <div
              style={{
                background: "transparent",
                borderRadius: 12,
                padding: "2px 0",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              {softBadge("부수", C.textMuted)}
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontSize: 18, color: C.textDim, fontWeight: 800 }}>
                  {info.radical || "-"}
                </span>
                <span style={{ fontSize: 12, color: C.textMuted }}>
                  {info.radicalMeaning || ""}
                </span>
              </div>
            </div>

            <div
              style={{
                background: "transparent",
                borderRadius: 12,
                padding: "2px 0",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              {softBadge("한", C.textMuted)}
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span
                  style={{
                    fontSize: 18,
                    color: C.textDim,
                    fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                    fontWeight: 800,
                  }}
                >
                  {selectedKanji}
                </span>
                <span style={{ fontSize: 12, color: C.textMuted }}>
                  {info.koreanName || info.meaning || "-"}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 14,
            }}
          >
            <div
              style={{
                background: C.cardInset,
                borderRadius: 10,
                padding: "12px 14px",
                fontSize: 13,
                color: C.textDim,
                lineHeight: 1.8,
              }}
            >
              {info.structure && (
                <div style={{ color: C.text, marginBottom: 8 }}>
                  {info.structure}
                </div>
              )}
              <div>{info.note || `${selectedKanji}가 들어간 단어를 살펴본다.`}</div>
            </div>
          </div>

          <div
            style={{
              marginTop: 14,
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <div
                  style={{
                    background: `${C.kunColor}14`,
                    borderRadius: 10,
                    padding: 8,
                  }}
                >
                  <div
                    style={{
                      color: C.kunColor,
                      fontSize: 13,
                      padding: "2px 4px",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    {badge("훈", C.kunColor)}
                    <span>{kunReadingText}</span>
                    {speakerButton(kunReadingText, C.kunColor, "훈독")}
                  </div>
                  {kunExamples.map(exampleWordCard)}
                </div>
              </div>
              <div>
                <div
                  style={{
                    background: `${C.onColor}14`,
                    borderRadius: 10,
                    padding: 8,
                  }}
                >
                  <div
                    style={{
                      color: C.onColor,
                      fontSize: 13,
                      padding: "2px 4px",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    {badge("음", C.onColor)}
                    <span>{onReadingText}</span>
                    {speakerButton(onReadingText, C.onColor, "음독")}
                  </div>
                  {onExamples.map(exampleWordCard)}
                </div>
              </div>
            </div>
          </div>

          {hasCharacterLines && (
            <button
              onClick={handleKanjiQuestionClick}
              style={{
                width: "100%",
                marginTop: 16,
                minHeight: isKanjiLearned ? 260 : 216,
                borderRadius: 18,
                background: isKanjiLearned ? "#ffffff" : C.brownDark,
                border: "none",
                padding: isKanjiLearned ? "24px 12px" : "64px 12px",
                color: C.gold,
                fontSize: isKanjiLearned ? 13 : 22,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {isKanjiLearned ? (
              <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 18,
                width: "100%",
                minHeight: 210,
              }}
            >
              <span
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: 18,
                  background: C.panel,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                {info.characterImage ? (
                  <img
                    src={info.characterImage}
                    alt={info.characterId || "character"}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  "🐱"
                )}
              </span>
              <span
                style={{
                  position: "relative",
                  flex: 1,
                  background: C.panel,
                  border: `1.5px solid ${C.textMuted}88`,
                  borderRadius: 28,
                  padding: "18px 20px",
                  color: C.text,
                  lineHeight: 1.5,
                  textAlign: "left",
                  boxShadow: "0 6px 16px rgba(40,32,18,0.08)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: -16,
                    top: 34,
                    width: 30,
                    height: 30,
                    background: C.panel,
                    borderLeft: `1.5px solid ${C.textMuted}88`,
                    borderBottom: `1.5px solid ${C.textMuted}88`,
                    transform: "rotate(45deg)",
                    borderRadius: "0 0 0 4px",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: -2,
                    top: 30,
                    width: 14,
                    height: 40,
                    background: C.panel,
                    zIndex: 1,
                  }}
                />
                <span style={{ position: "relative", zIndex: 2, display: "block" }}>
                  {(info.characterLinesJa?.length || info.characterLinesKo?.length) ? (
                    <>
                      {info.characterLinesJa?.map((line) => (
                        <div
                          key={`kanji-ja-${line}`}
                          style={{
                            fontFamily: "'Noto Serif JP', serif",
                            fontSize: 16,
                            fontWeight: 800,
                          }}
                        >
                          {line}
                        </div>
                      ))}
                      {info.characterLinesKo?.length > 0 && (
                        <div style={{ marginTop: 6, color: C.textMuted, fontSize: 12 }}>
                          {info.characterLinesKo.map((line) => (
                            <div key={`kanji-ko-${line}`}>{line}</div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <>좋아. {selectedKanji}가 MAP에 추가됐어.</>
                  )}
                </span>
              </span>
            </span>
              ) : (
                "?"
              )}
            </button>
          )}

          <div style={{ marginTop: 12, textAlign: "center" }}>
            <button
              onClick={() => {
                setSelectedKanji(null);
                setPhase("situation");
              }}
              style={{
                background: "transparent",
                border: "none",
                color: C.textMuted,
                cursor: "pointer",
              }}
            >
              ← 돌아가기
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 단어 카드 (기존 WordCard 함수 사용)
  function renderWordCard() {
    if (!selectedWord) return null;
    // reuse existing WordCard component: pass handlers to allow opening kanji/details
    return (
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        <WordCard
          word={selectedWord}
          words={words}
          kanjiInfo={kanjiInfo}
          onKanjiSelect={openKanji}
          onNavigate={(w) => openWordById(w.id)}
        />
        <div
          style={{
            marginTop: 12,
            display: "flex",
            gap: 8,
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => {
              setSelectedWord(null);
              setPhase("situation");
            }}
            style={{
              background: "transparent",
              border: "none",
              color: C.textMuted,
              cursor: "pointer",
            }}
          >
            ← 돌아가기
          </button>
        </div>
      </div>
    );
  }

  // 화면 렌더링 분기
  return (
    <div style={{ height: "100%", padding: 16, overflow: "auto" }}>
      {phase === "gallery" && renderGallery()}
      {phase === "situation" && renderSituation()}
      {phase === "word" && renderWordCard()}
      {phase === "kanji" && renderKanji()}
    </div>
  );
}

function WordCard({
  word,
  words,
  kanjiInfo,
  onKanjiSelect,
  onNavigate,
}) {
  const [showCharacterLine, setShowCharacterLine] = useState(false);
  const sectionBoxStyle = {
    borderTop: `1px solid ${C.border}`,
    paddingTop: 14,
    marginTop: 14,
  };
  const yomiBadge = (label, color) => (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 18,
        height: 18,
        borderRadius: "50%",
        background: `${color}cc`,
        color: "#fff",
        fontSize: 10,
        fontWeight: 800,
        marginRight: 4,
        verticalAlign: "middle",
      }}
    >
      {label}
    </span>
  );
  const onYomi = (k) => kataToHira(kanjiInfo[k]?.onyomi || "");
  const isOnReading = word.readingType === "on";
  const isKunReading = word.readingType === "kun";
  const isSpecialReading = !isOnReading && !isKunReading;
  const metaChips = [
    {
      key: "stars",
      items: word.stars ? ["★".repeat(word.stars)] : [],
    },
    {
      key: "level",
      items: [word.jlpt ? `JLPT ${word.jlpt}` : null].filter(Boolean),
    },
    {
      key: "grade",
      items: [word.grade || null].filter(Boolean),
    },
    {
      key: "tags",
      items: (word.tags || []).map((tag) => `#${tag}`),
    },
  ].filter((row) => row.items.length > 0);
  const handleQuestionClick = () => {
    setShowCharacterLine(true);
  };
  const wordSpeakerButton = (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        speakJapanese(word.reading);
      }}
      disabled={!word.reading}
      aria-label={`${word.word} 발음 듣기`}
      title={`${word.reading} 듣기`}
      style={{
        width: 26,
        height: 26,
        border: "none",
        borderRadius: 8,
        background: `${C.textMuted}22`,
        color: C.textMuted,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        fontWeight: 900,
        cursor: word.reading ? "pointer" : "default",
        alignSelf: "flex-start",
        marginTop: 4,
      }}
    >
      🔊
    </button>
  );

  return (
    <div style={{ maxWidth: 440, margin: "0 auto" }}>
      <div
        style={{
          background: C.panel,
          border: `1px solid ${C.border}`,
          borderRadius: 18,
          padding: "24px 20px",
        }}
      >
        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 6,
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  color: C.textMuted,
                  background: "transparent",
                  fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                  lineHeight: 1.25,
                }}
              >
                {word.reading}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontSize: 56,
                    color: C.text,
                    fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                    fontWeight: 800,
                    lineHeight: 1,
                  }}
                >
                  {word.word}
                </span>
                {wordSpeakerButton}
                <span
                  style={{
                    fontSize: 18,
                    color: C.text,
                    lineHeight: 1.25,
                  }}
                >
                  {word.meaning}
                </span>
              </div>
            </div>
            {metaChips.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 2,
                  maxWidth: 160,
                }}
              >
                {metaChips.map((row) => (
                  <div
                    key={row.key}
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: 5,
                    }}
                  >
                    {row.items.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        style={{
                          border: "none",
                          borderRadius: 999,
                          background: "transparent",
                          color: chip.startsWith("★") ? `${C.gold}aa` : C.textMuted,
                          fontSize: chip.startsWith("★") ? 13 : 11,
                          fontWeight: 800,
                          padding: "1px 4px",
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                        }}
                        title="추후 이 카테고리로 모아보기"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {word.kanji.length > 0 && (
          <div style={sectionBoxStyle}>
            {isSpecialReading && (
              <div
                style={{
                  background: `${C.goldLight}20`,
                  border: `1px solid ${C.goldLight}44`,
                  borderRadius: 10,
                  padding: "9px 12px",
                  marginBottom: 10,
                  color: C.textDim,
                  fontSize: 13,
                  lineHeight: 1.45,
                }}
              >
                <span
                  style={{
                    color: C.gold,
                    fontWeight: 800,
                    marginRight: 8,
                  }}
                >
                  특수 읽기
                </span>
                <span
                  style={{
                    color: C.text,
                    fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                    fontWeight: 800,
                  }}
                >
                  {word.reading}
                </span>
                <span> 는 음/훈으로 나누지 않고 단어 전체로 읽어요.</span>
              </div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {word.kanji.map((k) => {
                const info = kanjiInfo[k] || {};
                return (
                  <button
                    key={k}
                    onClick={() => onKanjiSelect?.(k)}
                    style={{
                      textAlign: "left",
                      background: C.panel,
                      border: `1px solid ${C.border}`,
                      borderRadius: 10,
                      padding: "12px 12px",
                      cursor: onKanjiSelect ? "pointer" : "default",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 48,
                          color: C.gold,
                          fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                          lineHeight: 1,
                          fontWeight: 800,
                        }}
                      >
                        {k}
                      </span>
                      <span style={{ fontSize: 12, color: C.textMuted }}>
                        {info.meaning && `(${info.meaning})`}
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: 12,
                        color: C.kunColor,
                        background: isKunReading ? `${C.kunColor}18` : "transparent",
                        borderRadius: 8,
                        padding: isKunReading ? "4px 6px" : 0,
                        marginLeft: isKunReading ? -6 : 0,
                      }}
                    >
                      {yomiBadge("훈", C.kunColor)}
                      {info.kunyomi || "-"}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: C.onColor,
                        background: isOnReading ? `${C.onColor}18` : "transparent",
                        borderRadius: 8,
                        padding: isOnReading ? "4px 6px" : 0,
                        marginLeft: isOnReading ? -6 : 0,
                      }}
                    >
                      {yomiBadge("음", C.onColor)}
                      {onYomi(k) || "-"}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div
          style={{
            ...sectionBoxStyle,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              background: C.cardInset,
              borderRadius: 10,
              padding: "12px 14px",
              fontSize: 13,
              color: C.textDim,
              lineHeight: 1.7,
            }}
          >
            <div>
              {word.learningPoint || word.desc || `${word.word}는 ${word.meaning}을 뜻하는 단어.`}
            </div>
          </div>
        </div>

        <button
          onClick={handleQuestionClick}
          style={{
            width: "100%",
            background: showCharacterLine ? "#ffffff" : C.brownDark,
            border: "none",
            borderRadius: 18,
            padding: showCharacterLine ? "24px 12px" : "64px 12px",
            minHeight: showCharacterLine ? 260 : 216,
            color: C.gold,
            fontSize: showCharacterLine ? 13 : 22,
            fontWeight: 700,
            marginBottom: 0,
            cursor: "pointer",
          }}
        >
          {showCharacterLine ? (
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 18,
                width: "100%",
                minHeight: 210,
              }}
            >
              <span
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: 18,
                  background: C.panel,
                  border: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  flexShrink: 0,
                  overflow: "hidden",
                }}
              >
                {word.character_image ? (
                  <img
                    src={word.character_image}
                    alt={word.character_id || "character"}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  "🐱"
                )}
              </span>
              <span
                style={{
                  background: C.panel,
                  border: `1.5px solid ${C.textMuted}88`,
                  borderRadius: "28px",
                  padding: "18px 20px",
                  color: C.text,
                  lineHeight: 1.5,
                  textAlign: "left",
                  flex: 1,
                  position: "relative",
                  boxShadow: "0 6px 16px rgba(40,32,18,0.08)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: -16,
                    top: 38,
                    width: 30,
                    height: 30,
                    background: C.panel,
                    borderLeft: `1.5px solid ${C.textMuted}88`,
                    borderBottom: `1.5px solid ${C.textMuted}88`,
                    transform: "rotate(45deg)",
                    borderRadius: "0 0 0 4px",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: -2,
                    top: 34,
                    width: 14,
                    height: 40,
                    background: C.panel,
                    zIndex: 1,
                  }}
                />
                {(word.characterLinesJa?.length || word.characterLinesKo?.length) ? (
                  <span style={{ position: "relative", zIndex: 2, display: "block" }}>
                    {word.characterLinesJa?.map((line) => (
                      <div
                        key={`ja-${line}`}
                        style={{
                          fontFamily: "'Noto Serif JP', serif",
                          fontSize: 16,
                          fontWeight: 800,
                        }}
                      >
                        {line}
                      </div>
                    ))}
                    {word.characterLinesKo?.length > 0 && (
                      <div
                        style={{
                          marginTop: 6,
                          color: C.textMuted,
                          fontSize: 12,
                          lineHeight: 1.5,
                        }}
                      >
                        {word.characterLinesKo.map((line) => (
                          <div key={`ko-${line}`}>{line}</div>
                        ))}
                      </div>
                    )}
                  </span>
                ) : (
                  <span style={{ position: "relative", zIndex: 2 }}>
                    좋아. {word.word}가 MAP에 추가됐어.
                  </span>
                )}
              </span>
            </span>
          ) : (
            "?"
          )}
        </button>

        {/* 한자별 연결 단어 */}
        {false && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {word.kanji.map((k) => {
              const info = kanjiInfo[k] || {};
              const related = words.filter(
                (w) => w.kanji.includes(k) && w.id !== word.id
              );
              return (
              <div
                key={k}
                style={{
                  background: C.cardInset,
                  borderRadius: 10,
                  padding: "10px 12px",
                  border: `1px solid ${C.border}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: related.length > 0 ? 8 : 0,
                  }}
                >
                  <span
                    style={{
                      fontSize: 22,
                      fontFamily: "'Noto Serif JP', serif",
                      color: C.goldLight,
                    }}
                  >
                    {k}
                  </span>
                  <div>
                    <div style={{ fontSize: 10, color: C.textMuted }}>
                      {info.meaning || ""}
                    </div>
                    <div style={{ fontSize: 9, color: C.onColor }}>
                      音 {info.onyomi || "-"}
                    </div>
                    <div style={{ fontSize: 9, color: C.kunColor }}>
                      訓 {info.kunyomi || "-"}
                    </div>
                  </div>
                </div>
                {related.map((rw) => {
                  const rc = getReadingColor(rw.readingType);
                  return (
                    <button
                      key={rw.id}
                      onClick={() => onNavigate(rw)}
                      style={{
                        width: "100%",
                        background: C.bg,
                        border: `1px solid ${C.border}`,
                        borderRadius: 8,
                        padding: "8px 10px",
                        marginBottom: 5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        textAlign: "left",
                        cursor: "pointer",
                      }}
                    >
                      <div>
                        <div
                          style={{ display: "flex", gap: 2, marginBottom: 2 }}
                        >
                          {rw.kanji.map((kk) => (
                            <span
                              key={kk}
                              style={{
                                fontSize: 15,
                                fontFamily: "'Noto Serif JP', serif",
                                fontWeight: 700,
                                color: kk === k ? C.brownLight : C.grayLight,
                              }}
                            >
                              {kk}
                            </span>
                          ))}
                        </div>
                        <div style={{ fontSize: 11, color: C.textMuted }}>
                          {rw.reading} · {rw.meaning}
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: 9,
                          color: rc,
                          border: `1px solid ${rc}44`,
                          borderRadius: 4,
                          padding: "1px 5px",
                        }}
                      >
                        {getReadingLabel(rw.readingType)}
                      </span>
                    </button>
                  );
                })}
                {related.length === 0 && (
                  <div style={{ fontSize: 11, color: C.textMuted }}>
                    연결된 단어 없음
                  </div>
                )}
              </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// TEST SCREEN
// ─────────────────────────────────────────────
function TestScreen({ learned, words }) {
  const learnedWords = words.filter((word) => learned.has(word.id));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);

  if (learnedWords.length === 0) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          color: C.textMuted,
          textAlign: "center",
        }}
      >
        단어카드를 보면 테스트가 열려요.
      </div>
    );
  }

  const question = learnedWords[questionIndex % learnedWords.length];
  const distractors = words
    .filter((word) => word.id !== question.id)
    .slice(questionIndex, questionIndex + 3);
  const options = [question, ...distractors]
    .slice(0, 4)
    .sort((a, b) => a.id.localeCompare(b.id));
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.id;

  return (
    <div style={{ height: "100%", overflow: "auto", padding: 18 }}>
      <div
        style={{
          maxWidth: 460,
          margin: "0 auto",
          background: C.panel,
          border: `1px solid ${C.border}`,
          borderRadius: 24,
          padding: 20,
          boxShadow: "0 16px 34px rgba(40,32,18,0.12)",
        }}
      >
        <div style={{ color: C.textMuted, fontSize: 12, fontWeight: 800 }}>
          TEST {questionIndex + 1}
        </div>
        <div
          style={{
            marginTop: 18,
            textAlign: "center",
            color: C.gold,
            fontFamily: "'Noto Serif JP', serif",
            fontSize: 54,
            fontWeight: 900,
            lineHeight: 1.1,
          }}
        >
          {question.word}
        </div>
        <div
          style={{
            textAlign: "center",
            color: C.textMuted,
            fontSize: 16,
            marginTop: 8,
            fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
          }}
        >
          {question.reading}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginTop: 24,
          }}
        >
          {options.map((option) => {
            const chosen = selectedAnswer === option.id;
            const correct = option.id === question.id;
            return (
              <button
                key={option.id}
                type="button"
                disabled={isAnswered}
                onClick={() => {
                  setSelectedAnswer(option.id);
                  if (correct) setCorrectCount((count) => count + 1);
                }}
                style={{
                  minHeight: 68,
                  borderRadius: 16,
                  border: `2px solid ${
                    isAnswered && correct
                      ? C.green
                      : chosen
                        ? C.onColor
                        : C.border
                  }`,
                  background:
                    isAnswered && correct
                      ? "#edf6ed"
                      : chosen
                        ? "#fff0f0"
                        : "#fff",
                  color: C.text,
                  fontSize: 16,
                  fontWeight: 800,
                  cursor: isAnswered ? "default" : "pointer",
                }}
              >
                {option.meaning}
              </button>
            );
          })}
        </div>
        <div
          style={{
            marginTop: 18,
            minHeight: 28,
            color: isCorrect ? C.green : C.textMuted,
            fontWeight: 800,
            textAlign: "center",
          }}
        >
          {isAnswered
            ? isCorrect
              ? "정답! MAP 조각이 더 선명해졌어요."
              : `정답은 ${question.meaning}`
            : "뜻을 골라보세요"}
        </div>
        <button
          type="button"
          onClick={() => {
            setQuestionIndex((index) => index + 1);
            setSelectedAnswer(null);
          }}
          style={{
            width: "100%",
            marginTop: 12,
            border: "none",
            borderRadius: 16,
            background: C.brownDark,
            color: C.goldLight,
            padding: "14px 16px",
            fontSize: 15,
            fontWeight: 900,
            cursor: "pointer",
          }}
        >
          다음 문제
        </button>
        <div style={{ textAlign: "center", color: C.textMuted, fontSize: 12, marginTop: 10 }}>
          맞힌 문제 {correctCount}개 · 학습 단어 {learnedWords.length}개
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// GALLERY SCREEN
// ─────────────────────────────────────────────
function GalleryScreen({ learned, learnedKanji, words, situations, kanjiInfo }) {
  const collectedWords = words.filter((word) => learned.has(word.id));
  const collectedKanji = Object.entries(kanjiInfo).filter(([char]) =>
    learnedKanji.has(char) || collectedWords.some((word) => word.kanji.includes(char))
  );

  return (
    <div style={{ height: "100%", overflow: "auto", padding: 18 }}>
      <div style={{ maxWidth: 520, margin: "0 auto", display: "grid", gap: 16 }}>
        <div
          style={{
            background: "linear-gradient(135deg, #fffaf0, #f1ead6)",
            border: `1px solid ${C.border}`,
            borderRadius: 24,
            padding: 18,
            boxShadow: "0 16px 34px rgba(40,32,18,0.10)",
          }}
        >
          <div style={{ color: C.gold, fontSize: 20, fontWeight: 900 }}>
            나의 갤러리
          </div>
          <div style={{ color: C.textMuted, fontSize: 12, marginTop: 4 }}>
            발견한 한자와 단어가 여기에 모여요.
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 10,
              marginTop: 16,
            }}
          >
            {[
              ["한자", collectedKanji.length],
              ["단어", collectedWords.length],
              ["상황", situations.length],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,.72)",
                  border: `1px solid ${C.border}`,
                  borderRadius: 16,
                  padding: 12,
                  textAlign: "center",
                }}
              >
                <div style={{ color: C.gold, fontSize: 22, fontWeight: 900 }}>
                  {value}
                </div>
                <div style={{ color: C.textMuted, fontSize: 11 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ color: C.gold, fontWeight: 900, marginBottom: 10 }}>
            수집한 한자
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {collectedKanji.length > 0 ? (
              collectedKanji.map(([char, info]) => (
                <div
                  key={char}
                  style={{
                    width: 78,
                    minHeight: 92,
                    borderRadius: 18,
                    background: "#f0e6c8",
                    border: "2px solid #f0e6c8",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 22px rgba(40,32,18,0.08)",
                  }}
                >
                  <div
                    style={{
                      color: C.gold,
                      fontFamily: "'Noto Serif JP', serif",
                      fontSize: 38,
                      fontWeight: 900,
                      lineHeight: 1,
                    }}
                  >
                    {char}
                  </div>
                  <div style={{ color: C.textMuted, fontSize: 10, marginTop: 6 }}>
                    {info.meaning || ""}
                  </div>
                </div>
              ))
            ) : (
              <div style={{ color: C.textMuted, fontSize: 13 }}>
                아직 수집한 한자가 없어요.
              </div>
            )}
          </div>
        </div>

        <div>
          <div style={{ color: C.gold, fontWeight: 900, marginBottom: 10 }}>
            수집한 단어
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {collectedWords.length > 0 ? (
              collectedWords.map((word) => (
                <div
                  key={word.id}
                  style={{
                    background: C.panel,
                    border: `2px solid ${C.border}`,
                    borderRadius: 16,
                    padding: "12px 14px",
                    boxShadow: "0 10px 22px rgba(40,32,18,0.08)",
                  }}
                >
                  <div style={{ color: C.textMuted, fontSize: 12 }}>{word.reading}</div>
                  <div
                    style={{
                      color: C.gold,
                      fontFamily: "'Noto Serif JP', serif",
                      fontSize: 28,
                      fontWeight: 900,
                      lineHeight: 1.1,
                    }}
                  >
                    {word.word}
                  </div>
                  <div style={{ color: C.text, fontSize: 13, marginTop: 4 }}>
                    {word.meaning}
                  </div>
                </div>
              ))
            ) : (
              <div style={{ color: C.textMuted, fontSize: 13 }}>
                단어카드를 보면 갤러리에 추가돼요.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("word");
  const [learned, setLearned] = useState(new Set());
  const [learnedKanji, setLearnedKanji] = useState(new Set());
  const [words, setWords] = useState(INITIAL_WORDS);
  const [situations, setSituations] = useState(INITIAL_SITUATIONS);
  const [kanjiInfo, setKanjiInfo] = useState(INITIAL_KANJI_INFO);

  useEffect(() => {
    let isMounted = true;

    async function loadSheetData() {
      try {
        const [wordsRes, situationsRes, kanjiRes] = await Promise.all([
          fetch("/data/words.json"),
          fetch("/data/situations.json"),
          fetch("/data/kanji.json"),
        ]);

        if (!wordsRes.ok || !situationsRes.ok || !kanjiRes.ok) return;

        const [wordsJson, situationsJson, kanjiJson] = await Promise.all([
          wordsRes.json(),
          situationsRes.json(),
          kanjiRes.json(),
        ]);

        if (!isMounted) return;
        setWords(wordsJson.map(normalizeWord));
        setSituations(situationsJson.map(normalizeSituation));
        setKanjiInfo(normalizeKanji(kanjiJson));
        setLearned(new Set());
        setLearnedKanji(new Set());
      } catch (error) {
        console.warn("Sheet JSON load failed; using built-in sample data.", error);
      }
    }

    loadSheetData();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleLearn = useCallback((id) => {
    setLearned((prev) => new Set([...prev, id]));
  }, []);

  const handleLearnKanji = useCallback((char) => {
    setLearnedKanji((prev) => new Set([...prev, normalizeKanjiChar(char)]));
  }, []);

  const progress = Math.round((learned.size / words.length) * 100);

  return (
    <div
      style={{
        height: "100vh",
        background: C.bg,
        color: C.text,
        fontFamily: "'Noto Sans KR', sans-serif",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Noto+Sans+KR:wght@400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${C.gray}; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 2px; }
        button:hover { opacity: 0.82; }
        input:focus { border-color: #7a5c2e !important; }
        .situation-screen {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          align-items: start;
          max-width: 520px;
          margin: 0 auto;
          padding-bottom: 28px;
        }
        .situation-back-button {
          border: none;
          background: transparent;
          color: ${C.textMuted};
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          padding: 6px 0;
        }
        .situation-back-row {
          display: flex;
          justify-content: center;
          padding: 6px 0 12px;
        }
        .situation-image-card {
          width: 100%;
          aspect-ratio: 4 / 3;
          min-height: 0;
          max-height: none;
          border-radius: 0 0 22px 22px;
        }
        .situation-image-placeholder {
          min-height: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: ${C.textMuted};
          padding: 24px;
          text-align: center;
          position: relative;
          z-index: 0;
        }
        .situation-content {
          padding: 0 14px 20px;
          gap: 14px !important;
        }
        .situation-card-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px !important;
        }
        .situation-kanji-grid {
          display: flex !important;
          flex-wrap: wrap;
          align-items: flex-start;
        }
        .situation-word-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .situation-kanji-card {
          width: 76px;
          height: 76px;
          aspect-ratio: 1 / 1;
          min-height: 0;
          padding: 12px 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .situation-kanji-char {
          font-size: 42px;
        }
        .situation-word-card {
          min-height: 94px;
          padding: 12px 14px;
          overflow: hidden;
        }
        .situation-word-title {
          font-size: 32px;
        }
        @media (min-width: 760px) {
          .situation-screen {
            max-width: 1040px;
            grid-template-columns: minmax(360px, 480px) minmax(360px, 1fr);
            gap: 28px;
            align-items: start;
            padding-bottom: 0;
          }
          .situation-back-row {
            grid-column: 1 / -1;
          }
          .situation-image-card,
          .situation-image-placeholder {
            min-height: 0;
          }
          .situation-content {
            justify-content: flex-end;
            padding: 0 28px 72px 0;
          }
          .situation-word-grid {
            grid-template-columns: repeat(2, minmax(180px, 240px));
          }
          .situation-kanji-grid {
            display: flex !important;
            flex-wrap: wrap;
          }
          .situation-kanji-card {
            width: 116px;
            height: 116px;
            min-height: 0;
            padding: 16px 20px;
          }
          .situation-kanji-char {
            font-size: 44px;
          }
          .situation-word-card {
            min-height: 140px;
            padding: 18px 20px;
          }
          .situation-word-title {
            font-size: 38px;
          }
        }
        @media (max-width: 420px) {
          .situation-image-card,
          .situation-image-placeholder {
            min-height: 0;
          }
        }
      `}</style>

      {/* 탑바 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          height: 52,
          borderBottom: `1px solid ${C.border}`,
          background: C.panel,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 5,
            background: C.bg,
            borderRadius: 12,
            padding: 4,
            margin: "0 auto",
          }}
        >
          {[
            ["word", "단어"],
            ["map", "맵"],
            ["test", "테스트"],
            ["gallery", "갤러리"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                padding: "8px 14px",
                borderRadius: 9,
                border: "none",
                cursor: "pointer",
                background: tab === key ? C.brownDark : "transparent",
                color: tab === key ? C.goldLight : C.textMuted,
                fontSize: 14,
                fontWeight: tab === key ? 700 : 400,
                transition: "all .15s",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 2,
          }}
        >
          <div
            style={{
              width: 80,
              height: 3,
              background: C.border,
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${C.brown}, ${C.gold})`,
                transition: "width .5s",
              }}
            />
          </div>
          <span style={{ fontSize: 10, color: C.textMuted }}>
            {learned.size}/{words.length}
          </span>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "hidden" }}>
        {tab === "word" && (
          <WordScreen
            learned={learned}
            onLearn={handleLearn}
            onLearnKanji={handleLearnKanji}
            words={words}
            setWords={setWords}
            situations={situations}
            kanjiInfo={kanjiInfo}
            setKanjiInfo={setKanjiInfo}
          />
        )}
        {tab === "map" && (
          <MapScreen
            learned={learned}
            learnedKanji={learnedKanji}
            words={words}
            kanjiInfo={kanjiInfo}
          />
        )}
        {tab === "test" && <TestScreen learned={learned} words={words} />}
        {tab === "gallery" && (
          <GalleryScreen
            learned={learned}
            learnedKanji={learnedKanji}
            words={words}
            situations={situations}
            kanjiInfo={kanjiInfo}
          />
        )}
      </div>
    </div>
  );
}
