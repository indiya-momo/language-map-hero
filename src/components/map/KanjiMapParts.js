import React from "react";
import { C } from "../../theme/colors";
import { getReadingColor, getKanjiInfo } from "../../utils/content";
import { getHubWordSide, getWordMiniSegments } from "../../utils/kanjiMap";
import {
  MAP_READING_KANJI_GAP,
  MapReadingKanjiStack,
  MapTileShell,
  mapWordSegmentStyle,
} from "./mapTileChrome";
import { MahjongGoldBar, MahjongKanjiTile } from "../mahjong/MahjongTiles";

const MINI_TILE_SHADOW = [
  "inset 0 1px 0 rgba(255,255,255,0.9)",
  "0 1px 0 #8f8982",
  "0 2px 0 #7a746d",
  "0 3px 0 #65605a",
  "0 5px 12px rgba(32,26,16,0.12)",
].join(", ");

function WordMiniTile({
  segment,
  isFirst,
  isLast,
  segmentCount,
  tileWidth = 54,
  fillCell = false,
  stripGold = false,
}) {
  const color = getReadingColor(segment.type);
  const goldH = fillCell ? Math.max(2, Math.round(tileWidth * 0.07)) : 4;
  const kanjiSize = Math.round(tileWidth * (fillCell ? 0.48 : 0.41));
  const readingSize = Math.max(8, Math.round(tileWidth * (fillCell ? 0.22 : 0.19)));
  const bodyMinHeight = fillCell ? "100%" : Math.round(tileWidth * 1.07);
  const readingKanjiGap = fillCell ? MAP_READING_KANJI_GAP : 2;

  const segmentStyle = fillCell
    ? mapWordSegmentStyle({ isFirst, isLast, segmentCount })
    : {
        width: tileWidth,
        flexShrink: 0,
        borderRadius: isFirst ? "8px 0 0 8px" : isLast ? "0 8px 8px 0" : "0",
        padding: 0,
        background:
          "linear-gradient(180deg, #ffffff 0%, #f8f2e8 55%, #ece4d4 100%)",
        boxShadow: MINI_TILE_SHADOW,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        marginLeft: isFirst ? 0 : -1,
        boxSizing: "border-box",
        borderTop: "1.5px solid #4a4845",
        borderBottom: "1.5px solid #4a4845",
        borderLeft: isFirst ? "1.5px solid #4a4845" : "none",
        borderRight: isLast ? "1.5px solid #4a4845" : "none",
      };

  const body = fillCell ? (
    <MapReadingKanjiStack
      reading={segment.reading}
      kanji={segment.char}
      readingColor={color}
      readingSize={readingSize}
      kanjiSize={kanjiSize}
      compact
    />
  ) : (
    <div
      style={{
        flex: 1,
        padding: "3px 3px 4px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: bodyMinHeight,
      }}
    >
      <div
        style={{
          fontSize: readingSize,
          color,
          fontFamily: "'Noto Sans JP', sans-serif",
          lineHeight: 1,
          minHeight: 10,
          textAlign: "center",
        }}
      >
        {segment.reading}
      </div>
      <div
        style={{
          width: "78%",
          height: 1,
          background:
            "linear-gradient(90deg, transparent, #d4c4a8 20%, #d4c4a8 80%, transparent)",
          margin: `${readingKanjiGap}px 0`,
        }}
      />
      <div
        style={{
          fontSize: kanjiSize,
          color,
          fontFamily: "'Noto Serif JP', serif",
          fontWeight: 900,
          lineHeight: 1,
        }}
      >
        {segment.char}
      </div>
    </div>
  );

  return (
    <div style={segmentStyle}>
      {!stripGold && <MahjongGoldBar height={goldH} map={fillCell} />}
      {body}
      {!fillCell && !stripGold && <MahjongGoldBar height={goldH} />}
    </div>
  );
}

export function WordMiniStrip({ word, tileWidth = 54, fillCell = false }) {
  const segments = getWordMiniSegments(word);
  if (!segments.length) return null;

  if (fillCell) {
    return (
      <MapTileShell>
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
          }}
        >
          {segments.map((segment, index) => (
            <WordMiniTile
              key={`${word.id}-${segment.char}-${index}`}
              segment={segment}
              isFirst={index === 0}
              isLast={index === segments.length - 1}
              segmentCount={segments.length}
              tileWidth={tileWidth}
              fillCell
              stripGold
            />
          ))}
        </div>
      </MapTileShell>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "row", alignItems: "stretch", flexShrink: 0 }}>
      {segments.map((segment, index) => (
        <WordMiniTile
          key={`${word.id}-${segment.char}-${index}`}
          segment={segment}
          isFirst={index === 0}
          isLast={index === segments.length - 1}
          segmentCount={segments.length}
          tileWidth={tileWidth}
          fillCell={false}
        />
      ))}
    </div>
  );
}

export function HubAnchorRow({ hubChar, hubWords, kanjiInfo, showMeaning = false }) {
  const leftWords = hubWords.filter(
    (word) => getHubWordSide(word, hubChar) === "left"
  );
  const rightWords = hubWords.filter(
    (word) => getHubWordSide(word, hubChar) === "right"
  );
  const belowWords = hubWords.filter(
    (word) => getHubWordSide(word, hubChar) === "below"
  );
  const hubInfo = getKanjiInfo(kanjiInfo, hubChar);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          flexWrap: "nowrap",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 12,
            minWidth: 112,
          }}
        >
          {leftWords.map((word) => (
            <WordMiniStrip key={word.id} word={word} />
          ))}
        </div>

        <div style={{ textAlign: "center", flexShrink: 0 }}>
          <MahjongKanjiTile char={hubChar} blackInk />
          {showMeaning && hubInfo.meaning && (
            <div style={{ color: C.textMuted, fontSize: 11, marginTop: 6 }}>
              {hubInfo.meaning}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 12,
            minWidth: 112,
          }}
        >
          {rightWords.map((word) => (
            <WordMiniStrip key={word.id} word={word} />
          ))}
        </div>
      </div>

      {belowWords.length > 0 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          {belowWords.map((word) => (
            <WordMiniStrip key={word.id} word={word} />
          ))}
        </div>
      )}
    </div>
  );
}
