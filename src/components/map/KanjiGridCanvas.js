import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { C } from "../../theme/colors";
import {
  MAP_GRID_COLS,
  MAP_GRID_ROWS,
  canPlaceAt,
  clampMapScroll,
  computeBoardMetrics,
  fitMapCellPx,
  getPlacementId,
  movePlacement,
  snapPointerToGrid,
  tilePixelBounds,
} from "../../utils/kanjiMapGrid";
import { MahjongKanjiTile } from "../mahjong/MahjongTiles";
import { WordMiniStrip } from "./KanjiMapParts";

const TILE_SELECT_OUTLINE = "3px solid #5a5a5a";
const TILE_INVALID_OUTLINE = "3px solid #c53030";
const SCORE_SILVER_BORDER = "#c8d0dc";
const SCORE_SILVER_GLOW =
  "inset 0 0 0 3px #e8ecf2, 0 0 8px rgba(255,255,255,0.95), 0 0 14px rgba(192,200,216,0.85), 0 0 22px rgba(160,170,190,0.45)";

function ScoringClusterOutlines({ clusters, cellPx }) {
  if (!clusters?.length) return null;

  return clusters.map((cluster) => {
    const left = cluster.minCol * cellPx;
    const top = cluster.minRow * cellPx;
    const width = (cluster.maxCol - cluster.minCol + 1) * cellPx;
    const height = (cluster.maxRow - cluster.minRow + 1) * cellPx;

    return (
      <div
        key={`score-cluster-${cluster.key}`}
        className="map-score-cluster-outline"
        style={{
          position: "absolute",
          left,
          top,
          width,
          height,
          boxSizing: "border-box",
          border: `1px solid ${SCORE_SILVER_BORDER}`,
          borderRadius: 6,
          boxShadow: SCORE_SILVER_GLOW,
          pointerEvents: "none",
          zIndex: 45,
        }}
      />
    );
  });
}

function GridLines({ rows, cols, cellPx }) {
  const cells = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const b = tilePixelBounds(row, col, 1, cellPx);
      cells.push(
        <div
          key={`g-${row}-${col}`}
          style={{
            position: "absolute",
            left: b.left,
            top: b.top,
            width: b.width,
            height: b.height,
            boxSizing: "border-box",
            boxShadow: "inset 0 0 0 1px rgba(120, 95, 60, 0.22)",
            pointerEvents: "none",
          }}
        />
      );
    }
  }
  return cells;
}

function MapScrollRail({ scrollY, maxScroll, scrollStep, onScrollY }) {
  const trackRef = useRef(null);
  const thumbDragRef = useRef(null);

  const scrollBy = (delta) => {
    onScrollY(scrollY + delta);
  };

  const jumpToTrackY = useCallback(
    (clientY) => {
      const track = trackRef.current;
      if (!track || maxScroll <= 0) return;
      const rect = track.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      onScrollY(ratio * maxScroll);
    },
    [maxScroll, onScrollY]
  );

  const onTrackPointerDown = (event) => {
    if (event.button !== 0) return;
    jumpToTrackY(event.clientY);
    thumbDragRef.current = { pointerId: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onTrackPointerMove = (event) => {
    if (thumbDragRef.current?.pointerId !== event.pointerId) return;
    jumpToTrackY(event.clientY);
  };

  const onTrackPointerUp = (event) => {
    if (thumbDragRef.current?.pointerId === event.pointerId) {
      thumbDragRef.current = null;
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const thumbRatio = maxScroll > 0 ? scrollY / maxScroll : 0;
  const thumbHeightPct = maxScroll > 0 ? Math.max(12, (1 / (maxScroll / 120 + 1)) * 100) : 100;

  const btnStyle = {
    width: 32,
    height: 32,
    border: `1px solid ${C.border}`,
    borderRadius: 8,
    background: "rgba(255,255,255,0.92)",
    color: C.textMuted,
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
    flexShrink: 0,
    padding: 0,
  };

  return (
    <div
      className="map-scroll-rail"
      style={{
        width: 44,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "8px 6px",
        gap: 8,
        background: "rgba(255,255,255,0.55)",
        borderLeft: `1px solid ${C.border}`,
        touchAction: "none",
      }}
      aria-label="맵 세로 스크롤"
    >
      <button
        type="button"
        className="map-scroll-rail__btn"
        style={{
          ...btnStyle,
          opacity: scrollY <= 0 ? 0.35 : 1,
        }}
        disabled={scrollY <= 0}
        onClick={() => scrollBy(-scrollStep)}
        aria-label="위로"
      >
        ▲
      </button>
      <div
        ref={trackRef}
        onPointerDown={onTrackPointerDown}
        onPointerMove={onTrackPointerMove}
        onPointerUp={onTrackPointerUp}
        onPointerCancel={onTrackPointerUp}
        style={{
          flex: 1,
          width: 10,
          minHeight: 72,
          borderRadius: 5,
          background: "rgba(120, 100, 70, 0.2)",
          position: "relative",
          cursor: "pointer",
        }}
      >
        {maxScroll > 0 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              width: "100%",
              height: `${thumbHeightPct}%`,
              top: `${thumbRatio * (100 - thumbHeightPct)}%`,
              borderRadius: 5,
              background: "#6b6b6b",
              pointerEvents: "none",
            }}
          />
        )}
      </div>
      <button
        type="button"
        className="map-scroll-rail__btn"
        style={{
          ...btnStyle,
          opacity: scrollY >= maxScroll ? 0.35 : 1,
        }}
        disabled={scrollY >= maxScroll}
        onClick={() => scrollBy(scrollStep)}
        aria-label="아래로"
      >
        ▼
      </button>
    </div>
  );
}

const KanjiGridCanvas = forwardRef(function KanjiGridCanvas(
  {
    board,
    wordById,
    offset,
    onOffsetChange,
    onBoardChange,
    fillHeight = false,
    scoreClusters,
  },
  ref
) {
  const canvasRef = useRef(null);
  const scrollRef = useRef(null);
  const tileDragRef = useRef(null);
  const dragPreviewRef = useRef(null);
  const [dragPreview, setDragPreview] = useState(null);
  const [viewportH, setViewportH] = useState(360);
  const [viewportW, setViewportW] = useState(MAP_GRID_COLS * 43);

  useImperativeHandle(ref, () => canvasRef.current);

  const { placements, rows, cols } = board;
  const cellPx = fitMapCellPx(viewportW, cols);
  const width = cols * cellPx;
  const height = rows * cellPx;
  const maxScroll = Math.max(0, height - viewportH);
  const scrollStep = cellPx * 2;

  const updateDragPreview = useCallback((preview) => {
    dragPreviewRef.current = preview;
    setDragPreview(preview);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const measure = () => {
      setViewportH(el.clientHeight);
      setViewportW(el.clientWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fillHeight]);

  useEffect(() => {
    if (viewportH <= 0) return;
    const clamped = clampMapScroll(offset.y, height, viewportH);
    if (Math.abs(clamped - offset.y) > 1) {
      onOffsetChange({ y: clamped });
    }
  }, [viewportH, height, offset.y, onOffsetChange]);

  const setScrollY = useCallback(
    (scrollY) => {
      const nextY = clampMapScroll(scrollY, height, viewportH);
      onOffsetChange({ y: nextY });
    },
    [height, onOffsetChange, viewportH]
  );

  const commitPlacements = useCallback(
    (nextPlacements) => {
      onBoardChange(computeBoardMetrics(nextPlacements, cellPx));
    },
    [cellPx, onBoardChange]
  );

  const handlePointerMove = useCallback(
    (event) => {
      const tileDrag = tileDragRef.current;
      if (!tileDrag || tileDrag.pointerId !== event.pointerId) return;

      const scrollEl = scrollRef.current;
      if (!scrollEl) return;
      const snapped = snapPointerToGrid(
        event.clientX,
        event.clientY,
        tileDrag.grabOffsetX,
        tileDrag.grabOffsetY,
        scrollEl,
        tileDrag.widthCols,
        offset.y,
        cellPx
      );
      const valid = canPlaceAt(
        placements,
        snapped.row,
        snapped.col,
        tileDrag.widthCols,
        tileDrag.id
      );
      updateDragPreview({
        id: tileDrag.id,
        row: snapped.row,
        col: snapped.col,
        widthCols: tileDrag.widthCols,
        valid,
      });
    },
    [cellPx, offset.y, placements, updateDragPreview]
  );

  const finishTileDrag = useCallback(
    (pointerId) => {
      const tileDrag = tileDragRef.current;
      if (!tileDrag || tileDrag.pointerId !== pointerId) return;

      const preview = dragPreviewRef.current;
      if (preview && preview.id === tileDrag.id && preview.valid) {
        const { placements: next } = movePlacement(
          placements,
          tileDrag.id,
          preview.row,
          preview.col
        );
        commitPlacements(next);
      }

      tileDragRef.current = null;
      updateDragPreview(null);
    },
    [commitPlacements, placements, updateDragPreview]
  );

  const endPointer = useCallback(
    (event) => {
      if (tileDragRef.current?.pointerId === event.pointerId) {
        finishTileDrag(event.pointerId);
      }
      if (canvasRef.current?.hasPointerCapture(event.pointerId)) {
        canvasRef.current.releasePointerCapture(event.pointerId);
      }
    },
    [finishTileDrag]
  );

  const onTilePointerDown = useCallback(
    (event, item) => {
      if (event.button !== 0) return;
      event.stopPropagation();

      const scrollEl = scrollRef.current;
      const canvas = canvasRef.current;
      if (!scrollEl || !canvas) return;

      const bounds = tilePixelBounds(item.row, item.col, item.widthCols, cellPx);
      const rect = scrollEl.getBoundingClientRect();
      const pointerX = event.clientX - rect.left;
      const pointerY = event.clientY - rect.top + offset.y;

      tileDragRef.current = {
        id: getPlacementId(item),
        pointerId: event.pointerId,
        grabOffsetX: pointerX - bounds.left,
        grabOffsetY: pointerY - bounds.top,
        widthCols: item.widthCols,
      };
      updateDragPreview({
        id: getPlacementId(item),
        row: item.row,
        col: item.col,
        widthCols: item.widthCols,
        valid: true,
      });

      canvas.setPointerCapture(event.pointerId);
    },
    [cellPx, offset.y, updateDragPreview]
  );

  return (
    <div
      ref={canvasRef}
      className="map-grid-shell"
      style={{
        position: "relative",
        flex: fillHeight ? 1 : undefined,
        minHeight: fillHeight ? 0 : 360,
        borderRadius: 20,
        overflow: "hidden",
        border: `1px solid ${C.border}`,
        background:
          "radial-gradient(circle at 18% 18%, rgba(158,190,138,.15), transparent 28%), #f3ead8",
        touchAction: "none",
        display: "flex",
        flexDirection: "row",
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
    >
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          minWidth: 0,
          height: "100%",
          overflow: "hidden",
          touchAction: "none",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: -offset.y,
            width,
            height,
          }}
        >
          <GridLines rows={MAP_GRID_ROWS} cols={MAP_GRID_COLS} cellPx={cellPx} />

          <ScoringClusterOutlines clusters={scoreClusters} cellPx={cellPx} />

          {placements.length === 0 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: Math.min(height * 0.35, 120),
                transform: "translate(-50%, -50%)",
                color: C.textMuted,
                fontSize: 13,
                textAlign: "center",
                width: 240,
              }}
            >
              아직 모은 한자 타일이 없어요.
              <br />
              단어 탭에서 단어를 열면 한자가 여기 쌓여요.
            </div>
          ) : (
            placements.map((item) => {
              const id = getPlacementId(item);
              const isSelected = dragPreview?.id === id;
              const displayRow = isSelected ? dragPreview.row : item.row;
              const displayCol = isSelected ? dragPreview.col : item.col;
              const bounds = tilePixelBounds(
                displayRow,
                displayCol,
                item.widthCols,
                cellPx
              );
              const canDrop = !isSelected || dragPreview.valid;
              const word = item.kind === "word" ? wordById[item.wordId] : null;

              return (
                <div
                  key={id}
                  data-map-tile
                  onPointerDown={(event) => onTilePointerDown(event, item)}
                  style={{
                    position: "absolute",
                    left: bounds.left,
                    top: bounds.top,
                    width: bounds.width,
                    height: bounds.height,
                    zIndex: isSelected ? 50 : item.kind === "hub" ? 2 : 3,
                    cursor: isSelected
                      ? canDrop
                        ? "grabbing"
                        : "not-allowed"
                      : "grab",
                    pointerEvents: "auto",
                    overflow: "visible",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      boxSizing: "border-box",
                      overflow: "hidden",
                      outline: isSelected
                        ? canDrop
                          ? TILE_SELECT_OUTLINE
                          : TILE_INVALID_OUTLINE
                        : "none",
                      outlineOffset: -3,
                    }}
                  >
                    {item.kind === "hub" ? (
                      <MahjongKanjiTile
                        char={item.char}
                        blackInk
                        fillCell
                        tileWidth={cellPx}
                      />
                    ) : word ? (
                      <WordMiniStrip
                        word={word}
                        tileWidth={cellPx}
                        fillCell
                      />
                    ) : null}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <MapScrollRail
        scrollY={offset.y}
        maxScroll={maxScroll}
        scrollStep={scrollStep}
        onScrollY={setScrollY}
      />
    </div>
  );
});

export default KanjiGridCanvas;
