export const AUTO_REACTIONS = {
  ok: [
    { ja: "いいね！", ko: "괜찮네!" },
    { ja: "それ、いいね。", ko: "그거 좋네." },
    { ja: "うん、いいよ。", ko: "응, 괜찮아." },
  ],
  hmm: [
    { ja: "うーん…", ko: "흐음…" },
    { ja: "まあまあかな。", ko: "그럭저럭이네." },
    { ja: "ふむ。", ko: "음…" },
  ],
  new: [
    { ja: "初めて！", ko: "처음인데!" },
    { ja: "新しいの、いいね。", ko: "새로운 거, 좋네." },
    { ja: "それ、知らなかった。", ko: "그건 몰랐어." },
  ],
};

/**
 * Reaction line + pose bucket after the player picks a word.
 * New word → `new` (surprise). Already learned → `ok` or `hmm`.
 */
function getReactionPool(situation, bucket) {
  const fromSheet = situation?.autoReactions?.[bucket];
  if (Array.isArray(fromSheet) && fromSheet.length) {
    return fromSheet;
  }
  return AUTO_REACTIONS[bucket] || [];
}

export function pickAutoReaction({ wasLearned = false, situation = null } = {}) {
  const bucket = wasLearned
    ? Math.random() < 0.55
      ? "ok"
      : "hmm"
    : "new";
  const lines = getReactionPool(situation, bucket);
  const line = lines[Math.floor(Math.random() * lines.length)] || {
    ja: "",
    ko: "",
  };
  return { ...line, bucket };
}

/** Scene selectables in sheet order (id → word row). */
export function resolveSituationSceneWords(situation, words) {
  return (situation?.wordIds || [])
    .map((id) => words.find((w) => w.id === id))
    .filter((w) => w && String(w.word || "").trim());
}

/** First selectable (selectable_1) — used in 「」 prompt only, not in choice list. */
export function getAutoEpisodePromptWord(sceneWords) {
  return sceneWords[0] || null;
}

/** All selectables except the first (e.g. bread list without w_bread). */
export function getAutoEpisodeChoiceWords(sceneWords) {
  return sceneWords.slice(1);
}

export function getAutoEpisodePromptLabels(situation, sceneWords, words = []) {
  const fixed = String(situation?.autoPromptLabel || "").trim();
  if (fixed) {
    return { label: fixed, labelKo: fixed };
  }
  let first = getAutoEpisodePromptWord(sceneWords);
  if (!first && situation?.wordIds?.[0]) {
    first = words.find((w) => w.id === situation.wordIds[0]);
  }
  if (!first) {
    return { label: "뭔가", labelKo: "뭔가" };
  }
  return {
    label: String(first.word || "").trim() || "뭔가",
    labelKo: String(first.meaning || first.word || "").trim() || "뭔가",
  };
}

export function fillAutoPrompt(template, labels) {
  const label =
    typeof labels === "string"
      ? labels
      : labels?.label ?? labels?.labelJa ?? "뭔가";
  const labelKo =
    typeof labels === "string" ? labels : labels?.labelKo ?? labels?.meaning ?? label;
  return String(template || "")
    .replace(/\{label\}/g, label)
    .replace(/\{label_ko\}/g, labelKo);
}
