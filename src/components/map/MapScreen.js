import React, { useCallback, useEffect, useMemo, useState } from "react";
import { C } from "../../theme/colors";
import { getMapCategory, MAP_CATEGORY_STYLES } from "../../constants/mapCategories";
import { getMapKanjiStats } from "../../utils/kanjiMap";
import { buildMapBoard } from "../../utils/kanjiMapGrid";
import { computeLiveBoardScore, evaluateBoardScore } from "../../utils/kanjiMapPlay";
import { clearKanjiMapPan } from "../../utils/kanjiMapPanStorage";
import { clearTileLayout, loadTileLayout } from "../../utils/kanjiMapTileStorage";
import {
  clearMapPlayState,
  loadMapPlayState,
  saveMapPlayState,
} from "../../utils/mapPlayStorage";
import { getWordKanji } from "../../utils/content";
import KanjiScrollMap from "./KanjiScrollMap";
import MapProgressRing from "./MapProgressRing";
import CharacterAvatar from "../characters/CharacterAvatar";
import CharacterSpotlight from "../characters/CharacterSpotlight";
import { MAP_KANJI_MASCOT } from "../../constants/characters";

function buildCategorySummaries(mapSourceWords) {
  return Object.values(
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
      getWordKanji(word).forEach((k) => acc[category].kanji.add(k));
      return acc;
    }, {})
  );
}

export default function MapScreen({
  learned,
  learnedKanji,
  words,
  kanjiInfo,
  onKanjiMapActiveChange,
}) {
  const [mapMode, setMapMode] = useState("zone");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [playState, setPlayState] = useState(() => loadMapPlayState());
  const [mapLayoutResetKey, setMapLayoutResetKey] = useState(0);

  useEffect(() => {
    onKanjiMapActiveChange?.(mapMode === "kanji");
  }, [mapMode, onKanjiMapActiveChange]);

  const mapSourceWords = useMemo(
    () => words.filter((word) => getWordKanji(word).length > 0),
    [words]
  );
  const categorySummaries = useMemo(
    () => buildCategorySummaries(mapSourceWords),
    [mapSourceWords]
  );
  const hasMapContent = mapSourceWords.length > 0 || learnedKanji.size > 0;
  const mapKanjiStats = getMapKanjiStats(words, learnedKanji);
  const wordById = useMemo(
    () => Object.fromEntries(words.map((w) => [w.id, w])),
    [words]
  );
  const gateLiveScore = useMemo(() => {
    const board = buildMapBoard({
      learnedKanji,
      words,
      learned,
      savedLayout: loadTileLayout(),
    });
    return computeLiveBoardScore(board.placements, wordById);
  }, [learnedKanji, words, learned, wordById, mapLayoutResetKey, playState.score]);

  const handleResetPlay = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      !window.confirm("한자 맵 점수와 타일 배치를 초기화할까요? (학습 기록은 유지됩니다)")
    ) {
      return;
    }
    if (typeof window !== "undefined") {
      clearMapPlayState();
      clearKanjiMapPan();
      clearTileLayout();
    }
    setPlayState({ score: 0, scoredHubKeys: [], scoreLog: [] });
    setMapLayoutResetKey((k) => k + 1);
  }, []);

  const handleBoardChange = useCallback(
    (board) => {
      setPlayState((prev) => {
        const next = evaluateBoardScore(board.placements, words, prev);
        if (
          next.score === prev.score &&
          next.scoredHubKeys.length === prev.scoredHubKeys.length &&
          (next.scoreLog?.length ?? 0) === (prev.scoreLog?.length ?? 0)
        ) {
          return prev;
        }
        saveMapPlayState(next);
        return next;
      });
    },
    [words]
  );

  const enterKanjiMap = () => {
    setMapMode("kanji");
    setSelectedCategory(null);
  };

  const backToZoneMap = () => {
    setMapMode("zone");
    setSelectedCategory(null);
  };

  if (!hasMapContent) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <CharacterSpotlight
          characterKey="podo"
          message="한자가 연결된 단어를 학습하면 지도가 펼쳐져요."
        />
      </div>
    );
  }

  if (mapMode === "kanji") {
    return (
      <div
        className="map-screen--kanji"
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "6px 8px 4px",
          boxSizing: "border-box",
          background:
            "linear-gradient(180deg, #f8f4e8 0%, #f2ead8 52%, #eef1df 100%)",
        }}
      >
        <div
          style={{
            maxWidth: 520,
            width: "100%",
            margin: "0 auto",
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <KanjiScrollMap
            learned={learned}
            learnedKanji={learnedKanji}
            words={words}
            fillHeight
            hideHeader
            layoutResetKey={mapLayoutResetKey}
            playScore={playState.score}
            onBack={backToZoneMap}
            onReset={handleResetPlay}
            onBoardChange={handleBoardChange}
          />
        </div>
      </div>
    );
  }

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
          padding: "16px 16px 24px",
          boxSizing: "border-box",
          background:
            "linear-gradient(180deg, #f8f4e8 0%, #f2ead8 52%, #eef1df 100%)",
        }}
      >
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className="situation-back-button"
            style={{
              border: `1px solid ${C.border}`,
              borderRadius: 999,
              background: "rgba(255,255,255,.82)",
              color: C.text,
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 800,
              cursor: "pointer",
              marginBottom: 14,
            }}
          >
            ← 구역 목록
          </button>

          <div
            style={{
              borderRadius: 22,
              background: style.bg,
              border: `1px solid ${style.color}44`,
              padding: "16px 18px",
              marginBottom: 16,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div>
              <div style={{ color: style.color, fontSize: 20, fontWeight: 900 }}>
                {style.label} 구역
              </div>
              <div style={{ color: C.textMuted, fontSize: 12, marginTop: 4 }}>
                {style.ja} · {progress}%
              </div>
            </div>
            <MapProgressRing
              learned={learnedCount}
              total={zoneWords.length}
              color={style.color}
              size={72}
            />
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
                    background: isLearnedWord ? C.panel : "rgba(255,255,255,.42)",
                    border: `2px solid ${isLearnedWord ? C.border : `${C.border}88`}`,
                    borderRadius: 18,
                    padding: "12px 14px",
                    opacity: isLearnedWord ? 1 : 0.58,
                  }}
                >
                  <div
                    style={{
                      color: C.textMuted,
                      fontSize: 12,
                      fontFamily: "'Noto Sans JP', sans-serif",
                    }}
                  >
                    {isLearnedWord ? word.reading : "???"}
                  </div>
                  <div
                    style={{
                      color: C.gold,
                      fontFamily: "'Noto Serif JP', serif",
                      fontSize: 28,
                      fontWeight: 900,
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
    { left: "8%", top: 34 },
    { right: "8%", top: 64 },
    { left: "12%", top: 152 },
    { right: "10%", top: 182 },
    { left: "26%", top: 288 },
  ];

  return (
    <div
      style={{
        height: "100%",
        overflow: "auto",
        padding: "16px 16px 24px",
        boxSizing: "border-box",
        background:
          "linear-gradient(180deg, #f8f4e8 0%, #f2ead8 52%, #eef1df 100%)",
      }}
    >
      <div style={{ maxWidth: 520, margin: "0 auto" }}>
        <div
          style={{
            borderRadius: 28,
            minHeight: 400,
            position: "relative",
            overflow: "hidden",
            background:
              "radial-gradient(circle at 18% 18%, rgba(158,190,138,.34), transparent 28%), radial-gradient(circle at 78% 28%, rgba(226,185,132,.34), transparent 26%), #f7f1df",
            border: `1px solid ${C.border}`,
            boxShadow: "0 18px 42px rgba(70,54,30,0.12)",
            marginBottom: 14,
          }}
        >
          <div style={{ padding: "12px 14px 8px", position: "relative", zIndex: 1 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <CharacterAvatar characterKey="podo" size={40} />
              <div>
                <div style={{ color: C.gold, fontWeight: 900, fontSize: 17 }}>
                  일본어 탐험 지도
                </div>
                <div style={{ color: C.textMuted, fontSize: 11, marginTop: 2 }}>
                  포도와 함께 구역을 골라 카드를 모아보세요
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
                onClick={() => setSelectedCategory(summary.category)}
                style={{
                  position: "absolute",
                  ...pos,
                  width: 132,
                  border: `2px solid ${summary.color}66`,
                  borderRadius: 20,
                  background: "rgba(255,255,255,.88)",
                  boxShadow: "0 12px 28px rgba(70,54,30,0.12)",
                  padding: "10px 8px 12px",
                  cursor: "pointer",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 24 }}>{summary.label.slice(0, 1)}</div>
                <div style={{ color: summary.color, fontWeight: 900, fontSize: 13 }}>
                  {summary.label}
                </div>
                <div style={{ color: C.textMuted, fontSize: 10, marginTop: 3 }}>
                  {progress}% · {summary.kanji.size}자
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={enterKanjiMap}
          className="map-screen__kanji-door"
          style={{
            width: "100%",
            border: `1px solid ${C.border}`,
            borderRadius: 28,
            background:
              "linear-gradient(180deg, rgba(255,255,255,.82), rgba(245,238,220,.92))",
            boxShadow: "0 18px 42px rgba(70,54,30,0.10)",
            padding: "18px 18px 16px",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "stretch",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div
              className="map-screen__kanji-door-thumb-wrap"
              style={{
                flex: "1.35 1 200px",
                minWidth: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={`${process.env.PUBLIC_URL}/images/kanji-map-thumb.png`}
                alt=""
                width={320}
                height={240}
                decoding="async"
                className="map-screen__kanji-door-thumb"
                style={{
                  width: "100%",
                  maxWidth: 340,
                  aspectRatio: "4 / 3",
                  height: "auto",
                  borderRadius: 16,
                  objectFit: "cover",
                  background: "#f3ede4",
                  border: `1px solid ${C.border}`,
                  boxSizing: "border-box",
                }}
              />
            </div>
            <div
              style={{
                flex: "1 1 200px",
                minWidth: 0,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: C.gold,
                    letterSpacing: "-0.01em",
                  }}
                >
                  최고 점수에 도전!
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    flexWrap: "wrap",
                  }}
                >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <CharacterAvatar characterKey={MAP_KANJI_MASCOT} size={36} />
                  <div
                    style={{
                      color: C.gold,
                      fontSize: 22,
                      fontWeight: 900,
                    }}
                  >
                    한자 맵
                  </div>
                </div>
                  <div
                    style={{
                      borderRadius: 999,
                      background: C.brownDark,
                      color: C.goldLight,
                      padding: "8px 14px",
                      fontSize: 13,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {gateLiveScore.toLocaleString()}점
                  </div>
                </div>
                <div
                  style={{
                    color: C.textMuted,
                    fontSize: 13,
                    lineHeight: 1.4,
                  }}
                >
                  모모와 함께 단어 패를 맞추며 점수를 올려요
                </div>
              </div>
              <div
                style={{
                  flex: "0 0 auto",
                  width: "clamp(92px, 22vw, 120px)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 8,
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    color: C.textMuted,
                  }}
                >
                  한자
                </span>
                <div
                  style={{
                    width: "100%",
                    height: 12,
                    borderRadius: 999,
                    background: "rgba(60,55,45,0.12)",
                    overflow: "hidden",
                    border: `1px solid ${C.border}88`,
                  }}
                  aria-hidden
                >
                  <div
                    style={{
                      width: `${mapKanjiStats.totalCount > 0 ? mapKanjiStats.progress : 0}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${C.brown}, ${C.gold})`,
                      transition: "width 0.35s ease",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: C.textMuted,
                    fontVariantNumeric: "tabular-nums",
                    alignSelf: "flex-end",
                  }}
                >
                  {mapKanjiStats.learnedCount}/{mapKanjiStats.totalCount}
                </span>
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
