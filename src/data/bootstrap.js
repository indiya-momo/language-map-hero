import {
  INITIAL_KANJI_INFO,
  INITIAL_SITUATIONS,
  INITIAL_WORDS,
} from "./initialData";
import {
  normalizeKanji,
  normalizeSituationInput,
  normalizeWord,
  validateSituations,
} from "../utils/content";
import { applyGlobalDebutKanjiIds } from "../utils/situationSeries";

export function getBootstrapState() {
  const words = INITIAL_WORDS.map(normalizeWord);
  const situations = applyGlobalDebutKanjiIds(
    INITIAL_SITUATIONS.map(normalizeSituationInput)
  );
  validateSituations(situations, words);
  return {
    words,
    situations,
    kanjiInfo: INITIAL_KANJI_INFO,
  };
}

export async function loadSheetData() {
  const cacheBust = Date.now();
  const [wordsRes, situationsRes, kanjiRes] = await Promise.all([
    fetch(`/data/words.json?v=${cacheBust}`),
    fetch(`/data/situations.json?v=${cacheBust}`),
    fetch(`/data/kanji.json?v=${cacheBust}`),
  ]);

  if (!wordsRes.ok || !situationsRes.ok || !kanjiRes.ok) {
    throw new Error(
      `Sheet JSON load failed: words=${wordsRes.status}, situations=${situationsRes.status}, kanji=${kanjiRes.status}`
    );
  }

  const [wordsJson, situationsJson, kanjiJson] = await Promise.all([
    wordsRes.json(),
    situationsRes.json(),
    kanjiRes.json(),
  ]);

  const words = wordsJson.map(normalizeWord);
  const situations = applyGlobalDebutKanjiIds(
    situationsJson.map(normalizeSituationInput)
  );
  validateSituations(situations, words);

  return {
    words,
    situations,
    kanjiInfo: normalizeKanji(kanjiJson),
  };
}

export function computeWordProgress(learned, words) {
  if (!words.length) return 0;
  return Math.round((learned.size / words.length) * 100);
}
