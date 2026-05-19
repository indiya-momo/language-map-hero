import React, { useCallback, useEffect, useState } from "react";
import { C } from "./theme/colors";
import { getWordKanji, normalizeKanjiChar } from "./utils/content";
import {
  STORAGE_LEARNED,
  STORAGE_LEARNED_KANJI,
  loadStoredSet,
  saveStoredSet,
} from "./utils/progressStorage";
import {
  computeWordProgress,
  getBootstrapState,
  loadSheetData,
} from "./data/bootstrap";
import { getGlobalStyles } from "./styles/globalStyles";
import MapScreen from "./components/map/MapScreen";
import WordScreen from "./components/word/WordScreen";
import TestScreen from "./components/test/TestScreen";
import GalleryScreen from "./components/gallery/GalleryScreen";

const bootstrap = getBootstrapState();

export default function App() {
  const [tab, setTab] = useState("word");
  const [learned, setLearned] = useState(() => loadStoredSet(STORAGE_LEARNED));
  const [learnedKanji, setLearnedKanji] = useState(() =>
    loadStoredSet(STORAGE_LEARNED_KANJI)
  );
  const [words, setWords] = useState(bootstrap.words);
  const [situations, setSituations] = useState(bootstrap.situations);
  const [kanjiInfo, setKanjiInfo] = useState(bootstrap.kanjiInfo);

  useEffect(() => {
    let isMounted = true;

    loadSheetData()
      .then((nextState) => {
        if (!isMounted) return;
        setWords(nextState.words);
        setSituations(nextState.situations);
        setKanjiInfo(nextState.kanjiInfo);
      })
      .catch((error) => {
        console.warn("Sheet JSON load failed; using built-in sample data.", error);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    saveStoredSet(STORAGE_LEARNED, learned);
  }, [learned]);

  useEffect(() => {
    saveStoredSet(STORAGE_LEARNED_KANJI, learnedKanji);
  }, [learnedKanji]);

  const handleLearn = useCallback(
    (id) => {
      setLearned((prev) => new Set([...prev, id]));
      const word = words.find((item) => item.id === id);
      if (!word) return;
      setLearnedKanji((prev) => {
        const next = new Set(prev);
        getWordKanji(word).forEach((char) => next.add(normalizeKanjiChar(char)));
        return next;
      });
    },
    [words]
  );

  const handleLearnKanji = useCallback((char) => {
    setLearnedKanji((prev) => new Set([...prev, normalizeKanjiChar(char)]));
  }, []);

  const handleResetProgress = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      !window.confirm("학습 기록을 모두 지울까요?")
    ) {
      return;
    }
    setLearned(new Set());
    setLearnedKanji(new Set());
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_LEARNED);
      window.localStorage.removeItem(STORAGE_LEARNED_KANJI);
    }
  }, []);

  const progress = computeWordProgress(learned, words);

  return (
    <div
      style={{
        height: "100vh",
        background: C.bg,
        color: C.text,
        fontFamily: "'Noto Sans KR', sans-serif",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <style>{`${getGlobalStyles()}`}</style>

      {/* 탑바 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          alignItems: "center",
          gap: 10,
          padding: "0 12px",
          height: 52,
          borderBottom: `1px solid ${C.border}`,
          background: C.panel,
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={handleResetProgress}
          style={{
            border: `1px solid ${C.border}`,
            borderRadius: 999,
            background: "rgba(255,255,255,.72)",
            color: C.textMuted,
            padding: "6px 10px",
            fontSize: 11,
            fontWeight: 700,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          처음부터
        </button>

        <div
          style={{
            display: "flex",
            gap: 5,
            background: C.bg,
            borderRadius: 12,
            padding: 4,
            justifySelf: "center",
          }}
        >
          {[
            ["word", "단어"],
            ["map", "맵"],
            ["test", "테스트"],
            ["gallery", "갤러리"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                padding: "8px 14px",
                borderRadius: 9,
                border: "none",
                cursor: "pointer",
                background: tab === key ? C.brownDark : "transparent",
                color: tab === key ? C.goldLight : C.textMuted,
                fontSize: 14,
                fontWeight: tab === key ? 700 : 400,
                transition: "all .15s",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 2,
          }}
        >
          <div
            style={{
              width: 80,
              height: 3,
              background: C.border,
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${C.brown}, ${C.gold})`,
                transition: "width .5s",
              }}
            />
          </div>
          <span style={{ fontSize: 10, color: C.textMuted }}>
            {learned.size}/{words.length}
          </span>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "hidden" }}>
        {tab === "word" && (
          <WordScreen
            learned={learned}
            learnedKanji={learnedKanji}
            onLearn={handleLearn}
            onLearnKanji={handleLearnKanji}
            words={words}
            situations={situations}
            kanjiInfo={kanjiInfo}
          />
        )}
        {tab === "map" && (
          <MapScreen
            learned={learned}
            learnedKanji={learnedKanji}
            words={words}
            kanjiInfo={kanjiInfo}
          />
        )}
        {tab === "test" && <TestScreen learned={learned} words={words} />}
        {tab === "gallery" && (
          <GalleryScreen
            learned={learned}
            learnedKanji={learnedKanji}
            words={words}
            kanjiInfo={kanjiInfo}
          />
        )}
      </div>
    </div>
  );
}

