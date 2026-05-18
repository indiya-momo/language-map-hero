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
    kanji: splitList(row.kanji),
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
  const kanjiIds = [row.kanji_1, row.kanji_2, row.kanji_3, row.kanji_4].filter(Boolean);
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
    acc[row.char] = {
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
function buildKanjiMap(learnedWords) {
  const kanjiSet = new Set();
  learnedWords.forEach((w) => w.kanji.forEach((k) => kanjiSet.add(k)));
  const kanjiArr = [...kanjiSet];

  const cols = Math.max(2, Math.ceil(Math.sqrt(kanjiArr.length)));
  const KX = 160,
    KY = 180,
    KGAP = 60;
  const kanjiPos = {};
  kanjiArr.forEach((k, i) => {
    kanjiPos[k] = {
      x: 100 + (i % cols) * (KX + KGAP),
      y: 80 + Math.floor(i / cols) * (KY + KGAP),
    };
  });

  const wordPos = {};
  const wordsByKanji = {};
  kanjiArr.forEach((k) => {
    wordsByKanji[k] = { on: [], kun: [] };
  });

  learnedWords.forEach((w) => {
    w.kanji.forEach((k) => {
      if (wordsByKanji[k]) {
        if (w.readingType === "on") wordsByKanji[k].on.push(w);
        else wordsByKanji[k].kun.push(w);
      }
    });
  });

  kanjiArr.forEach((k) => {
    const kp = kanjiPos[k];
    const WGap = 58;
    wordsByKanji[k].on.forEach((w, i) => {
      if (!wordPos[w.id]) {
        wordPos[w.id] = {
          x: kp.x - 130,
          y: kp.y + (i - (wordsByKanji[k].on.length - 1) / 2) * WGap,
        };
      }
    });
    wordsByKanji[k].kun.forEach((w, i) => {
      if (!wordPos[w.id]) {
        wordPos[w.id] = {
          x: kp.x + 100,
          y: kp.y + (i - (wordsByKanji[k].kun.length - 1) / 2) * WGap,
        };
      }
    });
  });

  const canvasW = Math.max(...Object.values(kanjiPos).map((p) => p.x)) + 300;
  const canvasH = Math.max(...Object.values(kanjiPos).map((p) => p.y)) + 250;

  return { kanjiPos, wordPos, kanjiArr, wordsByKanji, canvasW, canvasH };
}

function MapScreen({ learned, words, kanjiInfo }) {
  const offsetRef = useRef({ x: 0, y: 0 });
  const [offsetState, setOffsetState] = useState({ x: 0, y: 0 });
  const panStart = useRef(null);
  const isPanning = useRef(false);

  const learnedWords = words.filter((w) => learned.has(w.id));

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

  if (learnedWords.length === 0) {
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
          단어를 학습하면 한자 네트워크가 펼쳐집니다
        </div>
      </div>
    );
  }

  const { kanjiPos, wordPos, kanjiArr, wordsByKanji, canvasW, canvasH } =
    buildKanjiMap(learnedWords);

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
          {kanjiArr.map((k) => {
            const kp = kanjiPos[k];
            const kCx = kp.x + 38,
              kCy = kp.y + 38;
            return [...wordsByKanji[k].on, ...wordsByKanji[k].kun].map((w) => {
              const wp = wordPos[w.id];
              if (!wp) return null;
              const isOn = w.readingType === "on";
              const wCx = isOn ? wp.x + 88 : wp.x;
              const wCy = wp.y + 20;
              return (
                <line
                  key={`${k}-${w.id}`}
                  x1={kCx}
                  y1={kCy}
                  x2={wCx}
                  y2={wCy}
                  stroke={isOn ? "#ff707055" : "#70aaff55"}
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                  filter="url(#glow)"
                />
              );
            });
          })}
        </svg>

        {/* 범례 */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            background: "rgba(0,0,0,.75)",
            border: `1px solid ${C.border}`,
            borderRadius: 8,
            padding: "8px 12px",
          }}
        >
          <div
            style={{
              fontSize: 9,
              color: C.textMuted,
              letterSpacing: ".1em",
              marginBottom: 5,
            }}
          >
            읽기 방식
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 4,
            }}
          >
            <div style={{ width: 16, borderTop: "1.5px dashed #ff7070" }} />
            <span style={{ fontSize: 10, color: C.onColor }}>← 음독</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 16, borderTop: "1.5px dashed #70aaff" }} />
            <span style={{ fontSize: 10, color: C.kunColor }}>훈독 →</span>
          </div>
        </div>

        {/* 한자 중심 노드 */}
        {kanjiArr.map((k) => {
          const info = kanjiInfo[k] || {};
          const kp = kanjiPos[k];
          return (
            <div
              key={k}
              style={{
                position: "absolute",
                left: kp.x,
                top: kp.y,
                width: 76,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
              }}
            >
              <div style={{ fontSize: 9, color: C.onColor, minHeight: 12 }}>
                {kataToHira(info.onyomi || "")}
              </div>
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: 12,
                  background: `linear-gradient(145deg, ${C.brownLight}, ${C.brown})`,
                  border: `2px solid ${C.goldLight}88`,
                  boxShadow: "0 4px 16px #00000088",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 44,
                  fontFamily: "'Noto Serif JP', serif",
                  color: C.goldLight,
                }}
              >
                {k}
              </div>
              <div style={{ fontSize: 9, color: C.kunColor, minHeight: 12 }}>
                {info.kunyomi || ""}
              </div>
              <div style={{ fontSize: 9, color: C.textMuted }}>
                {info.meaning || ""}
              </div>
            </div>
          );
        })}

        {/* 단어 노드 */}
        {learnedWords.map((w) => {
          const wp = wordPos[w.id];
          if (!wp) return null;
          const isOn = w.readingType === "on";
          const rColor = getReadingColor(w.readingType);
          return (
            <div
              key={w.id}
              style={{ position: "absolute", left: wp.x, top: wp.y, width: 90 }}
            >
              <div
                style={{
                  background: C.brownDark,
                  border: `1px solid ${C.brownLight}66`,
                  borderRadius: 9,
                  padding: "7px 10px",
                  textAlign: isOn ? "right" : "left",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    justifyContent: isOn ? "flex-end" : "flex-start",
                  }}
                >
                  {w.kanji.map((k) => (
                    <span
                      key={k}
                      style={{
                        fontSize: 17,
                        fontFamily: "'Noto Serif JP', serif",
                        fontWeight: 700,
                        color: C.goldLight,
                      }}
                    >
                      {k}
                    </span>
                  ))}
                </div>
                <div style={{ fontSize: 9, color: rColor, marginTop: 1 }}>
                  {w.reading}
                </div>
                <div style={{ fontSize: 9, color: C.textMuted }}>
                  {w.meaning}
                </div>
              </div>
            </div>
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
        {[
          ["완료", learnedWords.length],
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
  const [learnedKanji, setLearnedKanji] = useState(new Set());

  function openSituation(sit) {
    setSelectedSituation(sit);
    setSelectedWord(null);
    setSelectedKanji(null);
    setPhase("situation");
  }
  function openWordById(id) {
    const w = words.find((x) => x.id === id);
    if (w) {
      setSelectedWord(w);
      setSelectedKanji(null);
      setPhase("word");
    }
  }
  function openKanji(k) {
    setSelectedKanji(k);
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
    const isKanjiLearned = learnedKanji.has(selectedKanji);
    const handleKanjiQuestionClick = () => {
      setLearnedKanji((prev) => new Set([...prev, selectedKanji]));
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
          isLearned={learned.has(selectedWord.id)}
          onLearn={() => onLearn(selectedWord.id)}
          words={words}
          kanjiInfo={kanjiInfo}
          onKanjiSelect={(k) => {
            setSelectedKanji(k);
            setPhase("kanji");
          }}
          onNavigate={(w) => {
            setSelectedWord(w);
            setPhase("word");
          }}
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
  isLearned,
  onLearn,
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
  const isOnReading = word.readingType !== "kun";
  const readingForKanji = (k) =>
    isOnReading ? onYomi(k) || k : kanjiInfo[k]?.kunyomi || k;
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
    onLearn();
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

        <div style={sectionBoxStyle}>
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
                      background: !isOnReading ? `${C.kunColor}18` : "transparent",
                      borderRadius: 8,
                      padding: !isOnReading ? "4px 6px" : 0,
                      marginLeft: !isOnReading ? -6 : 0,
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
            background: showCharacterLine || isLearned ? "#ffffff" : C.brownDark,
            border: "none",
            borderRadius: 18,
            padding: showCharacterLine || isLearned ? "24px 12px" : "64px 12px",
            minHeight: showCharacterLine || isLearned ? 260 : 216,
            color: C.gold,
            fontSize: showCharacterLine || isLearned ? 13 : 22,
            fontWeight: 700,
            marginBottom: 0,
            cursor: "pointer",
          }}
        >
          {showCharacterLine || isLearned ? (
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
                        {rw.readingType === "on" ? "音" : "訓"}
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
// APP ROOT
// ─────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("word");
  const [learned, setLearned] = useState(new Set());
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
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                padding: "8px 24px",
                borderRadius: 9,
                border: "none",
                cursor: "pointer",
                background: tab === key ? C.brownDark : "transparent",
                color: tab === key ? C.goldLight : C.textMuted,
                fontSize: 15,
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
        {tab === "word" ? (
          <WordScreen
            learned={learned}
            onLearn={handleLearn}
            words={words}
            setWords={setWords}
            situations={situations}
            kanjiInfo={kanjiInfo}
            setKanjiInfo={setKanjiInfo}
          />
        ) : (
          <MapScreen learned={learned} words={words} kanjiInfo={kanjiInfo} />
        )}
      </div>
    </div>
  );
}
