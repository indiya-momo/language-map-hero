import React, { useState, useCallback, useRef } from "react";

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
];

// ─────────────────────────────────────────────
// 색상
// ─────────────────────────────────────────────
const C = {
  bg: "#0f0e0b",
  panel: "#161410",
  border: "#2a2820",
  gold: "#c6a84b",
  goldLight: "#e8d080",
  brown: "#7a5c2e",
  brownDark: "#3d2e14",
  brownLight: "#b8864a",
  gray: "#2e2c26",
  grayMid: "#3a3830",
  grayLight: "#5a5648",
  text: "#e8e4d9",
  textDim: "#8a8472",
  textMuted: "#4a4838",
  green: "#4a7a5a",
  onColor: "#ff7070",
  kunColor: "#70aaff",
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
          : `linear-gradient(145deg, #2a2820, ${C.grayMid})`,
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
  kanjiInfo,
  setKanjiInfo,
}) {
  const [phase, setPhase] = useState("gallery"); // gallery | situation | word | kanji
  const [selectedSituation, setSelectedSituation] = useState(null);
  const [selectedWord, setSelectedWord] = useState(null);
  const [selectedKanji, setSelectedKanji] = useState(null);

  // SAMPLE SITUATIONS: 실제 앱 데이터로 교체하세요.
  const SITUATIONS = [
    {
      id: "s1",
      title: "駅のホーム",
      thumbnail: "",
      image: "",
      wordIds: ["w6", "w5"],
    },
    {
      id: "s2",
      title: "学校",
      thumbnail: "",
      image: "",
      wordIds: ["w1", "w2", "w4"],
    },
    {
      id: "s3",
      title: "家の中",
      thumbnail: "",
      image: "",
      wordIds: ["w8", "w10"],
    },
  ];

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
        {SITUATIONS.map((s) => (
          <div
            key={s.id}
            onClick={() => openSituation(s)}
            style={{
              cursor: "pointer",
              border: `1px solid ${C.border}`,
              borderRadius: 10,
              padding: 8,
              background: C.panel,
            }}
          >
            <div
              style={{
                height: 96,
                background: "#0b0b0b",
                borderRadius: 8,
                marginBottom: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: C.textMuted,
              }}
            >
              Illustration
            </div>
            <div style={{ color: C.text, fontSize: 13, fontWeight: 700 }}>
              {s.title}
            </div>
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
        style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 12 }}
      >
        <div
          style={{
            borderRadius: 12,
            overflow: "hidden",
            border: `1px solid ${C.border}`,
            background: "#080807",
          }}
        >
          <div
            style={{
              height: 360,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: C.textMuted,
            }}
          >
            Full Illustration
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

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {sceneWords.map((w) => {
              const isLearned = learned.has(w.id);
              return (
                <div
                  key={w.id}
                  style={{
                    borderRadius: 10,
                    padding: 10,
                    background: C.bg,
                    border: `1px solid ${isLearned ? C.brownDark : C.border}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    onClick={() => openWordById(w.id)}
                    style={{ cursor: "pointer", textAlign: "left" }}
                  >
                    <div style={{ fontSize: 14, color: C.text }}>
                      {w.word}{" "}
                      <small style={{ color: C.textMuted }}>{w.reading}</small>
                    </div>
                    <div style={{ fontSize: 12, color: C.textMuted }}>
                      {w.meaning}
                    </div>
                  </div>
                  <div
                    style={{ display: "flex", gap: 8, alignItems: "center" }}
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
                      onClick={() => onLearn(w.id)}
                      style={{
                        background: C.brownDark,
                        border: `1px solid ${C.brownLight}55`,
                        color: C.goldLight,
                        padding: "6px 10px",
                        borderRadius: 8,
                        cursor: "pointer",
                      }}
                    >
                      {learned.has(w.id) ? "학습완료" : "학습"}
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

function WordCard({ word, isLearned, onLearn, words, kanjiInfo, onNavigate }) {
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
                key={k}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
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
            background: "#0d0c0a",
            borderRadius: 10,
            padding: "12px 14px",
            fontSize: 12,
            color: C.textDim,
            lineHeight: 1.7,
            marginBottom: 14,
          }}
        >
          {word.desc}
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
                  background: "#0d0c0a",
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
  const [kanjiInfo, setKanjiInfo] = useState(INITIAL_KANJI_INFO);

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
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #2a2820; border-radius: 2px; }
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
