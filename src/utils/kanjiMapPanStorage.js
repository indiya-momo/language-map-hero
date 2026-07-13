const STORAGE_KEY = "language-kanji-map-pan-v4";

export function loadKanjiMapPan() {
  if (typeof window === "undefined") return { y: 0 };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { y: 0 };
    const parsed = JSON.parse(raw);
    const y = Number(parsed.y) || 0;
    if (Math.abs(y) > 8000) return { y: 0 };
    return { y };
  } catch {
    return { y: 0 };
  }
}

export function saveKanjiMapPan(offset) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      y: offset.y,
    })
  );
}

export function clearKanjiMapPan() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.localStorage.removeItem("language-kanji-map-pan-v3");
  window.localStorage.removeItem("language-kanji-map-pan-v2");
  window.localStorage.removeItem("language-kanji-map-pan-v1");
  window.localStorage.removeItem("language-dual-grid-v1");
  window.localStorage.removeItem("language-dual-grid-v2");
  window.localStorage.removeItem("language-map-play-v3");
}
