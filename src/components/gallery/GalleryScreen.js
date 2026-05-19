import React from "react";
import { C } from "../../theme/colors";
import { getKanjiInfo } from "../../utils/content";
import { getLearnedKanjiGalleryChars } from "../../utils/kanjiMap";

export default function GalleryScreen({ learned, learnedKanji, words, kanjiInfo }) {
  const collectedWords = words.filter((word) => learned.has(word.id));
  const collectedKanji = getLearnedKanjiGalleryChars(learnedKanji).sort((a, b) =>
    a.localeCompare(b, "ja")
  );

  return (
    <div style={{ height: "100%", overflow: "auto", padding: 18 }}>
      <div style={{ maxWidth: 520, margin: "0 auto", display: "grid", gap: 16 }}>
        <div
          style={{
            background: "linear-gradient(135deg, #fffaf0, #f1ead6)",
            border: `1px solid ${C.border}`,
            borderRadius: 24,
            padding: 18,
            boxShadow: "0 16px 34px rgba(40,32,18,0.10)",
          }}
        >
          <div style={{ color: C.gold, fontSize: 20, fontWeight: 900 }}>
            나의 갤러리
          </div>
          <div style={{ color: C.textMuted, fontSize: 12, marginTop: 4 }}>
            발견한 한자와 단어가 여기에 모여요.
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 10,
              marginTop: 16,
            }}
          >
            {[
              ["한자", collectedKanji.length],
              ["단어", collectedWords.length],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,.72)",
                  border: `1px solid ${C.border}`,
                  borderRadius: 16,
                  padding: 12,
                  textAlign: "center",
                }}
              >
                <div style={{ color: C.gold, fontSize: 22, fontWeight: 900 }}>
                  {value}
                </div>
                <div style={{ color: C.textMuted, fontSize: 11 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ color: C.gold, fontWeight: 900, marginBottom: 10 }}>
            수집한 한자
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {collectedKanji.length > 0 ? (
              collectedKanji.map((char) => {
                const info = getKanjiInfo(kanjiInfo, char);
                return (
                  <div
                    key={char}
                    style={{
                      width: 78,
                      minHeight: 92,
                      borderRadius: 18,
                      background: "#f0e6c8",
                      border: "2px solid #f0e6c8",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 10px 22px rgba(40,32,18,0.08)",
                    }}
                  >
                    <div
                      style={{
                        color: C.gold,
                        fontFamily: "'Noto Serif JP', serif",
                        fontSize: 38,
                        fontWeight: 900,
                        lineHeight: 1,
                      }}
                    >
                      {char}
                    </div>
                    <div style={{ color: C.textMuted, fontSize: 10, marginTop: 6 }}>
                      {info.meaning || ""}
                    </div>
                  </div>
                );
              })
            ) : (
              <div style={{ color: C.textMuted, fontSize: 13 }}>
                아직 수집한 한자가 없어요.
              </div>
            )}
          </div>
        </div>

        <div>
          <div style={{ color: C.gold, fontWeight: 900, marginBottom: 10 }}>
            수집한 단어
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {collectedWords.length > 0 ? (
              collectedWords.map((word) => (
                <div
                  key={word.id}
                  style={{
                    background: C.panel,
                    border: `2px solid ${C.border}`,
                    borderRadius: 16,
                    padding: "12px 14px",
                    boxShadow: "0 10px 22px rgba(40,32,18,0.08)",
                  }}
                >
                  <div style={{ color: C.textMuted, fontSize: 12 }}>{word.reading}</div>
                  <div
                    style={{
                      color: C.gold,
                      fontFamily: "'Noto Serif JP', serif",
                      fontSize: 28,
                      fontWeight: 900,
                      lineHeight: 1.1,
                    }}
                  >
                    {word.word}
                  </div>
                  <div style={{ color: C.text, fontSize: 13, marginTop: 4 }}>
                    {word.meaning}
                  </div>
                </div>
              ))
            ) : (
              <div style={{ color: C.textMuted, fontSize: 13 }}>
                단어카드를 보면 갤러리에 추가돼요.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
