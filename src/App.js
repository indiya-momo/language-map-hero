import React, { useCallback, useEffect, useState } from "react";
import { C } from "./theme/colors";
import { getWordKanji, normalizeKanjiChar } from "./utils/content";
import {
  STORAGE_LEARNED,
  STORAGE_LEARNED_KANJI,
  STORAGE_ACTIVE_DAYS,
  loadStoredSet,
  recordActiveDay,
  saveStoredSet,
} from "./utils/progressStorage";
import { clearKanjiMapPan } from "./utils/kanjiMapPanStorage";
import { clearTileLayout } from "./utils/kanjiMapTileStorage";
import { clearMapPlayState } from "./utils/mapPlayStorage";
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
  const [kanjiMapPlayActive, setKanjiMapPlayActive] = useState(false);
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
      recordActiveDay();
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
    recordActiveDay();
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
      window.localStorage.removeItem(STORAGE_ACTIVE_DAYS);
      clearKanjiMapPan();
      clearTileLayout();
      clearMapPlayState();
    }
  }, []);

  const progress = computeWordProgress(learned, words);

  return (
    <div
      className="app-root"
      style={{
        height: "100%",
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
        className="app-topbar"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "6px 12px",
          background: C.panel,
          flexShrink: 0,
        }}
      >
        <div
          className="app-topbar-main"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            flex: 1,
            minWidth: 0,
          }}
        >
          {!(tab === "map" && kanjiMapPlayActive) && (
            <button
              type="button"
              className="app-topbar-reset"
              onClick={handleResetProgress}
              style={{
                border: `1px solid ${C.border}`,
                borderRadius: 999,
                background: "rgba(255,255,255,.72)",
                color: C.textMuted,
                padding: "5px 9px",
                fontSize: 10,
                fontWeight: 700,
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              처음부터
            </button>
          )}

          <div
            className="app-tabs"
            style={{
              display: "flex",
              gap: 3,
              background: C.bg,
              borderRadius: 10,
              padding: 3,
              flex: 1,
              minWidth: 0,
            }}
          >
            {[
              ["word", "단어"],
              ["map", "맵"],
              ["test", "확인"],
              ["gallery", "갤러리"],
            ].map(([key, label]) => (
              <button
                key={key}
                className="app-tab"
                onClick={() => setTab(key)}
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: "7px 6px",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  background: tab === key ? C.brownDark : "transparent",
                  color: tab === key ? C.goldLight : C.textMuted,
                  fontSize: 13,
                  fontWeight: tab === key ? 700 : 400,
                  transition: "all .15s",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="app-topbar-progress"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            flexShrink: 0,
          }}
        >
          <div
            className="app-topbar-progress-bar"
            style={{
              width: 56,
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
          <span style={{ fontSize: 10, color: C.textMuted, whiteSpace: "nowrap" }}>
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
            onKanjiMapActiveChange={setKanjiMapPlayActive}
          />
        )}
        {tab === "test" && <TestScreen learned={learned} words={words} />}
        {tab === "gallery" && (
          <GalleryScreen
            learned={learned}
            learnedKanji={learnedKanji}
            words={words}
          />
        )}
      </div>
    </div>
  );
}

