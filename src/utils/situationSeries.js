import { normalizeKanjiChar } from "./content";

const SERIES_PREFIX = [
  {
    prefix: "conbini_",
    seriesId: "conbini",
    seriesTitleKo: "편의점",
    seriesBackground: "/images/situations/conbini.png",
    defaultCharacterKey: "momo",
  },
  {
    prefix: "station_",
    seriesId: "station",
    seriesTitleKo: "역·지하철",
    seriesBackground: "/images/situations/station_wayfinding.png",
    defaultCharacterKey: "podo",
  },
  {
    prefix: "michi_",
    seriesId: "street",
    seriesTitleKo: "길거리",
    seriesBackground: "/images/situations/michi_step.png",
    defaultCharacterKey: "dubu",
  },
  {
    prefix: "map_city_",
    seriesId: "map",
    seriesTitleKo: "지도",
    seriesBackground: "",
    defaultCharacterKey: "podo",
  },
];

const CHARACTER_ID_TO_KEY = {
  cat_momo: "momo",
  cat_food: "momo",
  dog_podo: "podo",
  capy_dubu: "dubu",
  rabbit_rue: "rue",
};

export function episodeProgressKey(seriesId, episode) {
  return `${seriesId}:${Number(episode) || 1}`;
}

/** Character standing in the scene illustration (series default). */
export function getSeriesSceneCharacterKey(seriesId, fallbackKey = "momo") {
  if (seriesId === "conbini") return "momo";
  return fallbackKey;
}

export function resolveCharacterKey(characterId) {
  const id = String(characterId || "").trim();
  if (!id) return "momo";
  if (CHARACTER_ID_TO_KEY[id]) return CHARACTER_ID_TO_KEY[id];
  const suffix = id.split("_").pop();
  if (suffix && CHARACTER_ID_TO_KEY[`x_${suffix}`] === undefined) {
    const byName = Object.entries(CHARACTER_ID_TO_KEY).find(([, key]) =>
      id.includes(key)
    );
    if (byName) return byName[1];
  }
  return "momo";
}

/** Fallback when situations sheet has no series_id / episode / presentation columns. */
export const SITUATION_OVERRIDES = {
  conbini_drinks: { episode: 1, presentation: "intro" },
  conbini_onigiri: {
    episode: 2,
    presentation: "auto",
    autoCharacterKey: "momo",
    autoPromptPose: "think",
  },
  conbini_bread: { episode: 3, presentation: "auto", autoCharacterKey: "momo" },
  conbini_sandwich: { episode: 4, presentation: "auto", autoCharacterKey: "rue" },
  conbini_cashier: { episode: 5, presentation: "event" },
};

function inferFromId(situationId) {
  const id = String(situationId || "");
  for (const rule of SERIES_PREFIX) {
    if (id.startsWith(rule.prefix)) {
      return rule;
    }
  }
  return {
    prefix: "",
    seriesId: id || "misc",
    seriesTitleKo: "기타",
    seriesBackground: "",
    defaultCharacterKey: "momo",
  };
}

export function getSituationSeriesMeta(situation) {
  const inferred = inferFromId(situation.id);
  const override = SITUATION_OVERRIDES[situation.id] || {};
  const episode =
    Number(situation.episode) || override.episode || 1;
  let presentation = String(situation.presentation || "")
    .trim()
    .toLowerCase();
  if (!presentation) {
    // 지도 시리즈는 지명 학습용 상황 화면 (골라보기 auto 아님)
    if (inferred.seriesId === "map") {
      presentation = "intro";
    } else {
      presentation =
        override.presentation || (episode <= 1 ? "intro" : "auto");
    }
  }

  const autoCharacterKey = situation.autoCharacterKey
    ? situation.autoCharacterKey
    : situation.autoCharacterId
      ? resolveCharacterKey(situation.autoCharacterId)
      : override.autoCharacterKey || inferred.defaultCharacterKey;

  return {
    seriesId: situation.seriesId || inferred.seriesId,
    seriesTitleKo: situation.seriesTitleKo || inferred.seriesTitleKo,
    episode,
    presentation,
    seriesBackground:
      situation.seriesBackground || inferred.seriesBackground || "",
    autoCharacterKey,
    autoPromptJa: situation.autoPromptJa || "「{label}」が食べたいな…",
    autoPromptKo: situation.autoPromptKo || "「{label_ko}」 먹고 싶은데…",
  };
}

export function getSituationBackground(situation) {
  const meta = getSituationSeriesMeta(situation);
  if (meta.presentation === "auto" || meta.presentation === "event") {
    return situation.image || meta.seriesBackground || "";
  }
  return situation.image || meta.seriesBackground || "";
}

function seriesCurriculumIndex(seriesId) {
  const index = SERIES_PREFIX.findIndex((rule) => rule.seriesId === seriesId);
  return index === -1 ? SERIES_PREFIX.length : index;
}

/** Stable curriculum walk: SERIES_PREFIX order → episode → situation id. */
export function sortSituationsByCurriculum(situations = []) {
  return [...situations].sort((a, b) => {
    const metaA = getSituationSeriesMeta(a);
    const metaB = getSituationSeriesMeta(b);
    return (
      seriesCurriculumIndex(metaA.seriesId) -
        seriesCurriculumIndex(metaB.seriesId) ||
      metaA.episode - metaB.episode ||
      String(a.id || "").localeCompare(String(b.id || ""))
    );
  });
}

/**
 * Keep only kanji whose first curriculum appearance is this situation.
 * Source matches the 한자 row: situation.kanjiIds (kanji_1~8).
 */
export function applyGlobalDebutKanjiIds(situations = []) {
  const seen = new Set();
  const debutById = new Map();

  for (const situation of sortSituationsByCurriculum(situations)) {
    const debut = [];
    for (const value of situation.kanjiIds || []) {
      const char = normalizeKanjiChar(value);
      if (!char || seen.has(char)) continue;
      seen.add(char);
      debut.push(char);
    }
    debutById.set(situation.id, debut);
  }

  return situations.map((situation) => ({
    ...situation,
    kanjiIds: debutById.get(situation.id) || [],
  }));
}

export function buildSeriesCatalog(situations) {
  const bySeries = new Map();

  situations.forEach((sit) => {
    const meta = getSituationSeriesMeta(sit);
    if (!bySeries.has(meta.seriesId)) {
      bySeries.set(meta.seriesId, {
        seriesId: meta.seriesId,
        titleKo: meta.seriesTitleKo,
        seriesBackground: meta.seriesBackground,
        episodes: [],
      });
    }
    bySeries.get(meta.seriesId).episodes.push({
      situation: sit,
      meta,
    });
  });

  return [...bySeries.values()]
    .map((series) => {
      series.episodes.sort(
        (a, b) => a.meta.episode - b.meta.episode || a.situation.id.localeCompare(b.situation.id)
      );
      const thumb =
        series.episodes.find((e) => e.situation.thumbnail)?.situation.thumbnail ||
        series.episodes.find((e) => e.situation.image)?.situation.image ||
        series.seriesBackground;
      return { ...series, thumbnail: thumb };
    })
    .sort((a, b) => a.titleKo.localeCompare(b.titleKo, "ko"));
}
