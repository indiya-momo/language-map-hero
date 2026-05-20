import { getWordKanji, normalizeKanjiChar } from "./content";

export function getLearnedKanjiGalleryChars(learnedKanji) {
  return [...learnedKanji].map(normalizeKanjiChar).filter(Boolean);
}

/** Map hubs: gallery-learned kanji + every kanji in learned words. */
export function getMapHubChars(learnedKanji, words, learned) {
  const chars = new Set(getLearnedKanjiGalleryChars(learnedKanji));
  words.forEach((word) => {
    if (!learned.has(word.id)) return;
    if (word.readingType === "katakana") return;
    getWordKanji(word).forEach((char) => chars.add(normalizeKanjiChar(char)));
  });
  return [...chars];
}

export function getLearnedKanjiPreviewChars(learnedKanji, limit = 5) {
  const chars = getLearnedKanjiGalleryChars(learnedKanji);
  if (chars.length <= limit) return chars;
  return chars.slice(-limit);
}

export function getMapKanjiStats(words, learnedKanji) {
  const totalSet = new Set(
    words
      .filter((word) => getWordKanji(word).length > 0)
      .flatMap((word) => getWordKanji(word))
  );
  const learnedCount = [...learnedKanji].filter((char) =>
    totalSet.has(normalizeKanjiChar(char))
  ).length;
  const totalCount = totalSet.size;
  return {
    learnedCount,
    totalCount,
    progress:
      totalCount > 0 ? Math.round((learnedCount / totalCount) * 100) : 0,
  };
}

export function getWordMiniSegments(word) {
  const chars = getWordKanji(word);
  const parts = word.readingParts || [];
  const defaultType = word.readingType || "on";

  if (parts.length === chars.length) {
    return chars.map((char, index) => ({
      char,
      reading: parts[index].text,
      type: parts[index].type || defaultType,
    }));
  }

  if (chars.length === 1) {
    return [
      {
        char: chars[0],
        reading: parts[0]?.text || word.reading || "",
        type: parts[0]?.type || defaultType,
      },
    ];
  }

  if (parts.length === 1 && parts[0]?.text && chars.length === 2) {
    const reading = parts[0].text;
    const type = parts[0].type || defaultType;
    const mid = Math.ceil(reading.length / 2);
    return [
      { char: chars[0], reading: reading.slice(0, mid), type },
      { char: chars[1], reading: reading.slice(mid), type },
    ];
  }

  return chars.map((char, index) => ({
    char,
    reading: parts[index]?.text || "",
    type: parts[index]?.type || defaultType,
  }));
}

export function getHubSegmentType(word, hubChar) {
  const hub = normalizeKanjiChar(hubChar);
  const segment = getWordMiniSegments(word).find(
    (item) => normalizeKanjiChar(item.char) === hub
  );
  if (segment?.type) return segment.type;
  if (word.readingType === "on") return "on";
  if (word.readingType === "kun") return "kun";
  return word.readingType || "special";
}

export function getHubWordSide(word, hubChar) {
  const type = getHubSegmentType(word, hubChar);
  if (type === "on") return "right";
  if (type === "kun") return "left";
  return "below";
}

export function getWordsForHub(hubChar, words, learned) {
  const hub = normalizeKanjiChar(hubChar);
  return words.filter(
    (word) =>
      getWordKanji(word).length >= 1 &&
      word.readingType !== "katakana" &&
      learned.has(word.id) &&
      getWordKanji(word).some((char) => normalizeKanjiChar(char) === hub)
  );
}
