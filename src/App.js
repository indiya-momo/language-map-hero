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
    wordIds: ["w_gyunyu", "w_ryokucha"],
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

function splitList(value = "") {
  if (Array.isArray(value)) return value;
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeWord(row) {
  return {
    ...row,
    kanji: splitList(row.kanji),
    readingType: row.readingType || "on",
    desc: row.desc || `${row.word}는 ${row.meaning}을 뜻하는 단어.`,
  };
}

function normalizeSituation(row) {
  const wordIds = [
    row.selectable_1,
    row.selectable_2,
    row.selectable_3,
    row.selectable_4,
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
    thumbnail: row.image || "",
    image: row.image || "",
    wordIds,
    dialogues,
  };
}

function normalizeKanji(rows) {
  return rows.reduce((acc, row) => {
    if (!row.char) return acc;
    acc[row.char] = {
      meaning: row.meaning_ko || "",
      onyomi: row.onyomi || "",
      kunyomi: row.kunyomi || "",
      note: row.note || "",
      connectedWordIds: splitList(row.connected_word_ids),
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
                height: 96,
                background: C.illoBg,
                borderRadius: 8,
                marginBottom: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: C.textMuted,
                fontSize: 12,
              }}
            >
              {s.id === "conbini_drinks" ? "편의점 음료 일러스트" : "Illustration"}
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
      .filter(Boolean);
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(280px,1fr) minmax(260px,360px)",
          gap: 16,
          alignItems: "start",
        }}
      >
        <div
          style={{
            borderRadius: 18,
            overflow: "hidden",
            border: `1px solid ${C.border}`,
            background: C.illoBg,
            minHeight: 420,
            position: "relative",
          }}
        >
          <div
            style={{
              minHeight: 420,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: C.textMuted,
              padding: 24,
              textAlign: "center",
            }}
          >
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

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontSize: 16, color: C.text, fontWeight: 700 }}>
              {selectedSituation.title}
              {selectedSituation.titleJa && (
                <span
                  style={{
                    marginLeft: 8,
                    fontSize: 12,
                    color: C.gold,
                    fontWeight: 500,
                  }}
                >
                  {selectedSituation.titleJa}
                </span>
              )}
            </div>
            <div>
              <button
                onClick={() => {
                  setSelectedSituation(null);
                  setPhase("gallery");
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  color: C.textMuted,
                  cursor: "pointer",
                }}
              >
                ← 목록
              </button>
            </div>
          </div>

          {selectedSituation.description && (
            <div style={{ fontSize: 12, color: C.textDim, lineHeight: 1.6 }}>
              {selectedSituation.description}
            </div>
          )}

          {selectedSituation.dialogues?.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {selectedSituation.dialogues.map((line, idx) => (
                <div
                  key={`${line.ja}-${idx}`}
                  style={{
                    alignSelf: idx % 2 === 0 ? "flex-start" : "flex-end",
                    maxWidth: "88%",
                    background: C.panel,
                    border: `1px solid ${C.border}`,
                    borderRadius: 18,
                    padding: "10px 12px",
                    boxShadow: "0 4px 14px rgba(40,32,18,0.07)",
                  }}
                >
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: C.text,
                      fontFamily: "'Noto Serif JP', serif",
                    }}
                  >
                    {line.ja}
                  </div>
                  <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}>
                    {line.ko}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              marginTop: 6,
              fontSize: 12,
              color: C.textMuted,
              fontWeight: 700,
            }}
          >
            아래 단어를 선택해서 카드로 이동
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {sceneWords.map((w) => {
              const isLearned = learned.has(w.id);
              return (
                <div
                  key={w.id}
                  style={{
                    borderRadius: 14,
                    padding: 12,
                    background: C.panel,
                    border: `1px solid ${isLearned ? C.brownDark : C.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div
                    onClick={() => openWordById(w.id)}
                    style={{ cursor: "pointer", textAlign: "left" }}
                  >
                    <div
                      style={{
                        fontSize: 28,
                        color: C.gold,
                        fontFamily: "'Noto Serif JP', serif",
                        fontWeight: 800,
                      }}
                    >
                      {w.word}
                    </div>
                    <div style={{ fontSize: 12, color: C.textMuted }}>
                      {w.reading}
                    </div>
                    <div style={{ fontSize: 13, color: C.text, marginTop: 4 }}>
                      {w.meaning}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", gap: 6 }}>
                      {w.kanji.map((k) => {
                        const locked = !kanjiInfo[k] || !kanjiInfo[k].meaning;
                        return (
                          <div
                            key={k}
                            onClick={() => {
                              if (locked) unlockKanji(k);
                              else openKanji(k);
                            }}
                            style={{ cursor: "pointer" }}
                          >
                            <BrickChar
                              ch={k}
                              isBrown={learned.has(w.id)}
                              size={44}
                            />
                            <div
                              style={{
                                fontSize: 10,
                                color: C.textMuted,
                                textAlign: "center",
                              }}
                            >
                              {locked ? "잠김" : "열기"}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <button
                      onClick={() => openWordById(w.id)}
                      style={{
                        background: C.brownDark,
                        border: `1px solid ${C.brownLight}55`,
                        color: C.gold,
                        padding: "6px 10px",
                        borderRadius: 8,
                        cursor: "pointer",
                      }}
                    >
                      {learned.has(w.id) ? "다시 보기" : "카드 보기"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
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
    const related = words.filter((w) => w.kanji.includes(selectedKanji));
    return (
      <div
        style={{
          maxWidth: 720,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ fontSize: 44 }}>
            <BrickChar ch={selectedKanji} isBrown={true} size={88} />
          </div>
          <div>
            <div style={{ fontSize: 18, color: C.gold }}>{selectedKanji}</div>
            <div style={{ fontSize: 13, color: C.textMuted }}>
              {info.meaning}
            </div>
            <div style={{ marginTop: 6, fontSize: 12, color: C.onColor }}>
              音: {kataToHira(info.onyomi || "")}
            </div>
            <div style={{ fontSize: 12, color: C.kunColor }}>
              訓: {info.kunyomi || ""}
            </div>
          </div>
          <div style={{ marginLeft: "auto" }}>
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
              ← 닫기
            </button>
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: 13,
              color: C.text,
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            이 한자가 들어간 단어
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {related.map((rw) => (
              <button
                key={rw.id}
                onClick={() => openWordById(rw.id)}
                style={{
                  textAlign: "left",
                  padding: 10,
                  borderRadius: 8,
                  background: C.panel,
                  border: `1px solid ${C.border}`,
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: 14, color: C.text }}>
                  {rw.word}{" "}
                  <small style={{ color: C.textMuted }}>{rw.reading}</small>
                </div>
                <div style={{ fontSize: 12, color: C.textMuted }}>
                  {rw.meaning}
                </div>
              </button>
            ))}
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
      <h2 style={{ marginBottom: 12 }}>VOCA</h2>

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
  const rColor = getReadingColor(word.readingType);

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
        {/* 한자 블록 */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
            marginBottom: 14,
          }}
        >
          {word.kanji.map((k) => {
            const info = kanjiInfo[k] || {};
            return (
              <div
                onClick={() => onKanjiSelect?.(k)}
                key={k}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  cursor: onKanjiSelect ? "pointer" : "default",
                }}
              >
                <span style={{ fontSize: 9, color: rColor }}>
                  {kataToHira(info.onyomi || "") || info.kunyomi || ""}
                </span>
                <BrickChar ch={k} isBrown={isLearned} size={58} />
                <span style={{ fontSize: 9, color: C.textMuted }}>
                  {info.meaning || ""}
                </span>
              </div>
            );
          })}
        </div>

        {/* 읽기 방식 배지 */}
        <div style={{ textAlign: "center", marginBottom: 4 }}>
          <span
            style={{
              fontSize: 11,
              color: rColor,
              border: `1px solid ${rColor}44`,
              borderRadius: 5,
              padding: "2px 8px",
            }}
          >
            {word.readingType === "on" ? "음독" : "훈독"}
          </span>
        </div>

        <div
          style={{
            textAlign: "center",
            fontSize: 20,
            color: C.gold,
            fontFamily: "'Noto Serif JP', serif",
            marginBottom: 4,
          }}
        >
          {word.reading}
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: 15,
            color: C.text,
            marginBottom: 14,
          }}
        >
          {word.meaning}
        </div>
        <div
          style={{
            background: C.cardInset,
            borderRadius: 10,
            padding: "12px 14px",
            fontSize: 12,
            color: C.textDim,
            lineHeight: 1.7,
            marginBottom: 14,
          }}
        >
          <div>{word.desc}</div>
          {word.breakdown && (
            <div style={{ marginTop: 8 }}>
              <strong style={{ color: C.text }}>한자 분해:</strong>{" "}
              {word.breakdown}
            </div>
          )}
          {word.learningPoint && (
            <div style={{ marginTop: 8 }}>
              <strong style={{ color: C.text }}>포인트:</strong>{" "}
              {word.learningPoint}
            </div>
          )}
          {word.characterLine && (
            <div
              style={{
                marginTop: 8,
                padding: "8px 10px",
                borderRadius: 8,
                background: C.panel,
                color: C.gold,
                fontWeight: 700,
              }}
            >
              {word.characterLine}
            </div>
          )}
          {word.exampleJa && (
            <div style={{ marginTop: 8, color: C.text }}>
              {word.exampleJa}
              {word.exampleKo && (
                <div style={{ color: C.textMuted }}>{word.exampleKo}</div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={onLearn}
          style={{
            width: "100%",
            background: isLearned
              ? C.brownDark
              : `linear-gradient(135deg, ${C.brownDark}, ${C.brown})`,
            border: `1px solid ${C.brownLight}55`,
            borderRadius: 12,
            padding: 12,
            color: C.goldLight,
            fontSize: 13,
            fontWeight: 700,
            marginBottom: 16,
            cursor: "pointer",
          }}
        >
          {isLearned ? "✓ 학습 완료" : "✓ 학습 완료로 표시"}
        </button>

        {/* 한자별 연결 단어 */}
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
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontSize: 22,
              fontFamily: "'Noto Serif JP', serif",
              color: C.gold,
            }}
          >
            漢
          </span>
          <span
            style={{ fontSize: 10, color: C.textMuted, letterSpacing: ".12em" }}
          >
            KANJI EXPLORER
          </span>
        </div>

        <div
          style={{
            display: "flex",
            gap: 3,
            background: C.bg,
            borderRadius: 9,
            padding: 3,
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
                padding: "5px 14px",
                borderRadius: 6,
                border: "none",
                cursor: "pointer",
                background: tab === key ? C.brownDark : "transparent",
                color: tab === key ? C.goldLight : C.textMuted,
                fontSize: 12,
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
