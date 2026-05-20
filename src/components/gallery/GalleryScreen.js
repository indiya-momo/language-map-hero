import React from "react";
import { C } from "../../theme/colors";
import { getLearnedKanjiGalleryChars } from "../../utils/kanjiMap";
import { getActiveDayCount } from "../../utils/progressStorage";
import CharacterBanner from "../characters/CharacterBanner";

function StatCell({ label, value }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,.78)",
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        padding: "12px 8px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          color: C.gold,
          fontSize: 22,
          fontWeight: 900,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </div>
      <div style={{ color: C.textMuted, fontSize: 11, marginTop: 4, fontWeight: 700 }}>
        {label}
      </div>
    </div>
  );
}

function SectionBlock({ title, emptyText }) {
  return (
    <div>
      <div
        style={{
          color: C.gold,
          fontWeight: 900,
          fontSize: 16,
          marginBottom: 10,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 10,
        }}
      >
        {[0, 1, 2].map((slot) => (
          <div
            key={slot}
            style={{
              aspectRatio: "1 / 1",
              borderRadius: 16,
              background: "rgba(255,255,255,.55)",
              border: `2px dashed ${C.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: C.textMuted,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            ?
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: 10,
          color: C.textMuted,
          fontSize: 12,
          lineHeight: 1.45,
        }}
      >
        {emptyText}
      </div>
    </div>
  );
}

export default function GalleryScreen({ learned, learnedKanji, words }) {
  const wordCount = words.filter((word) => learned.has(word.id)).length;
  const kanjiCount = getLearnedKanjiGalleryChars(learnedKanji).length;
  const dayCount = getActiveDayCount();

  return (
    <div className="gallery-screen" style={{ height: "100%", overflow: "auto", padding: 18 }}>
      <div style={{ maxWidth: 520, margin: "0 auto", display: "grid", gap: 18 }}>
        <div
          style={{
            borderRadius: 24,
            overflow: "hidden",
            background: "linear-gradient(135deg, #fffaf0, #f1ead6)",
            border: `1px solid ${C.border}`,
            boxShadow: "0 16px 34px rgba(40,32,18,0.10)",
          }}
        >
          <CharacterBanner
            characterKey="rue"
            className="gallery-screen__thumb"
            style={{
              borderBottom: `1px solid ${C.border}`,
            }}
          />

          <div style={{ padding: "18px 18px 16px" }}>
            <div
              style={{
                color: C.gold,
                fontSize: 20,
                fontWeight: 900,
                marginBottom: 12,
              }}
            >
              이만큼 했어요!
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: 8,
              }}
            >
              <StatCell label="일" value={dayCount} />
              <StatCell label="단어" value={wordCount} />
              <StatCell label="한자" value={kanjiCount} />
            </div>
          </div>
        </div>

        <SectionBlock
          title="사진"
          emptyText="공부하면 루가 찍어둔 사진이 여기에 모여요."
        />

        <SectionBlock
          title="뱃지"
          emptyText="목표를 달성하면 뱃지를 받을 수 있어요."
        />
      </div>
    </div>
  );
}
