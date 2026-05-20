import { getWordMiniSegments } from "./kanjiMap";
import { getReadingLabel, normalizeKanjiChar } from "./content";

export const MAP_PLAY_MIN_TOUCH = 3;
export const MAP_PLAY_BASE_SCORE = 100;
export const MAP_PLAY_COLOR_MULTIPLIER = 1.5;

function areKanjiCellsAdjacent(a, b) {
  return (
    (a.row === b.row && Math.abs(a.col - b.col) === 1) ||
    (a.col === b.col && Math.abs(a.row - b.row) === 1)
  );
}

/** Each grid cell that shows one kanji (hub tile or word segment). */
export function expandBoardKanjiCells(placements, wordById) {
  const cells = [];

  placements.forEach((item) => {
    if (item.kind === "hub") {
      cells.push({
        row: item.row,
        col: item.col,
        char: normalizeKanjiChar(item.char),
        colorType: null,
      });
      return;
    }
    if (item.kind !== "word") return;
    const word = wordById[item.wordId];
    if (!word) return;
    getWordMiniSegments(word).forEach((segment, index) => {
      cells.push({
        row: item.row,
        col: item.col + index,
        char: normalizeKanjiChar(segment.char),
        colorType: segment.type || word.readingType || "special",
      });
    });
  });

  return cells;
}

function findTouchClusters(cells, groupKey) {
  const byGroup = new Map();
  cells.forEach((cell) => {
    const group = cell[groupKey];
    if (group == null || group === "") return;
    const list = byGroup.get(group) || [];
    list.push(cell);
    byGroup.set(group, list);
  });

  const clusters = [];

  byGroup.forEach((list, group) => {
    const visited = new Array(list.length).fill(false);

    for (let i = 0; i < list.length; i += 1) {
      if (visited[i]) continue;

      const component = [];
      const stack = [i];
      visited[i] = true;

      while (stack.length) {
        const cur = stack.pop();
        const node = list[cur];
        component.push(node);

        for (let j = 0; j < list.length; j += 1) {
          if (visited[j]) continue;
          if (areKanjiCellsAdjacent(node, list[j])) {
            visited[j] = true;
            stack.push(j);
          }
        }
      }

      if (component.length < MAP_PLAY_MIN_TOUCH) continue;

      const positionKey = component
        .map((c) => `${c.row},${c.col}`)
        .sort()
        .join("|");

      clusters.push({
        group,
        size: component.length,
        chars: [...new Set(component.map((c) => c.char))],
        cells: component,
        key: `${groupKey}:${group}:${positionKey}`,
      });
    }
  });

  return clusters;
}

export function findKanjiTouchClusters(cells) {
  return findTouchClusters(cells, "char");
}

/** Same 訓/音 on 3+ cells — only applies inside a same-kanji cluster. */
export function getSharedReadingColorType(cells) {
  const colored = cells.filter((cell) => cell.colorType);
  if (colored.length < MAP_PLAY_MIN_TOUCH) return null;
  const type = colored[0].colorType;
  return colored.every((cell) => cell.colorType === type) ? type : null;
}

/** One silver outline per 3+ same-kanji cluster (bounding box, not per cell). */
export function getScoringClusterOutlines(placements, wordById) {
  const cells = expandBoardKanjiCells(placements, wordById);
  return findKanjiTouchClusters(cells).map((cluster) => {
    const rows = cluster.cells.map((c) => c.row);
    const cols = cluster.cells.map((c) => c.col);
    return {
      key: cluster.key,
      minRow: Math.min(...rows),
      maxRow: Math.max(...rows),
      minCol: Math.min(...cols),
      maxCol: Math.max(...cols),
    };
  });
}

export function computeKanjiClusterScore(size, withColorBonus = false) {
  if (size < MAP_PLAY_MIN_TOUCH) return 0;
  const base = MAP_PLAY_BASE_SCORE * size;
  return withColorBonus
    ? Math.round(base * MAP_PLAY_COLOR_MULTIPLIER)
    : base;
}

function clusterToScoreLine(cluster) {
  const sharedColor = getSharedReadingColorType(cluster.cells);
  const hasColorBonus = Boolean(sharedColor);
  return {
    size: cluster.size,
    multiplier: hasColorBonus ? MAP_PLAY_COLOR_MULTIPLIER : 1,
    label: hasColorBonus ? getReadingLabel(sharedColor) : null,
    colorType: sharedColor,
    points: computeKanjiClusterScore(cluster.size, hasColorBonus),
  };
}

/** One row per kanji — merges separate 3+ clusters (色 여러 덩어리 → 色 한 줄). */
export function buildLiveKanjiScoreByChar(placements, wordById) {
  const cells = expandBoardKanjiCells(placements, wordById);
  const byChar = new Map();

  findKanjiTouchClusters(cells).forEach((cluster) => {
    const char = cluster.group;
    const line = clusterToScoreLine(cluster);
    const entry = byChar.get(char);

    if (!entry) {
      byChar.set(char, {
        key: `kanji:${char}`,
        char,
        totalPoints: line.points,
        primary: line,
        clusterCount: 1,
      });
      return;
    }

    entry.totalPoints += line.points;
    entry.clusterCount += 1;
    if (
      line.size > entry.primary.size ||
      (line.size === entry.primary.size && line.points > entry.primary.points)
    ) {
      entry.primary = line;
    }
  });

  return [...byChar.values()]
    .map((entry) => ({
      key: entry.key,
      char: entry.char,
      size: entry.primary.size,
      multiplier: entry.primary.multiplier,
      label: entry.primary.label,
      colorType: entry.primary.colorType,
      points: entry.totalPoints,
      clusterCount: entry.clusterCount,
    }))
    .sort((a, b) => b.points - a.points || a.char.localeCompare(b.char, "ja"));
}

export function formatKanjiScoreFormula(line) {
  const times = "\u00D7";
  let formula = `${line.char} ${times}${line.size}`;
  if (line.multiplier > 1 && line.label) {
    formula += ` ${times}${line.multiplier}(${line.label})`;
  }
  return `${formula} = ${Math.round(line.points).toLocaleString()}`;
}

/** "× 4 × 1.5(訓) = 1,560" — without the leading kanji. */
export function formatKanjiScoreFormulaTail(line) {
  const times = "\u00D7";
  let tail = `${times}${line.size}`;
  if (line.multiplier > 1 && line.label) {
    tail += ` ${times}${line.multiplier}(${line.label})`;
  }
  return `${tail} = ${Math.round(line.points).toLocaleString()}`;
}

/** Sum of points for every 3+ cluster on the board (matches score panel). */
export function computeLiveBoardScore(placements, wordById) {
  const cells = expandBoardKanjiCells(placements, wordById);
  return findKanjiTouchClusters(cells).reduce(
    (sum, cluster) => sum + clusterToScoreLine(cluster).points,
    0
  );
}

export function evaluateBoardScore(
  placements,
  words,
  state = { score: 0, scoredHubKeys: [], scoreLog: [] }
) {
  const wordById = Object.fromEntries(words.map((w) => [w.id, w]));
  const kanjiClusters = findKanjiTouchClusters(expandBoardKanjiCells(placements, wordById));
  const prevKeys = new Set(state.scoredHubKeys || []);

  const scoreLog = [];
  const scoredHubKeys = [];
  const newlyScored = [];
  let score = 0;

  kanjiClusters.forEach((cluster) => {
    const sharedColor = getSharedReadingColorType(cluster.cells);
    const hasColorBonus = Boolean(sharedColor);
    const entry = {
      key: cluster.key,
      kind: "kanji",
      char: cluster.group,
      chars: cluster.chars,
      size: cluster.size,
      points: computeKanjiClusterScore(cluster.size, hasColorBonus),
      multiplier: hasColorBonus ? MAP_PLAY_COLOR_MULTIPLIER : 1,
      label: hasColorBonus ? getReadingLabel(sharedColor) : null,
      colorType: sharedColor,
    };
    score += entry.points;
    scoredHubKeys.push(entry.key);
    if (!prevKeys.has(entry.key)) newlyScored.push(entry.key);
    scoreLog.unshift(entry);
  });

  const gained = score - (Number(state.score) || 0);

  return {
    score,
    scoredHubKeys,
    scoreLog,
    gained,
    newlyScored,
  };
}
