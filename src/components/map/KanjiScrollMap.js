import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { C } from "../../theme/colors";
import { getMapKanjiStats } from "../../utils/kanjiMap";
import { buildMapBoard } from "../../utils/kanjiMapGrid";
import { loadKanjiMapPan, saveKanjiMapPan } from "../../utils/kanjiMapPanStorage";
import {
  loadTileLayout,
  saveTileLayout,
} from "../../utils/kanjiMapTileStorage";
import { getScoringClusterOutlines } from "../../utils/kanjiMapPlay";
import KanjiGridCanvas from "./KanjiGridCanvas";
import MapScorePanel from "./MapScorePanel";

export default function KanjiScrollMap({
  learned,
  learnedKanji,
  words,
  fillHeight = false,
  hideHeader = false,
  layoutResetKey = 0,
  playScore = 0,
  onBack,
  onReset,
  onBoardChange,
}) {
  const canvasRef = useRef(null);
  const [offset, setOffset] = useState({ y: 0 });
  const stats = getMapKanjiStats(words, learnedKanji);

  const contentKey = `${learned.size}:${learnedKanji.size}:${words.length}`;

  const [board, setBoard] = useState(() =>
    buildMapBoard({
      learnedKanji,
      words,
      learned,
      savedLayout: loadTileLayout(),
    })
  );

  useEffect(() => {
    setBoard(
      buildMapBoard({
        learnedKanji,
        words,
        learned,
        savedLayout: loadTileLayout(),
      })
    );
  }, [contentKey, learnedKanji, words, learned, layoutResetKey]);

  useEffect(() => {
    if (!layoutResetKey) return;
    setOffset({ y: loadKanjiMapPan().y });
  }, [layoutResetKey]);

  const wordById = useMemo(
    () => Object.fromEntries(words.map((w) => [w.id, w])),
    [words]
  );

  const scoreClusters = useMemo(
    () => getScoringClusterOutlines(board.placements, wordById),
    [board.placements, wordById]
  );

  const centerView = useCallback(() => {
    setOffset({ y: 0 });
  }, []);

  useLayoutEffect(() => {
    if (board.placements.length === 0) return;
    setOffset({ y: loadKanjiMapPan().y });
  }, [board.placements.length]);

  useEffect(() => {
    saveKanjiMapPan(offset);
  }, [offset]);

  useEffect(() => {
    saveTileLayout(board.placements);
  }, [board.placements]);

  useEffect(() => {
    onBoardChange?.(board);
  }, [board, onBoardChange]);

  const handleBoardChange = useCallback((nextBoard) => {
    setBoard(nextBoard);
  }, []);

  const hubCount = board.placements.filter((p) => p.kind === "hub").length;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flex: fillHeight ? 1 : undefined,
        minHeight: fillHeight ? 0 : undefined,
        width: "100%",
      }}
    >
      {!hideHeader && (
        <header
        style={{
          flexShrink: 0,
          textAlign: "center",
          padding: "4px 8px 10px",
        }}
      >
        <div style={{ fontSize: 13, color: C.textMuted, fontWeight: 700 }}>
          학습한 한자 · 단어 지도
        </div>
        <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}>
          {stats.learnedCount}/{stats.totalCount} 한자 · 허브 {hubCount} · 타일{" "}
          {board.placements.length}
          <br />
          타일 = 드래그로 이동 · 스크롤 = 오른쪽 버튼
        </div>
        <button
          type="button"
          onClick={centerView}
          style={{
            marginTop: 6,
            border: `1px solid ${C.border}`,
            borderRadius: 999,
            background: "rgba(255,255,255,.85)",
            color: C.textMuted,
            fontSize: 11,
            fontWeight: 700,
            padding: "4px 12px",
            cursor: "pointer",
          }}
        >
          맵 위로
        </button>
      </header>
      )}

      <MapScorePanel
        score={playScore}
        placements={board.placements}
        words={words}
        onBack={onBack}
        onReset={onReset}
      />

      <KanjiGridCanvas
        ref={canvasRef}
        board={board}
        wordById={wordById}
        offset={offset}
        onOffsetChange={setOffset}
        onBoardChange={handleBoardChange}
        fillHeight={fillHeight}
        scoreClusters={scoreClusters}
      />
    </div>
  );
}


