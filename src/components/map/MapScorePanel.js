import React, { useMemo } from "react";
import { C } from "../../theme/colors";
import { getReadingColor } from "../../utils/content";
import {
  buildLiveKanjiScoreByChar,
  MAP_PLAY_COLOR_MULTIPLIER,
} from "../../utils/kanjiMapPlay";

const TIMES = "\u00D7";

const COPY = {
  aria: "\uC810\uC218\uD310",
  reset: "\uCC98\uC74C\uBD80\uD130",
  back: "\u2190 \uAD6C\uC5ED \uB9F5",
  kanjiHeader: "\uD55C\uC790\uBCC4 \uC810\uC218",
  kanjiEmpty: "\uAC19\uC740 \uD55C\uC790 3\uCE78+ \uBD99\uC774\uBA74 \uD45C\uC2DC",
};

const btnStyle = {
  border: `1px solid ${C.border}`,
  borderRadius: 999,
  background: "rgba(255,255,255,.88)",
  color: C.text,
  padding: "6px 11px",
  fontSize: 11,
  fontWeight: 800,
  cursor: "pointer",
  whiteSpace: "nowrap",
  flexShrink: 0,
};

function ReadingMultiplierBadge({ label, colorType }) {
  const accent =
    colorType === "on"
      ? C.onColor
      : colorType === "kun"
        ? C.kunColor
        : getReadingColor(colorType);

  return (
    <span
      className="map-score-reading-badge"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 34,
        height: 18,
        padding: "0 5px",
        borderRadius: 5,
        fontSize: 10,
        fontWeight: 900,
        letterSpacing: "-0.02em",
        color: "#fff",
        background: `linear-gradient(180deg, ${accent} 0%, ${accent}dd 100%)`,
        border: `1px solid ${accent}`,
        boxShadow: `0 0 8px ${accent}88, inset 0 1px 0 rgba(255,255,255,0.35)`,
        flexShrink: 0,
      }}
    >
      {TIMES}
      {MAP_PLAY_COLOR_MULTIPLIER}({label})
    </span>
  );
}

export default function MapScorePanel({
  score = 0,
  placements = [],
  words = [],
  onBack,
  onReset,
}) {
  const wordById = useMemo(
    () => Object.fromEntries(words.map((w) => [w.id, w])),
    [words]
  );
  const scoreLines = useMemo(
    () => buildLiveKanjiScoreByChar(placements, wordById),
    [placements, wordById]
  );
  const liveTotal = useMemo(
    () => scoreLines.reduce((sum, line) => sum + line.points, 0),
    [scoreLines]
  );
  const displayScore = liveTotal;

  return (
    <section
      className="map-score-panel map-score-panel--top"
      style={{
        flexShrink: 0,
        marginBottom: 6,
        borderRadius: 16,
        border: `1px solid ${C.border}`,
        background: "rgba(255,255,255,0.94)",
        boxShadow: "0 6px 18px rgba(70,54,30,0.08)",
        overflow: "hidden",
        maxHeight: "min(38vh, 200px)",
        display: "flex",
        flexDirection: "column",
      }}
      aria-label={COPY.aria}
    >
      <div
        className="map-score-panel__toolbar"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 10px",
          borderBottom: `1px solid ${C.border}`,
          flexShrink: 0,
        }}
      >
        <div
          className="map-score-panel__actions"
          style={{ display: "flex", gap: 6, flexShrink: 0 }}
        >
          {onReset && (
            <button type="button" className="map-score-panel__reset" style={btnStyle} onClick={onReset}>
              {COPY.reset}
            </button>
          )}
          {onBack && (
            <button type="button" className="map-score-panel__back" style={btnStyle} onClick={onBack}>
              {COPY.back}
            </button>
          )}
        </div>
        <div style={{ flex: 1, minWidth: 8 }} />
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 900,
              letterSpacing: "0.12em",
              color: C.textMuted,
            }}
          >
            SCORE
          </div>
          <div
            className="map-score-panel__total"
            style={{
              fontSize: 26,
              fontWeight: 900,
              color: C.gold,
              lineHeight: 1.05,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {displayScore.toLocaleString()}
          </div>
        </div>
      </div>

      <div
        className="map-score-panel__body"
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          WebkitOverflowScrolling: "touch",
          padding: "8px 10px 10px",
        }}
      >
        <div style={{ fontSize: 10, fontWeight: 800, color: C.textMuted, marginBottom: 6 }}>
          {COPY.kanjiHeader}
        </div>
        {scoreLines.length === 0 ? (
          <div style={{ fontSize: 11, color: C.textMuted }}>{COPY.kanjiEmpty}</div>
        ) : (
          <div
            className="map-score-panel__formula-list"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px 10px",
              alignItems: "start",
            }}
          >
            {scoreLines.map((line) => (
              <div
                key={line.key}
                className="map-score-panel__formula-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "4px 6px",
                  fontSize: 11,
                  lineHeight: 1.35,
                  minWidth: 0,
                }}
              >
                <span
                  className="map-score-kanji-chip"
                  style={{
                    fontFamily: "'Noto Serif JP', serif",
                    fontWeight: 900,
                    fontSize: 18,
                    color: C.text,
                    border: "2px solid #3a3834",
                    borderRadius: 4,
                    padding: "2px 7px",
                    background: "#fff",
                    lineHeight: 1.1,
                    flexShrink: 0,
                  }}
                >
                  {line.char}
                </span>
                <span style={{ color: C.textMuted, fontWeight: 700 }}>
                  {TIMES}
                  {line.size}
                  {line.clusterCount > 1 ? ` \u00B7 ${line.clusterCount}\uACF3` : ""}
                </span>
                {line.multiplier > 1 && line.label && (
                  <ReadingMultiplierBadge label={line.label} colorType={line.colorType} />
                )}
                <span style={{ fontWeight: 900, color: C.gold }}>
                  = {line.points.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
