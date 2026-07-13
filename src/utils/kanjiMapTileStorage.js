const STORAGE_KEY = "language-kanji-map-tiles-v2";

export function loadTileLayout() {
  if (typeof window === "undefined") return { hubs: {}, words: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { hubs: {}, words: {} };
    const parsed = JSON.parse(raw);
    return {
      hubs: parsed.hubs && typeof parsed.hubs === "object" ? parsed.hubs : {},
      words: parsed.words && typeof parsed.words === "object" ? parsed.words : {},
    };
  } catch {
    return { hubs: {}, words: {} };
  }
}

export function saveTileLayout(placements) {
  if (typeof window === "undefined") return;
  const hubs = {};
  const words = {};
  placements.forEach((item) => {
    if (item.kind === "hub") {
      hubs[item.char] = { row: item.row, col: item.col };
    } else if (item.kind === "word") {
      words[item.wordId] = { row: item.row, col: item.col };
    }
  });
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ hubs, words }));
}

export function clearTileLayout() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
