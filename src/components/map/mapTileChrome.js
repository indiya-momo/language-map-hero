import React from "react";

/** Vertical gap between reading (よみ) and kanji — half of previous 3px margins. */
export const MAP_READING_KANJI_GAP = 1;

export const MAP_TILE_BORDER = "#4a4845";
export const MAP_TILE_FACE =
  "linear-gradient(180deg, #ffffff 0%, #fffdf9 14%, #f8f2e8 48%, #ece4d4 88%, #e4dbc8 100%)";

const RADIUS = 8;
const DEPTH_H = 5;

const SHELL_SHADOW = [
  "inset 0 1px 0 rgba(255,255,255,0.92)",
  "inset 0 -1px 0 rgba(0,0,0,0.04)",
  "0 1px 0 #8f8982",
  "0 2px 0 #7a746d",
  "0 3px 0 #65605a",
  "0 5px 14px rgba(32,26,16,0.14)",
].join(", ");

const depthLipStyle = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  height: DEPTH_H,
  background:
    "linear-gradient(180deg, rgba(120,114,106,0.35) 0%, #8a8480 28%, #6e6964 72%, #5c5854 100%)",
  borderTop: "1px solid rgba(74,72,69,0.55)",
  pointerEvents: "none",
  zIndex: 2,
};

const shellBase = {
  position: "relative",
  boxSizing: "border-box",
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  borderRadius: RADIUS,
  background: MAP_TILE_FACE,
  border: `1.5px solid ${MAP_TILE_BORDER}`,
  boxShadow: SHELL_SHADOW,
  paddingBottom: DEPTH_H,
};

/** Grid play shell — no gold bar (plain face + bottom depth). */
export function MapTileShell({ children, style }) {
  return (
    <div style={{ ...shellBase, ...style }}>
      {children}
      <div style={depthLipStyle} aria-hidden />
    </div>
  );
}

/** Reading + kanji for in-grid word segments. */
export function MapReadingKanjiStack({
  reading,
  kanji,
  readingColor,
  readingSize,
  kanjiSize,
  compact = false,
}) {
  const gap = MAP_READING_KANJI_GAP;
  const padY = compact ? "1px 2px 0" : "2px 3px 0";

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        padding: padY,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontSize: readingSize,
          color: readingColor,
          fontFamily: "'Noto Sans JP', sans-serif",
          lineHeight: 1,
          minHeight: compact ? 8 : 10,
          textAlign: "center",
        }}
      >
        {reading}
      </div>
      <div
        style={{
          fontSize: kanjiSize,
          color: readingColor,
          fontFamily: "'Noto Serif JP', serif",
          fontWeight: 900,
          lineHeight: 1,
          marginTop: gap,
        }}
      >
        {kanji}
      </div>
    </div>
  );
}

/** Inner segment inside a multi-kanji grid strip. */
export function mapWordSegmentStyle({ isFirst, isLast, segmentCount }) {
  const only = segmentCount <= 1;
  return {
    flex: "1 1 0",
    minWidth: 0,
    height: "100%",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    background: "transparent",
    borderTop: "none",
    borderBottom: "none",
    borderLeft:
      only || isFirst ? "none" : "1px solid rgba(74, 72, 69, 0.18)",
    borderRight: "none",
    marginLeft: 0,
  };
}
