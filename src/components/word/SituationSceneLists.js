import React from "react";
import { C } from "../../theme/colors";
import { normalizeKanjiChar } from "../../utils/content";
import { MahjongKanjiTile } from "../mahjong/MahjongTiles";

export default function SituationSceneLists({
  situation,
  words,
  learned,
  learnedKanji,
  onWordClick,
  onKanjiClick,
}) {
  const sceneWords = (situation.wordIds || [])
    .map((id) => words.find((w) => w.id === id))
    .filter(Boolean)
    .slice(0, 12);
  const sceneKanji = (situation.kanjiIds || []).filter(Boolean).slice(0, 8);
  const kanjiGridCols = sceneKanji.length
    ? Math.min(sceneKanji.length, 4)
    : 1;

  return (
    <div
      className="situation-content"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: sceneKanji.length > 0 && sceneKanji.length <= 4 ? 16 : 26,
        marginTop: 16,
      }}
    >
      {sceneKanji.length > 0 && (
        <div>
          <div
            style={{
              marginBottom: 10,
              color: C.gold,
              fontSize: 16,
              fontWeight: 800,
            }}
          >
            한자
          </div>
          <div
            className="situation-kanji-grid"
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${kanjiGridCols}, minmax(0, 1fr))`,
              gap: 8,
              width: "100%",
            }}
          >
            {sceneKanji.map((k) => {
              const char = normalizeKanjiChar(k);
              const isLearned = learnedKanji.has(char);
              return (
                <div key={char} className="situation-kanji-cell">
                  <MahjongKanjiTile
                    char={char}
                    plain={!isLearned}
                    blackInk={isLearned}
                    fluid
                    onClick={() => onKanjiClick(k)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {sceneWords.length > 0 && (
        <div>
          <div
            style={{
              marginBottom: 10,
              color: C.gold,
              fontSize: 16,
              fontWeight: 800,
            }}
          >
            단어
          </div>
          <div
            className="situation-card-grid situation-word-grid"
            style={{ display: "grid", gap: 18 }}
          >
            {sceneWords.map((w) => {
              const isLearned = learned.has(w.id);
              const isKatakanaWord = w.readingType === "katakana";
              const wordLength = [...w.word].length;
              const titleFontSize =
                wordLength >= 5 ? 24 : wordLength >= 4 ? 28 : undefined;
              return (
                <div
                  key={w.id}
                  className="situation-word-card"
                  onClick={() => onWordClick(w.id)}
                  style={{
                    borderRadius: 16,
                    background: isLearned ? C.brownDark : C.panel,
                    border: "none",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 6,
                    cursor: "pointer",
                    boxShadow: "0 10px 22px rgba(40,32,18,0.10)",
                  }}
                >
                  <div
                    style={{
                      textAlign: "left",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      minHeight: "100%",
                    }}
                  >
                    {!isKatakanaWord && (
                      <div
                        style={{
                          fontSize: 13,
                          color: C.textMuted,
                          minHeight: 18,
                          fontFamily:
                            "'Noto Sans JP','Noto Sans KR',sans-serif",
                        }}
                      >
                        {w.reading}
                      </div>
                    )}
                    <span
                      className="situation-word-title"
                      style={{
                        fontSize: titleFontSize,
                        color: C.gold,
                        fontFamily: "'Noto Serif JP', serif",
                        fontWeight: 800,
                        lineHeight: 1.08,
                        marginTop: isKatakanaWord ? 0 : 2,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {w.word}
                    </span>
                    <div
                      style={{
                        fontSize: 14,
                        color: C.text,
                        lineHeight: 1.35,
                        marginTop: 6,
                        overflowWrap: "break-word",
                      }}
                    >
                      {w.meaning}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
