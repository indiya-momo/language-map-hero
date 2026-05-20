
export const STORAGE_LEARNED = "language-map-learned";
export const STORAGE_LEARNED_KANJI = "language-map-learned-kanji";
export const STORAGE_ACTIVE_DAYS = "language-map-active-days";

function todayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function loadActiveDays() {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_ACTIVE_DAYS);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export function recordActiveDay() {
  if (typeof window === "undefined") return;
  const days = loadActiveDays();
  const key = todayKey();
  if (days.has(key)) return;
  days.add(key);
  window.localStorage.setItem(STORAGE_ACTIVE_DAYS, JSON.stringify([...days]));
}

export function getActiveDayCount() {
  return loadActiveDays().size;
}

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
