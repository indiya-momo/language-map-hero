import {
  getHubWordSide,
  getMapHubChars,
  getWordMiniSegments,
  getWordsForHub,
} from "./kanjiMap";

/** Default tile size (px); viewport may scale down via fitMapCellPx. */
export const MAP_CELL_PX = 43;
/** Right-side scroll control width (px). */
export const MAP_SCROLL_RAIL_PX = 44;
/** Fixed map grid: 7 columns × 50 rows. */
export const MAP_FIXED_COLS = 7;
export const MAP_MAX_ROWS = 50;

export const MAP_GRID_COLS = MAP_FIXED_COLS;
export const MAP_GRID_ROWS = MAP_MAX_ROWS;
export const MAP_MAX_COLS = MAP_FIXED_COLS;

export function clampMapRow(row) {
  return Math.max(0, Math.min(MAP_MAX_ROWS - 1, row));
}

export function clampMapCol(col, widthCols = 1) {
  const maxCol = MAP_FIXED_COLS - widthCols;
  return Math.max(0, Math.min(maxCol, col));
}

/** Cell size so all columns fit in the grid viewport (no horizontal clip). */
export function fitMapCellPx(viewportWidth, cols = MAP_GRID_COLS) {
  const available = Math.max(1, Math.floor(viewportWidth || cols * MAP_CELL_PX));
  return Math.max(28, Math.floor(available / cols));
}

export function clampMapScroll(scrollY, gridHeightPx, viewportHeightPx) {
  const maxScroll = Math.max(0, gridHeightPx - viewportHeightPx);
  return Math.max(0, Math.min(maxScroll, scrollY));
}

function columnsOverlap(colA, widthA, colB, widthB) {
  return colA < colB + widthB && colA + widthA > colB;
}

function rectsOverlap(rowA, colA, wA, hA, rowB, colB, wB, hB) {
  return (
    rowA < rowB + hB &&
    rowA + hA > rowB &&
    columnsOverlap(colA, wA, colB, wB)
  );
}

export function placementsOverlap(a, b) {
  return rectsOverlap(
    a.row,
    a.col,
    a.widthCols,
    1,
    b.row,
    b.col,
    b.widthCols,
    1
  );
}

/** Pixels to offset each stacked tile so tiles underneath remain visible. */
export const MAP_STACK_PEEK_PX = 6;

function sortStackBottomToTop(a, b) {
  if (a.kind !== b.kind) return a.kind === "hub" ? -1 : 1;
  return getPlacementId(a).localeCompare(getPlacementId(b));
}

/**
 * Stack index for overlapping tiles (0 = bottom, higher = drawn on top).
 * dragPreview: { id, row, col } while dragging.
 */
export function getPlacementStackMeta(placements, placementId, dragPreview = null) {
  const resolved = placements.map((item) => {
    const id = getPlacementId(item);
    if (dragPreview?.id === id) {
      return { ...item, row: dragPreview.row, col: dragPreview.col };
    }
    return item;
  });

  const target = resolved.find((item) => getPlacementId(item) === placementId);
  if (!target) return { stackIndex: 0, stackSize: 1 };

  const group = resolved.filter(
    (item) =>
      getPlacementId(item) === placementId ||
      placementsOverlap(target, item)
  );
  group.sort(sortStackBottomToTop);

  const stackIndex = group.findIndex((item) => getPlacementId(item) === placementId);
  return { stackIndex, stackSize: group.length };
}

export function getPlacementId(item) {
  return item.kind === "hub" ? `hub:${item.char}` : `word:${item.wordId}`;
}

export function getWordWidthCols(word) {
  return Math.max(1, getWordMiniSegments(word).length);
}

export function canPlaceAt(placements, row, col, widthCols, excludeId = null) {
  if (row < 0 || row >= MAP_MAX_ROWS || col < 0 || col + widthCols > MAP_FIXED_COLS) {
    return false;
  }
  return !placements.some((item) => {
    if (excludeId && getPlacementId(item) === excludeId) return false;
    return rectsOverlap(
      row,
      col,
      widthCols,
      1,
      item.row,
      item.col,
      item.widthCols,
      1
    );
  });
}

function isCellOccupied(occupied, row, col, widthCols) {
  for (let c = col; c < col + widthCols; c += 1) {
    if (occupied.has(`${row}:${c}`)) return true;
  }
  return false;
}

function markCells(occupied, row, col, widthCols) {
  for (let c = col; c < col + widthCols; c += 1) {
    occupied.add(`${row}:${c}`);
  }
}

/** First free slot: same column first (vertical), then other columns. */
function findFreeSlot(occupied, widthCols, preferredCol = 0) {
  for (let row = 0; row < MAP_MAX_ROWS; row += 1) {
    const col = Math.min(preferredCol, MAP_FIXED_COLS - widthCols);
    if (!isCellOccupied(occupied, row, col, widthCols)) {
      return { row, col };
    }
  }
  for (let row = 0; row < MAP_MAX_ROWS; row += 1) {
    for (let col = 0; col <= MAP_FIXED_COLS - widthCols; col += 1) {
      if (!isCellOccupied(occupied, row, col, widthCols)) {
        return { row, col };
      }
    }
  }
  return { row: 0, col: 0 };
}

/** Remove overlaps; keep column, push down. */
export function repackNoOverlap(placements) {
  const sorted = [...placements].sort((a, b) => {
    if (a.row !== b.row) return a.row - b.row;
    return a.col - b.col;
  });
  const placed = [];
  const occupied = new Set();

  sorted.forEach((item) => {
    let col = Math.min(item.col, MAP_FIXED_COLS - item.widthCols);
    if (col < 0) col = 0;
    let row = Math.max(0, item.row);
    while (
      row < MAP_MAX_ROWS - 1 &&
      isCellOccupied(occupied, row, col, item.widthCols)
    ) {
      row += 1;
    }
    markCells(occupied, row, col, item.widthCols);
    placed.push({ ...item, row, col, widthCols: item.widthCols });
  });

  return placed;
}

export function computeBoardMetrics(placements, cellPx = MAP_CELL_PX) {
  return {
    placements,
    rows: MAP_GRID_ROWS,
    cols: MAP_GRID_COLS,
    cellPx,
    width: MAP_GRID_COLS * cellPx,
    height: MAP_GRID_ROWS * cellPx,
  };
}

export function snapPointerToGrid(
  clientX,
  clientY,
  grabOffsetX,
  grabOffsetY,
  scrollEl,
  widthCols,
  scrollTop = 0,
  cellPx = MAP_CELL_PX
) {
  const rect = scrollEl.getBoundingClientRect();
  const x = clientX - rect.left - grabOffsetX;
  const y = clientY - rect.top + scrollTop - grabOffsetY;
  return {
    row: clampMapRow(Math.floor(y / cellPx)),
    col: clampMapCol(Math.floor(x / cellPx), widthCols),
  };
}

export function applySavedPositions(placements, saved = { hubs: {}, words: {} }) {
  return placements.map((item) => {
    const savedPos =
      item.kind === "hub"
        ? saved.hubs?.[item.char]
        : saved.words?.[item.wordId];
    if (!savedPos) return item;
    const next = { ...item };
    if (typeof savedPos.row === "number") {
      next.row = clampMapRow(savedPos.row);
    }
    if (typeof savedPos.col === "number") {
      next.col = clampMapCol(savedPos.col, item.widthCols);
    }
    return next;
  });
}

export function buildMapPlacements({ learnedKanji, words, learned }) {
  const hubChars = getMapHubChars(learnedKanji, words, learned).sort((a, b) =>
    a.localeCompare(b, "ja")
  );
  const occupied = new Set();
  const placements = [];
  const placedWordIds = new Set();

  const placeItem = (item, preferredCol) => {
    const widthCols = item.widthCols ?? 1;
    const slot = findFreeSlot(occupied, widthCols, preferredCol);
    markCells(occupied, slot.row, slot.col, widthCols);
    placements.push({ ...item, row: slot.row, col: slot.col, widthCols });
    return slot;
  };

  hubChars.forEach((char, index) => {
    const hubCol = Math.min((index * 2) % MAP_FIXED_COLS, MAP_FIXED_COLS - 1);
    const hubSlot = placeItem({ kind: "hub", char, widthCols: 1 }, hubCol);

    getWordsForHub(char, words, learned).forEach((word) => {
      if (placedWordIds.has(word.id)) return;
      placedWordIds.add(word.id);
      const widthCols = getWordWidthCols(word);
      const side = getHubWordSide(word, char);
      let preferredCol = hubSlot.col;
      if (side === "left") {
        preferredCol = hubSlot.col - widthCols;
      } else if (side === "right") {
        preferredCol = hubSlot.col + 1;
      }
      placeItem({ kind: "word", wordId: word.id, widthCols }, preferredCol);
    });
  });

  return repackNoOverlap(placements);
}

export function buildMapBoard({ learnedKanji, words, learned, savedLayout }) {
  let placements = buildMapPlacements({ learnedKanji, words, learned });
  if (savedLayout) {
    placements = applySavedPositions(placements, savedLayout);
    placements = repackNoOverlap(placements);
  }
  return computeBoardMetrics(placements);
}

/** Move tile on grid. Caller should check `valid` before committing. */
export function movePlacement(placements, placementId, row, col) {
  const index = placements.findIndex((p) => getPlacementId(p) === placementId);
  if (index < 0) return { placements, valid: false };
  const item = placements[index];
  const safeRow = clampMapRow(row);
  const safeCol = clampMapCol(col, item.widthCols);
  const valid = canPlaceAt(
    placements,
    safeRow,
    safeCol,
    item.widthCols,
    placementId
  );
  const next = placements.map((p, i) =>
    i === index ? { ...p, row: safeRow, col: safeCol } : p
  );
  return { placements: next, valid };
}

export function tilePixelBounds(row, col, widthCols, cellPx = MAP_CELL_PX) {
  return {
    left: col * cellPx,
    top: row * cellPx,
    width: widthCols * cellPx,
    height: cellPx,
  };
}

export function getCenteredPanOffset(layout, viewportWidth) {
  const vw = Math.max(280, viewportWidth || 360);
  return {
    x: Math.round((vw - layout.width) / 2),
    y: 0,
  };
}

export function isPanOffsetReasonable(offset, layout, viewportWidth) {
  if (!offset || Math.abs(offset.x) > 4000 || Math.abs(offset.y) > 8000) {
    return false;
  }
  const centerX = Math.round((Math.max(280, viewportWidth) - layout.width) / 2);
  return Math.abs(offset.x - centerX) < 8;
}
