import { episodeProgressKey } from "./situationSeries";
import { loadStoredSet, saveStoredSet } from "./progressStorage";

export const STORAGE_EPISODE_DONE = "language-map-episode-done";

export function loadEpisodeDone() {
  return loadStoredSet(STORAGE_EPISODE_DONE);
}

export function markEpisodeDone(seriesId, episode) {
  const key = episodeProgressKey(seriesId, episode);
  const done = loadEpisodeDone();
  if (done.has(key)) return done;
  const next = new Set([...done, key]);
  saveStoredSet(STORAGE_EPISODE_DONE, next);
  return next;
}

export function isEpisodeDone(seriesId, episode, doneSet) {
  return doneSet.has(episodeProgressKey(seriesId, episode));
}

export function isEpisodeUnlocked(seriesId, episode, doneSet) {
  const ep = Number(episode) || 1;
  if (ep <= 1) return true;
  return isEpisodeDone(seriesId, ep - 1, doneSet);
}
