import React, { useMemo, useState } from "react";
import { C } from "../../theme/colors";
import {
  kataToHira,
  getReadingColor,
  getWordReadingDisplayParts,
  speakJapanese,
  normalizeKanjiChar,
  hasKanjiSheetEntry,
  getKanjiInfo,
  wordHasKanji,
} from "../../utils/content";
import { getHubSegmentType } from "../../utils/kanjiMap";
import {
  buildSeriesCatalog,
  getSituationBackground,
  getSituationSeriesMeta,
} from "../../utils/situationSeries";
import {
  isEpisodeDone,
  isEpisodeUnlocked,
  loadEpisodeDone,
  markEpisodeDone,
} from "../../utils/episodeProgress";
import { MahjongKanjiTile } from "../mahjong/MahjongTiles";
import WordCard from "./WordCard";
import AutoEpisodeFlow from "./AutoEpisodeFlow";
import SituationIntroFlow from "./SituationIntroFlow";
import SituationSceneLists from "./SituationSceneLists";

export default function WordScreen({
  learned,
  learnedKanji,
  onLearn,
  onLearnKanji,
  words,
  situations,
  kanjiInfo,
}) {
  const [phase, setPhase] = useState("gallery");
  const [returnPhase, setReturnPhase] = useState("situation");
  const [selectedSeries, setSelectedSeries] = useState(null);
  const [selectedSituation, setSelectedSituation] = useState(null);
  const [selectedWord, setSelectedWord] = useState(null);
  const [selectedKanji, setSelectedKanji] = useState(null);
  const [revealedKanji, setRevealedKanji] = useState(new Set());
  const [episodeDone, setEpisodeDone] = useState(() => loadEpisodeDone());

  const seriesCatalog = useMemo(
    () => buildSeriesCatalog(situations),
    [situations]
  );

  function completeEpisode(sit) {
    const meta = getSituationSeriesMeta(sit);
    setEpisodeDone(markEpisodeDone(meta.seriesId, meta.episode));
  }

  function openSeries(series) {
    setSelectedSeries(series);
    setSelectedSituation(null);
    setPhase("episodes");
  }

  function openEpisode(sit) {
    const meta = getSituationSeriesMeta(sit);
    if (!isEpisodeUnlocked(meta.seriesId, meta.episode, episodeDone)) return;

    setSelectedSituation(sit);
    setSelectedWord(null);
    setSelectedKanji(null);

    if (meta.presentation === "auto") {
      setPhase("auto");
      return;
    }

    const done = isEpisodeDone(meta.seriesId, meta.episode, episodeDone);
    const hasIntro = (sit.dialogues || []).length > 0;

    if (!done && hasIntro) {
      setPhase("intro");
      return;
    }

    if (!done) completeEpisode(sit);
    setPhase("situation");
  }

  function finishIntro() {
    if (selectedSituation) completeEpisode(selectedSituation);
    setPhase("situation");
  }

  function skipIntro() {
    finishIntro();
  }

  function getNextEpisodeSituation() {
    if (!selectedSeries || !selectedSituation) return null;
    const meta = getSituationSeriesMeta(selectedSituation);
    const next = selectedSeries.episodes.find(
      (e) => e.meta.episode === meta.episode + 1
    );
    if (!next) return null;
    if (!isEpisodeUnlocked(next.meta.seriesId, next.meta.episode, episodeDone)) {
      return null;
    }
    return next.situation;
  }
  function openWordById(id) {
    const w = words.find((x) => x.id === id);
    if (w) {
      onLearn(id);
      setReturnPhase(phase);
      setSelectedWord(w);
      setSelectedKanji(null);
      setPhase("word");
    }
  }
  function openKanji(k) {
    const char = normalizeKanjiChar(k);
    onLearnKanji(char);
    setReturnPhase(phase === "word" ? "word" : phase);
    setSelectedKanji(char);
    setPhase("kanji");
  }

  function renderSeriesGallery() {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 10,
        }}
      >
        {seriesCatalog.map((series) => (
          <div
            key={series.seriesId}
            onClick={() => openSeries(series)}
            style={{
              cursor: "pointer",
              border: "none",
              borderRadius: 16,
              padding: 8,
              background: C.panel,
              boxShadow: "0 8px 24px rgba(40,32,18,0.08)",
              minWidth: 0,
            }}
          >
            <div
              style={{
                aspectRatio: "4 / 3",
                background: C.illoBg,
                borderRadius: 8,
                marginBottom: 6,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {series.thumbnail && (
                <img
                  src={series.thumbnail}
                  alt={series.titleKo}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              )}
            </div>
            <div
              style={{
                color: C.text,
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              {series.titleKo}
            </div>
            <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>
              {series.episodes.length}화
            </div>
          </div>
        ))}
      </div>
    );
  }

  function renderEpisodeList() {
    if (!selectedSeries) return null;
    return (
      <div>
        <div
          style={{
            marginBottom: 12,
            color: C.gold,
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          {selectedSeries.titleKo}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {selectedSeries.episodes.map(({ situation: sit, meta }) => {
            const unlocked = isEpisodeUnlocked(
              meta.seriesId,
              meta.episode,
              episodeDone
            );
            const done = isEpisodeDone(
              meta.seriesId,
              meta.episode,
              episodeDone
            );
            return (
              <button
                key={sit.id}
                type="button"
                disabled={!unlocked}
                onClick={() => openEpisode(sit)}
                style={{
                  textAlign: "left",
                  padding: "12px 14px",
                  borderRadius: 14,
                  border: "none",
                  background: unlocked ? C.panel : "rgba(255,255,255,.45)",
                  opacity: unlocked ? 1 : 0.55,
                  cursor: unlocked ? "pointer" : "default",
                  boxShadow: unlocked
                    ? "0 8px 18px rgba(40,32,18,0.08)"
                    : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      color: C.gold,
                      fontWeight: 800,
                      fontSize: 15,
                    }}
                  >
                    {sit.title || `${meta.episode}화`}
                  </span>
                  {done && (
                    <span style={{ fontSize: 11, color: C.textMuted }}>완료</span>
                  )}
                  {!unlocked && (
                    <span style={{ fontSize: 11, color: C.textMuted }}>🔒</span>
                  )}
                  {meta.presentation === "auto" && unlocked && (
                    <span
                      style={{
                        fontSize: 10,
                        color: C.textMuted,
                        marginLeft: "auto",
                      }}
                    >
                      선택
                    </span>
                  )}
                </div>
                {sit.titleJa && (
                  <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}>
                    {sit.titleJa}
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: 14, textAlign: "center" }}>
          <button
            type="button"
            onClick={() => {
              setSelectedSeries(null);
              setPhase("gallery");
            }}
            style={{
              background: "transparent",
              border: "none",
              color: C.textMuted,
              cursor: "pointer",
            }}
          >
            ← 시리즈 목록
          </button>
        </div>
      </div>
    );
  }

  // 상황 상세: 전체 일러스트 + 장면 속 단어/한자 리스트 (WordCard는 기존 함수 사용)
  function renderSituation() {
    if (!selectedSituation) return null;
    const sceneWords = (selectedSituation.wordIds || [])
      .map((id) => words.find((w) => w.id === id))
      .filter(Boolean)
      .slice(0, 12);
    const missingWordIds = (selectedSituation.wordIds || []).filter(
      (id) => id && !words.some((w) => w.id === id)
    );
    if (missingWordIds.length > 0) {
      console.warn(
        `[situation:${selectedSituation.id}] words 시트에 없는 id:`,
        missingWordIds.join(", ")
      );
    }
    const displayImage = getSituationBackground(selectedSituation);
    return (
      <div
        className="situation-screen"
      >
        <div
          className="situation-image-card"
          style={{
            overflow: "hidden",
            background: C.illoBg,
            position: "relative",
            boxShadow: "0 16px 34px rgba(40,32,18,0.16)",
          }}
        >
          {displayImage && (
            <img
              src={displayImage}
              alt={selectedSituation.title}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center center",
                zIndex: 1,
              }}
            />
          )}
          <div className="situation-image-placeholder">
            <div
              style={{
                fontSize: 54,
                fontFamily: "'Noto Serif JP', serif",
                color: C.gold,
                marginBottom: 10,
              }}
            >
              水・茶・乳
            </div>
            <div style={{ fontSize: 14, color: C.textDim, lineHeight: 1.6 }}>
              편의점 음료 코너 일러스트 영역
              <br />
              나중에 시트의 image 경로로 교체
            </div>
          </div>
        </div>

        <SituationSceneLists
          situation={selectedSituation}
          words={words}
          learned={learned}
          learnedKanji={learnedKanji}
          onWordClick={openWordById}
          onKanjiClick={openKanji}
        />
        <div className="situation-back-row">
          <button
            onClick={() => {
              setSelectedSituation(null);
              setPhase("episodes");
            }}
            className="situation-back-button"
          >
            ← 에피소드 목록
          </button>
        </div>
      </div>
    );
  }

  // 한자 상세: 정보 + 이 한자가 쓰인 다른 단어들로 확장
  function renderKanji() {
    if (!selectedKanji) return null;
    const info = {
      meaning: "",
      onyomi: "",
      kunyomi: "",
      ...getKanjiInfo(kanjiInfo, selectedKanji),
    };
    const hasSheetEntry = hasKanjiSheetEntry(kanjiInfo, selectedKanji);
    const relatedIds = info.connectedWordIds || [];
    const related =
      relatedIds.length > 0
        ? relatedIds.map((id) => words.find((w) => w.id === id)).filter(Boolean)
        : words.filter((w) => wordHasKanji(w, selectedKanji));
    const exampleWords = related.slice(0, 2);
    const kunExamples = exampleWords.filter(
      (word) => getHubSegmentType(word, selectedKanji) === "kun"
    );
    const onExamples = exampleWords.filter(
      (word) => getHubSegmentType(word, selectedKanji) === "on"
    );
    const kunReadingText = info.kunyomi || "-";
    const onReadingText = kataToHira(info.onyomi || "") || "-";
    const hasCharacterLines =
      (info.characterLinesJa?.length || 0) > 0 ||
      (info.characterLinesKo?.length || 0) > 0;
    const isKanjiLearned = revealedKanji.has(selectedKanji);
    const handleKanjiQuestionClick = () => {
      setRevealedKanji((prev) => new Set([...prev, selectedKanji]));
    };
    const kanjiMetaRows = [
      {
        key: "stars",
        items: info.stars ? ["★".repeat(info.stars)] : [],
      },
      {
        key: "level",
        items: [info.jlpt ? `JLPT ${info.jlpt}` : null].filter(Boolean),
      },
      {
        key: "grade",
        items: [info.grade || null].filter(Boolean),
      },
      {
        key: "tags",
        items: (info.tags || []).map((tag) => `#${tag}`),
      },
    ].filter((row) => row.items.length > 0);
    const badge = (label, color) => (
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
          marginRight: 5,
        }}
      >
        {label}
      </span>
    );
    const softBadge = (label, color) => (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 999,
          background: "transparent",
          color,
          fontSize: 10,
          fontWeight: 900,
          padding: 0,
          flexShrink: 0,
        }}
      >
        {label}
      </span>
    );
    const exampleWordCard = (word) => {
      const readingDisplayParts = getWordReadingDisplayParts(word);
      return (
      <button
        key={word.id}
        onClick={() => openWordById(word.id)}
        style={{
          width: "100%",
          textAlign: "left",
          padding: "10px 12px",
          borderRadius: 12,
          background: C.panel,
          border: `1px solid ${C.border}`,
          cursor: "pointer",
          marginTop: 8,
        }}
      >
        <div
          style={{
            fontSize: 13,
            marginBottom: 4,
            fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
          }}
        >
          {readingDisplayParts.map((part, index) => (
            <span
              key={`${part.text}-${index}`}
              style={{ color: getReadingColor(part.type) }}
            >
              {part.text}
            </span>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <span
            style={{
              fontSize: 24,
              color: C.gold,
              fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
              fontWeight: 800,
            }}
          >
            {word.word}
          </span>
          <span style={{ fontSize: 14, color: C.text }}>{word.meaning}</span>
        </div>
      </button>
      );
    };
    const speakerButton = (reading, color, label) => (
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          speakJapanese(reading);
        }}
        disabled={!reading || reading === "-"}
        aria-label={`${label} 듣기`}
        title={`${label} 듣기`}
        style={{
          width: 24,
          height: 24,
          border: "none",
          borderRadius: 8,
          background: `${color}22`,
          color,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 13,
          fontWeight: 900,
          cursor: reading && reading !== "-" ? "pointer" : "default",
          opacity: reading && reading !== "-" ? 1 : 0.35,
          marginLeft: "auto",
        }}
      >
        🔊
      </button>
    );
    return (
      <div
        style={{
          maxWidth: 440,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: C.panel,
            border: `1px solid ${C.border}`,
            borderRadius: 18,
            padding: "24px 20px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 14,
              alignItems: "flex-start",
              marginBottom: 18,
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 72,
                    color: C.text,
                    fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                    fontWeight: 800,
                    lineHeight: 1,
                  }}
                >
                  {selectedKanji}
                </span>
              </div>
            </div>

            {kanjiMetaRows.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 2,
                  maxWidth: 160,
                }}
              >
                {kanjiMetaRows.map((row) => (
                  <div key={row.key} style={{ display: "flex", gap: 5 }}>
                    {row.items.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        title="추후 이 카테고리로 모아보기"
                        style={{
                          border: "none",
                          background: "transparent",
                          color: chip.startsWith("★") ? `${C.gold}aa` : C.textMuted,
                          fontSize: chip.startsWith("★") ? 13 : 11,
                          fontWeight: 800,
                          padding: "1px 4px",
                          whiteSpace: "nowrap",
                          cursor: "pointer",
                        }}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          {!hasSheetEntry && (
            <div
              style={{
                background: `${C.goldLight}18`,
                border: `1px solid ${C.goldLight}44`,
                borderRadius: 10,
                padding: "10px 12px",
                marginBottom: 14,
                fontSize: 13,
                color: C.textDim,
                lineHeight: 1.5,
              }}
            >
              <span style={{ color: C.gold, fontWeight: 800 }}>단어로 만난 한자</span>
              <span> — kanji 시트에 없어도, 아래 단어에서 익힌 한자로 쳐요.</span>
            </div>
          )}

          {hasSheetEntry && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
            }}
          >
            <div
              style={{
                background: "transparent",
                borderRadius: 12,
                padding: "2px 0",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              {softBadge("부수", C.textMuted)}
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontSize: 18, color: C.textDim, fontWeight: 800 }}>
                  {info.radical || "-"}
                </span>
                <span style={{ fontSize: 12, color: C.textMuted }}>
                  {info.radicalMeaning || ""}
                </span>
              </div>
            </div>

            <div
              style={{
                background: "transparent",
                borderRadius: 12,
                padding: "2px 0",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              {softBadge("한", C.textMuted)}
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span
                  style={{
                    fontSize: 18,
                    color: C.textDim,
                    fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
                    fontWeight: 800,
                  }}
                >
                  {selectedKanji}
                </span>
                <span style={{ fontSize: 12, color: C.textMuted }}>
                  {info.koreanName || info.meaning || "-"}
                </span>
              </div>
            </div>
          </div>
          )}

          <div
            style={{
              marginTop: 14,
            }}
          >
            <div
              style={{
                background: C.cardInset,
                borderRadius: 10,
                padding: "12px 14px",
                fontSize: 13,
                color: C.textDim,
                lineHeight: 1.8,
              }}
            >
              {hasSheetEntry ? (
                <>
                  {info.structure && (
                    <div style={{ color: C.text, marginBottom: 8 }}>
                      {info.structure}
                    </div>
                  )}
                  <div>{info.note || `${selectedKanji}가 들어간 단어를 살펴본다.`}</div>
                </>
              ) : (
                <div>
                  {related.length > 0
                    ? "아래 단어에서 이 한자를 만났어요. 단어 카드의 설명을 보며 복습해요."
                    : `${selectedKanji}가 들어간 단어를 아직 만나지 않았어요.`}
                </div>
              )}
            </div>
          </div>

          {hasSheetEntry ? (
          <div
            style={{
              marginTop: 14,
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <div
                  style={{
                    background: `${C.kunColor}14`,
                    borderRadius: 10,
                    padding: 8,
                  }}
                >
                  <div
                    style={{
                      color: C.kunColor,
                      fontSize: 13,
                      padding: "2px 4px",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    {badge("훈", C.kunColor)}
                    <span>{kunReadingText}</span>
                    {speakerButton(kunReadingText, C.kunColor, "훈독")}
                  </div>
                  {kunExamples.map(exampleWordCard)}
                </div>
              </div>
              <div>
                <div
                  style={{
                    background: `${C.onColor}14`,
                    borderRadius: 10,
                    padding: 8,
                  }}
                >
                  <div
                    style={{
                      color: C.onColor,
                      fontSize: 13,
                      padding: "2px 4px",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    {badge("음", C.onColor)}
                    <span>{onReadingText}</span>
                    {speakerButton(onReadingText, C.onColor, "음독")}
                  </div>
                  {onExamples.map(exampleWordCard)}
                </div>
              </div>
            </div>
          </div>
          ) : (
            related.length > 0 && (
              <div style={{ marginTop: 14 }}>
                <div
                  style={{
                    color: C.gold,
                    fontSize: 14,
                    fontWeight: 800,
                    marginBottom: 8,
                  }}
                >
                  이 한자가 들어간 단어
                </div>
                {related.map((word) => (
                  <div key={word.id}>
                    {exampleWordCard(word)}
                    {word.learningPoint && (
                      <div
                        style={{
                          marginTop: 4,
                          marginBottom: 8,
                          padding: "8px 10px",
                          borderRadius: 8,
                          background: C.cardInset,
                          fontSize: 12,
                          color: C.textDim,
                          lineHeight: 1.55,
                        }}
                      >
                        {word.learningPoint}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )
          )}

          {hasSheetEntry && hasCharacterLines && (
            <button
              onClick={handleKanjiQuestionClick}
              style={{
                width: "100%",
                marginTop: 16,
                minHeight: isKanjiLearned ? 260 : 216,
                borderRadius: 18,
                background: isKanjiLearned ? "#ffffff" : C.brownDark,
                border: "none",
                padding: isKanjiLearned ? "24px 12px" : "64px 12px",
                color: C.gold,
                fontSize: isKanjiLearned ? 13 : 22,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {isKanjiLearned ? (
              <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 18,
                width: "100%",
                minHeight: 210,
              }}
            >
              <span
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: 18,
                  background: C.panel,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                {info.characterImage ? (
                  <img
                    src={info.characterImage}
                    alt={info.characterId || "character"}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  "🐱"
                )}
              </span>
              <span
                style={{
                  position: "relative",
                  flex: 1,
                  background: C.panel,
                  border: `1.5px solid ${C.textMuted}88`,
                  borderRadius: 28,
                  padding: "18px 20px",
                  color: C.text,
                  lineHeight: 1.5,
                  textAlign: "left",
                  boxShadow: "0 6px 16px rgba(40,32,18,0.08)",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: -16,
                    top: 34,
                    width: 30,
                    height: 30,
                    background: C.panel,
                    borderLeft: `1.5px solid ${C.textMuted}88`,
                    borderBottom: `1.5px solid ${C.textMuted}88`,
                    transform: "rotate(45deg)",
                    borderRadius: "0 0 0 4px",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: -2,
                    top: 30,
                    width: 14,
                    height: 40,
                    background: C.panel,
                    zIndex: 1,
                  }}
                />
                <span style={{ position: "relative", zIndex: 2, display: "block" }}>
                  {(info.characterLinesJa?.length || info.characterLinesKo?.length) ? (
                    <>
                      {info.characterLinesJa?.map((line) => (
                        <div
                          key={`kanji-ja-${line}`}
                          style={{
                            fontFamily: "'Noto Serif JP', serif",
                            fontSize: 16,
                            fontWeight: 800,
                          }}
                        >
                          {line}
                        </div>
                      ))}
                      {info.characterLinesKo?.length > 0 && (
                        <div style={{ marginTop: 6, color: C.textMuted, fontSize: 12 }}>
                          {info.characterLinesKo.map((line) => (
                            <div key={`kanji-ko-${line}`}>{line}</div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <>좋아. {selectedKanji}가 MAP에 추가됐어.</>
                  )}
                </span>
              </span>
            </span>
              ) : (
                "?"
              )}
            </button>
          )}

          <div style={{ marginTop: 12, textAlign: "center" }}>
            <button
              onClick={() => {
                setSelectedKanji(null);
                setPhase(returnPhase);
              }}
              style={{
                background: "transparent",
                border: "none",
                color: C.textMuted,
                cursor: "pointer",
              }}
            >
              ← 돌아가기
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 단어 카드 (기존 WordCard 함수 사용)
  function renderWordCard() {
    if (!selectedWord) return null;
    // reuse existing WordCard component: pass handlers to allow opening kanji/details
    return (
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        <WordCard
          word={selectedWord}
          kanjiInfo={kanjiInfo}
          onKanjiSelect={openKanji}
        />
        <div
          style={{
            marginTop: 12,
            display: "flex",
            gap: 8,
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => {
              setSelectedWord(null);
              setPhase(returnPhase);
            }}
            style={{
              background: "transparent",
              border: "none",
              color: C.textMuted,
              cursor: "pointer",
            }}
          >
            ← 돌아가기
          </button>
        </div>
      </div>
    );
  }

  const nextEpisodeSit = getNextEpisodeSituation();

  return (
    <div style={{ height: "100%", padding: "10px 12px", overflow: "auto" }}>
      {phase === "gallery" && renderSeriesGallery()}
      {phase === "episodes" && renderEpisodeList()}
      {phase === "intro" && selectedSituation && (
        <SituationIntroFlow
          situation={selectedSituation}
          onFinish={finishIntro}
          onSkip={skipIntro}
        />
      )}
      {phase === "auto" && selectedSituation && (
        <AutoEpisodeFlow
          situation={selectedSituation}
          words={words}
          learned={learned}
          learnedKanji={learnedKanji}
          onLearn={onLearn}
          onComplete={() => completeEpisode(selectedSituation)}
          onWordClick={openWordById}
          onKanjiClick={openKanji}
          onBackToEpisodes={() => setPhase("episodes")}
          onNextEpisode={() => {
            const next = getNextEpisodeSituation();
            if (next) openEpisode(next);
          }}
          hasNextEpisode={Boolean(nextEpisodeSit)}
        />
      )}
      {phase === "situation" && renderSituation()}
      {phase === "word" && renderWordCard()}
      {phase === "kanji" && renderKanji()}
    </div>
  );
}
