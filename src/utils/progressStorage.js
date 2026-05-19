
export const STORAGE_LEARNED = "language-map-learned";
export const STORAGE_LEARNED_KANJI = "language-map-learned-kanji";

export function loadStoredSet(key) {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export function saveStoredSet(key, values) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify([...values]));
}
