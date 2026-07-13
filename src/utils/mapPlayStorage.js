const STORAGE_KEY = "nemo_map_play_v1";

const DEFAULT_STATE = { score: 0, scoredHubKeys: [], scoreLog: [] };

export function loadMapPlayState() {
  if (typeof window === "undefined") return { ...DEFAULT_STATE };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      score: Number(parsed.score) || 0,
      scoredHubKeys: Array.isArray(parsed.scoredHubKeys) ? parsed.scoredHubKeys : [],
      scoreLog: Array.isArray(parsed.scoreLog) ? parsed.scoreLog : [],
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveMapPlayState(state) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      score: Number(state.score) || 0,
      scoredHubKeys: Array.isArray(state.scoredHubKeys) ? state.scoredHubKeys : [],
      scoreLog: Array.isArray(state.scoreLog) ? state.scoreLog : [],
    })
  );
}

export function clearMapPlayState() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
