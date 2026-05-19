import React from "react";
import { C } from "../../theme/colors";
import { getReadingColor, getKanjiInfo } from "../../utils/content";
import {
  getHubWordSide,
  getWordMiniSegments,
  getWordsForHub,
  getLearnedKanjiGalleryChars,
} from "../../utils/kanjiMap";
import {
  MahjongGoldBar,
  MahjongKanjiTile,
} from "../mahjong/MahjongTiles";

function WordMiniTile({ segment, isFirst, isLast }) {
  const color = getReadingColor(segment.type);
  const width = 54;
  const goldH = 4;
  const borderRadius = isFirst
    ? "10px 0 0 10px"
    : isLast
      ? "0 10px 10px 0"
      : "0";

  return (
    <div
      style={{
        width,
        flexShrink: 0,
        border: "none",
        borderRadius,
        padding: 0,
        background: "linear-gradient(180deg, #fffdf7 0%, #f3ead3 78%, #e7dbc0 100%)",
        boxShadow: isLast
          ? "0 4px 0 #cdb891, 0 8px 14px rgba(40,32,18,0.10), inset 0 1px 0 rgba(255,255,255,.75)"
          : "inset 0 1px 0 rgba(255,255,255,.75)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        marginLeft: isFirst ? 0 : -1,
      }}
    >
      <MahjongGoldBar height={goldH} />
      <div
        style={{
          padding: "4px 3px 5px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 58,
        }}
      >
        <div
          style={{
            fontSize: 10,
            color,
            fontFamily: "'Noto Sans JP', sans-serif",
            lineHeight: 1.1,
            minHeight: 12,
            textAlign: "center",
          }}
        >
          {segment.reading}
        </div>
        <div
          style={{
            width: "82%",
            height: 1,
            background: "#dcc9a8",
            margin: "3px 0",
          }}
        />
        <div
          style={{
            fontSize: 22,
            color,
            fontFamily: "'Noto Serif JP', serif",
            fontWeight: 900,
            lineHeight: 1,
          }}
        >
          {segment.char}
        </div>
      </div>
      <MahjongGoldBar height={goldH} />
    </div>
  );
}

export function WordMiniStrip({ word }) {
  const segments = getWordMiniSegments(word);
  if (!segments.length) return null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "stretch",
        flexShrink: 0,
      }}
    >
      {segments.map((segment, index) => (
        <WordMiniTile
          key={`${word.id}-${segment.char}-${index}`}
          segment={segment}
          isFirst={index === 0}
          isLast={index === segments.length - 1}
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

export function KanjiMapCanvas({
  learnedKanji,
  words,
  learned,
  kanjiInfo,
  offset,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}) {
  const anchorChars = getLearnedKanjiGalleryChars(learnedKanji).sort((a, b) => {
    const aCount = getWordsForHub(a, words, learned).length;
    const bCount = getWordsForHub(b, words, learned).length;
    if (bCount !== aCount) return bCount - aCount;
    return a.localeCompare(b, "ja");
  });

  const hubRows = anchorChars.map((char) => ({
    char,
    words: getWordsForHub(char, words, learned),
  }));

  return (
    <div
      style={{
        position: "relative",
        minHeight: 360,
        borderRadius: 20,
        overflow: "hidden",
        border: `1px solid ${C.border}`,
        background:
          "radial-gradient(circle at 18% 18%, rgba(158,190,138,.18), transparent 28%), #f7f1df",
        touchAction: "none",
        cursor: "grab",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.35,
          backgroundImage:
            "linear-gradient(rgba(130,110,72,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(130,110,72,.12) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          minWidth: "100%",
          minHeight: 360,
          padding: "36px 24px 48px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 36,
        }}
      >
        {hubRows.length > 0 ? (
          hubRows.map(({ char, words: hubWords }) => (
            <HubAnchorRow
              key={char}
              hubChar={char}
              hubWords={hubWords}
              kanjiInfo={kanjiInfo}
            />
          ))
        ) : (
          <div style={{ color: C.textMuted, fontSize: 13, textAlign: "center" }}>
            아직 모은 한자 타일이 없어요.
            <br />
            단어 탭에서 단어를 열면 한자가 여기 쌓여요.
          </div>
        )}
      </div>
    </div>
  );
}
