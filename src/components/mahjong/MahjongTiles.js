import React from "react";
import { C } from "../../theme/colors";
import { MapTileShell } from "../map/mapTileChrome";
import { kataToHira } from "../../utils/content";

const MAHJONG_GOLD_GRADIENT = "linear-gradient(90deg, #d4921f, #f2cf63)";

export function MahjongGoldBar({ height, map = false }) {
  return (
    <div
      className="mahjong-kanji-tile__gold"
      style={{
        height,
        minHeight: height,
        flexShrink: 0,
        background: map
          ? "linear-gradient(90deg, #b87a14 0%, #dba828 38%, #f0d060 62%, #c9921c 100%)"
          : MAHJONG_GOLD_GRADIENT,
        boxShadow: map
          ? "inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -1px 0 rgba(0,0,0,0.12)"
          : undefined,
      }}
    />
  );
}

export function MahjongKanjiTile({
  char,
  info = {},
  isLearned = true,
  compact = false,
  blackInk = false,
  plain = false,
  fluid = false,
  tileWidth: tileWidthProp,
  fillCell = false,
  onClick,
}) {
  const kanjiFontSize = fluid
    ? "clamp(30px, 9vw, 48px)"
    : compact
      ? 36
      : 44;

  if (plain) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={fluid ? "situation-kanji-card situation-kanji-card--plain" : undefined}
        style={{
          width: fluid ? "100%" : compact ? 72 : 92,
          aspectRatio: fluid ? "1 / 1" : undefined,
          flex: fluid ? undefined : "0 0 auto",
          borderRadius: 8,
          background: C.panel,
          border: `2px solid ${plain ? "transparent" : C.border}`,
          textAlign: "center",
          cursor: onClick ? "pointer" : "default",
          boxShadow: "0 6px 14px rgba(40,32,18,0.08)",
          padding: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          className={fluid ? "situation-kanji-char" : undefined}
          style={{
            lineHeight: 1,
            color: "#232323",
            fontFamily: "'Noto Serif JP', serif",
            fontWeight: 900,
            fontSize: fluid ? undefined : kanjiFontSize,
          }}
        >
          {char}
        </span>
      </button>
    );
  }

  if (blackInk) {
    const tileWidth = fillCell
      ? "100%"
      : fluid
        ? "100%"
        : tileWidthProp ?? (compact ? 72 : 92);
    const goldBarHeight =
      fillCell && tileWidthProp != null
        ? Math.max(2, Math.round(tileWidthProp * 0.07))
        : fillCell || tileWidthProp != null
          ? 3
          : compact
            ? 5
            : 7;
    const inkKanjiSize =
      fillCell || tileWidthProp != null
        ? Math.round((tileWidthProp || 43) * 0.54)
        : kanjiFontSize;

    if (fillCell && tileWidthProp != null) {
      return (
        <div
          className="mahjong-kanji-tile"
          style={{ width: "100%", height: "100%", pointerEvents: "none" }}
        >
          <MapTileShell>
            <div
              style={{
                flex: "1 1 auto",
                minHeight: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0 2px",
              }}
            >
              <div
                style={{
                  fontSize: inkKanjiSize,
                  color: "#1f1f1f",
                  fontFamily: "'Noto Serif JP', serif",
                  fontWeight: 900,
                  textAlign: "center",
                  lineHeight: 1,
                  textShadow: "0 1px 0 rgba(255,255,255,0.35)",
                }}
              >
                {char}
              </div>
            </div>
          </MapTileShell>
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={onClick}
        className="mahjong-kanji-tile"
        style={{
          width: tileWidth,
          height: fillCell ? "100%" : undefined,
          flex: fluid || fillCell ? undefined : "0 0 auto",
          border: "none",
          borderRadius: fillCell ? 0 : 10,
          padding: 0,
          background:
            "linear-gradient(180deg, #fffdf7 0%, #f3ead3 78%, #e7dbc0 100%)",
          boxShadow: fillCell
            ? "inset 0 1px 0 rgba(255,255,255,.75)"
            : "0 10px 18px rgba(40,32,18,0.12), inset 0 1px 0 rgba(255,255,255,.75)",
          overflow: "hidden",
          cursor: onClick ? "pointer" : "default",
          pointerEvents: fillCell || (tileWidthProp != null && !onClick) ? "none" : "auto",
          display: "flex",
          flexDirection: "column",
          aspectRatio: fillCell || tileWidthProp != null ? undefined : "92 / 93",
          boxSizing: "border-box",
        }}
      >
        <MahjongGoldBar height={goldBarHeight} />
        <div
          style={{
            flex: "1 1 auto",
            minHeight: fillCell ? 0 : tileWidthProp != null ? tileWidthProp + 8 : 0,
            padding:
              fillCell || tileWidthProp != null
                ? "2px 3px 2px"
                : compact
                  ? "6px 6px"
                  : "8px 8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: inkKanjiSize,
              color: "#232323",
              fontFamily: "'Noto Serif JP', serif",
              fontWeight: 900,
              textAlign: "center",
              lineHeight: 1,
            }}
          >
            {char}
          </div>
        </div>
        {!fillCell && <MahjongGoldBar height={goldBarHeight} />}
      </button>
    );
  }

  const readingSource = info.kunyomi || info.onyomi || "";
  const reading = kataToHira(
    String(readingSource).split(/[,.、・\s/／]+/)[0] || ""
  );
  const width = compact ? 58 : 92;
  const kanjiSize = compact ? 30 : 42;
  const readingSize = compact ? 10 : 12;

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width,
        flex: "0 0 auto",
        border: "none",
        borderRadius: 10,
        padding: 0,
        background: "linear-gradient(180deg, #fffdf7 0%, #f3ead3 78%, #e7dbc0 100%)",
        boxShadow:
          "0 4px 0 #cdb891, 0 10px 18px rgba(40,32,18,0.12), inset 0 1px 0 rgba(255,255,255,.75)",
        overflow: "hidden",
        cursor: onClick ? "pointer" : "default",
        opacity: isLearned ? 1 : 0.42,
        filter: isLearned ? "none" : "grayscale(0.25)",
      }}
    >
      <div
        style={{
          height: compact ? 5 : 7,
          background: "linear-gradient(90deg, #d4921f, #f2cf63)",
        }}
      />
      <div style={{ padding: compact ? "6px 4px 8px" : "10px 8px 12px" }}>
        <div
          style={{
            minHeight: compact ? 14 : 18,
            fontSize: readingSize,
            color: "#c53030",
            fontFamily: "'Noto Sans JP', sans-serif",
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          {reading}
        </div>
        <div
          style={{
            height: 1,
            background: "#dcc9a8",
            margin: compact ? "1px 2px" : "2px 4px",
          }}
        />
        <div
          style={{
            fontSize: kanjiSize,
            color: "#c53030",
            fontFamily: "'Noto Serif JP', serif",
            fontWeight: 900,
            textAlign: "center",
            lineHeight: 1,
          }}
        >
          {char}
        </div>
      </div>
    </button>
  );
}
