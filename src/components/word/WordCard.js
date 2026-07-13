import React from "react";
import { C } from "../../theme/colors";
import {
  kataToHira,
  getReadingColor,
  getWordReadingDisplayParts,
  speakJapanese,
  normalizeKanjiChar,
  hasKanjiSheetEntry,
  getKanjiInfo,
  getWordKanji,
} from "../../utils/content";
import { getHubSegmentType } from "../../utils/kanjiMap";

export default function WordCard({
  word,
  kanjiInfo,
  onKanjiSelect,
}) {
  const sectionBoxStyle = {
    paddingTop: 10,
    marginTop: 10,
  };
  const yomiBadge = (label, color) => (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 18,
        height: 18,
        borderRadius: "50%",
        background: `${color}cc`,
        color: "#fff",
        fontSize: 10,
        fontWeight: 800,
        marginRight: 4,
        verticalAlign: "middle",
      }}
    >
      {label}
    </span>
  );
  const onYomi = (k) => kataToHira(getKanjiInfo(kanjiInfo, k).onyomi || "");
  const kanjiChars = getWordKanji(word);
  const isOnReading = word.readingType === "on";
  const isKunReading = word.readingType === "kun";
  const isMixedReading = word.readingType === "mixed";
  const isSpecialReading = word.readingType === "special";
  const readingDisplayParts = getWordReadingDisplayParts(word);
  const readingLine = (
    <span>
      {readingDisplayParts.map((part, index) => (
        <span
          key={`${part.text}-${index}`}
          style={{ color: getReadingColor(part.type) }}
        >
          {part.text}
        </span>
      ))}
    </span>
  );
  const metaChips = [
    {
      key: "stars",
      items: word.stars ? ["★".repeat(word.stars)] : [],
    },
    {
      key: "level",
      items: [word.jlpt ? `JLPT ${word.jlpt}` : null].filter(Boolean),
    },
    {
      key: "grade",
      items: [word.grade || null].filter(Boolean),
    },
    {
      key: "tags",
      items: (word.tags || []).map((tag) => `#${tag}`),
    },
  ].filter((row) => row.items.length > 0);
  const wordSpeakerButton = (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        speakJapanese(word.reading);
      }}
      disabled={!word.reading}
      aria-label={`${word.word} 발음 듣기`}
      title={`${word.reading} 듣기`}
      style={{
        width: 26,
        height: 26,
        border: "none",
        borderRadius: 8,
        background: `${C.textMuted}22`,
        color: C.textMuted,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        fontWeight: 900,
        cursor: word.reading ? "pointer" : "default",
        alignSelf: "flex-start",
        marginTop: 4,
      }}
    >
      🔊
    </button>
  );

  return (
    <div style={{ maxWidth: 440, margin: "0 auto" }}>
      <div
        style={{
          background: C.panel,
          borderRadius: 18,
          padding: "18px 16px",
        }}
      >
        <div style={{ marginBottom: 12 }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 6,
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  background: "transparent",
                  fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                  lineHeight: 1.25,
                }}
              >
                {readingLine}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontSize: 56,
                    color: C.text,
                    fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                    fontWeight: 800,
                    lineHeight: 1,
                  }}
                >
                  {word.word}
                </span>
                {wordSpeakerButton}
                <span
                  style={{
                    fontSize: 18,
                    color: C.text,
                    lineHeight: 1.25,
                  }}
                >
                  {word.meaning}
                </span>
              </div>
            </div>
            {metaChips.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 2,
                  maxWidth: 160,
                }}
              >
                {metaChips.map((row) => (
                  <div
                    key={row.key}
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: 5,
                    }}
                  >
                    {row.items.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        style={{
                          border: "none",
                          borderRadius: 999,
                          background: "transparent",
                          color: chip.startsWith("★") ? `${C.gold}aa` : C.textMuted,
                          fontSize: chip.startsWith("★") ? 13 : 11,
                          fontWeight: 800,
                          padding: "1px 4px",
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                        }}
                        title="추후 이 카테고리로 모아보기"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {kanjiChars.length > 0 && (
          <div style={sectionBoxStyle}>
            {isSpecialReading && (
              <div
                style={{
                  background: `${C.goldLight}20`,
                  border: `1px solid ${C.goldLight}44`,
                  borderRadius: 10,
                  padding: "9px 12px",
                  marginBottom: 10,
                  color: C.textDim,
                  fontSize: 13,
                  lineHeight: 1.45,
                }}
              >
                <span
                  style={{
                    color: C.gold,
                    fontWeight: 800,
                    marginRight: 8,
                  }}
                >
                  특수 읽기
                </span>
                <span
                  style={{
                    color: C.text,
                    fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                    fontWeight: 800,
                  }}
                >
                  {word.reading}
                </span>
                <span> 는 음/훈으로 나누지 않고 단어 전체로 읽어요.</span>
              </div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {kanjiChars.map((k) => {
                const info = getKanjiInfo(kanjiInfo, k);
                const hasSheetEntry = hasKanjiSheetEntry(kanjiInfo, k);
                const segmentType = getHubSegmentType(word, k);
                const highlightKun =
                  isKunReading || (isMixedReading && segmentType === "kun");
                const highlightOn =
                  isOnReading || (isMixedReading && segmentType === "on");
                return (
                  <button
                    key={k}
                    onClick={() => onKanjiSelect?.(k)}
                    style={{
                      textAlign: "left",
                      background: C.panel,
                      border: `1px solid ${C.border}`,
                      borderRadius: 10,
                      padding: "10px 10px",
                      cursor: onKanjiSelect ? "pointer" : "default",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 34,
                          color: C.gold,
                          fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                          lineHeight: 1,
                          fontWeight: 800,
                        }}
                      >
                        {k}
                      </span>
                      <span style={{ fontSize: 12, color: C.textMuted }}>
                        {info.meaning && `(${info.meaning})`}
                      </span>
                    </div>
                    {hasSheetEntry ? (
                      <>
                        <div
                          style={{
                            marginTop: 8,
                            fontSize: 12,
                            color: C.kunColor,
                            background: highlightKun ? `${C.kunColor}18` : "transparent",
                            borderRadius: 8,
                            padding: highlightKun ? "4px 6px" : 0,
                            marginLeft: highlightKun ? -6 : 0,
                          }}
                        >
                          {yomiBadge("훈", C.kunColor)}
                          {info.kunyomi || "-"}
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            color: C.onColor,
                            background: highlightOn ? `${C.onColor}18` : "transparent",
                            borderRadius: 8,
                            padding: highlightOn ? "4px 6px" : 0,
                            marginLeft: highlightOn ? -6 : 0,
                          }}
                        >
                          {yomiBadge("음", C.onColor)}
                          {onYomi(k) || "-"}
                        </div>
                      </>
                    ) : (
                      <div
                        style={{
                          marginTop: 8,
                          fontSize: 12,
                          color: C.textMuted,
                          lineHeight: 1.45,
                        }}
                      >
                        단어에서 배운 한자
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div
          style={{
            ...sectionBoxStyle,
            marginBottom: 10,
          }}
        >
          <div
            style={{
              background: C.cardInset,
              borderRadius: 10,
              padding: "10px 12px",
              fontSize: 13,
              color: C.textDim,
              lineHeight: 1.7,
            }}
          >
            <div>
              {word.learningPoint || word.desc || `${word.word}는 ${word.meaning}을 뜻하는 단어.`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

