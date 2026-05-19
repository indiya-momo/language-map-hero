import React, { useCallback, useRef, useState } from "react";
import { C } from "../../theme/colors";
import { getMapCategory, MAP_CATEGORY_STYLES } from "../../constants/mapCategories";
import {
  getLearnedKanjiPreviewChars,
  getMapKanjiStats,
} from "../../utils/kanjiMap";
import { getWordKanji } from "../../utils/content";
import { MahjongKanjiTile } from "../mahjong/MahjongTiles";
import { KanjiMapCanvas } from "./KanjiMapParts";
import MapProgressRing from "./MapProgressRing";

export default function MapScreen({ learned, learnedKanji, words, kanjiInfo }) {
  const [mapMode, setMapMode] = useState("zone");
  const offsetRef = useRef({ x: 0, y: 0 });
  const [offsetState, setOffsetState] = useState({ x: 0, y: 0 });
  const [selectedCategory, setSelectedCategory] = useState(null);
  const panStart = useRef(null);
  const isPanning = useRef(false);

  const mapSourceWords = words.filter((word) => getWordKanji(word).length > 0);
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
  const hasMapContent = mapSourceWords.length > 0 || learnedKanji.size > 0;
  const mapKanjiStats = getMapKanjiStats(words, learnedKanji);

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
      const zoneWords = mapSourceWords.filter(
        (word) => getMapCategory(word) === selectedCategory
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
    const previewKanji = getLearnedKanjiPreviewChars(learnedKanji, 5);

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
            offsetRef.current = { x: 0, y: 0 };
            setOffsetState({ x: 0, y: 0 });
          }}
          style={{
            maxWidth: 520,
            width: "100%",
            minHeight: 250,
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
                justifyContent: "center",
                marginTop: 14,
              }}
            >
              <MapProgressRing
                learned={mapKanjiStats.learnedCount}
                total={mapKanjiStats.totalCount}
                color={C.gold}
                size={86}
                label={`${mapKanjiStats.progress}% · 한자 ${mapKanjiStats.totalCount}개`}
              />
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "nowrap",
                gap: 8,
                marginTop: 14,
                justifyContent: "center",
                overflowX: "auto",
              }}
            >
              {previewKanji.length > 0 ? (
                previewKanji.map((char) => (
                  <MahjongKanjiTile
                    key={char}
                    char={char}
                    info={kanjiInfo[char] || {}}
                    isLearned
                    blackInk
                    compact
                  />
                ))
              ) : (
                <div
                  style={{
                    width: "100%",
                    textAlign: "center",
                    color: C.textMuted,
                    fontSize: 12,
                    padding: "8px 0",
                  }}
                >
                  단어를 학습하면 한자 타일이 모여요
                </div>
              )}
            </div>
          </div>
        </button>
      </div>
    );
  }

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
      <div
        style={{
          maxWidth: 520,
          margin: "0 auto",
          minHeight: "calc(100% - 32px)",
          display: "grid",
          gridTemplateRows: "auto 1fr",
          gap: 14,
        }}
      >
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
            onClick={() => {
              setMapMode("zone");
            }}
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
            ← 구역 맵
          </button>
          {modeToggle}
        </div>

        <div
          style={{
            borderRadius: 28,
            background:
              "linear-gradient(180deg, rgba(255,255,255,.82), rgba(245,238,220,.9))",
            border: `1px solid ${C.border}`,
            boxShadow: "0 18px 42px rgba(70,54,30,0.10)",
            padding: "24px 16px 28px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.28,
              backgroundImage:
                "linear-gradient(rgba(130,110,72,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(130,110,72,.12) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            <div style={{ color: C.gold, fontSize: 22, fontWeight: 900 }}>한자 맵</div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: 16,
              }}
            >
              <MapProgressRing
                learned={mapKanjiStats.learnedCount}
                total={mapKanjiStats.totalCount}
                color={C.gold}
                size={96}
                label={`${mapKanjiStats.progress}% · 한자 ${mapKanjiStats.totalCount}개`}
              />
            </div>
          </div>
          <div style={{ position: "relative", zIndex: 1, marginTop: 20 }}>
            <KanjiMapCanvas
              learnedKanji={learnedKanji}
              words={words}
              learned={learned}
              kanjiInfo={kanjiInfo}
              offset={offsetState}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
