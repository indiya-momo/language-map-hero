import React, { useState } from "react";
import { C } from "../../theme/colors";
import CharacterBanner from "../characters/CharacterBanner";

function LevelButton({ active, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        border: `2px solid ${active ? C.brownDark : C.border}`,
        borderRadius: 14,
        background: active ? C.brownDark : "rgba(255,255,255,.82)",
        color: active ? C.goldLight : C.textMuted,
        padding: "12px 10px",
        fontSize: 14,
        fontWeight: 900,
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

function ConfirmThumbnail() {
  return (
    <CharacterBanner
      characterKey="dubu"
      className="confirm-screen__thumb"
      style={{
        borderRadius: 24,
        marginBottom: 14,
        border: `1px solid ${C.border}`,
        boxShadow: "0 16px 34px rgba(40,32,18,0.10)",
      }}
    />
  );
}

function Lv1Quiz({ learnedWords, words }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);

  if (learnedWords.length === 0) {
    return (
      <div
        style={{
          background: C.panel,
          border: `1px solid ${C.border}`,
          borderRadius: 24,
          padding: 24,
          textAlign: "center",
          color: C.textMuted,
          fontSize: 14,
          lineHeight: 1.55,
        }}
      >
        단어카드를 보면 LV1 확인을 시작할 수 있어요.
      </div>
    );
  }

  const question = learnedWords[questionIndex % learnedWords.length];
  const distractors = words
    .filter((word) => word.id !== question.id)
    .slice(questionIndex, questionIndex + 3);
  const options = [question, ...distractors]
    .slice(0, 4)
    .sort((a, b) => a.id.localeCompare(b.id));
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.id;

  return (
    <div
      style={{
        background: C.panel,
        border: `1px solid ${C.border}`,
        borderRadius: 24,
        padding: 20,
        boxShadow: "0 16px 34px rgba(40,32,18,0.12)",
      }}
    >
      <div style={{ color: C.textMuted, fontSize: 12, fontWeight: 800 }}>
        LV1 · 확인 {questionIndex + 1}
      </div>
      <div
        style={{
          marginTop: 18,
          textAlign: "center",
          color: C.gold,
          fontFamily: "'Noto Serif JP', serif",
          fontSize: 54,
          fontWeight: 900,
          lineHeight: 1.1,
        }}
      >
        {question.word}
      </div>
      <div
        style={{
          textAlign: "center",
          color: C.textMuted,
          fontSize: 16,
          marginTop: 8,
          fontFamily: "'Noto Sans JP','Noto Sans KR',sans-serif",
        }}
      >
        {question.reading}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
          marginTop: 24,
        }}
      >
        {options.map((option) => {
          const chosen = selectedAnswer === option.id;
          const correct = option.id === question.id;
          return (
            <button
              key={option.id}
              type="button"
              disabled={isAnswered}
              onClick={() => {
                setSelectedAnswer(option.id);
                if (correct) setCorrectCount((count) => count + 1);
              }}
              style={{
                minHeight: 68,
                borderRadius: 16,
                border: `2px solid ${
                  isAnswered && correct
                    ? C.green
                    : chosen
                      ? C.onColor
                      : C.border
                }`,
                background:
                  isAnswered && correct
                    ? "#edf6ed"
                    : chosen
                      ? "#fff0f0"
                      : "#fff",
                color: C.text,
                fontSize: 16,
                fontWeight: 800,
                cursor: isAnswered ? "default" : "pointer",
              }}
            >
              {option.meaning}
            </button>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 18,
          minHeight: 28,
          color: isAnswered ? (isCorrect ? C.green : C.textMuted) : C.textMuted,
          fontWeight: 800,
          textAlign: "center",
        }}
      >
        {isAnswered
          ? isCorrect
            ? "정답! 기억하고 있었네."
            : `정답은 ${question.meaning}. 천천히 다시 보면 돼요.`
          : "뜻을 골라보세요"}
      </div>
      <button
        type="button"
        onClick={() => {
          setQuestionIndex((index) => index + 1);
          setSelectedAnswer(null);
        }}
        style={{
          width: "100%",
          marginTop: 12,
          border: "none",
          borderRadius: 16,
          background: C.brownDark,
          color: C.goldLight,
          padding: "14px 16px",
          fontSize: 15,
          fontWeight: 900,
          cursor: "pointer",
        }}
      >
        다음 문제
      </button>
      <div
        style={{
          textAlign: "center",
          color: C.textMuted,
          fontSize: 12,
          marginTop: 10,
        }}
      >
        맞힌 문제 {correctCount}개 · 학습 단어 {learnedWords.length}개
      </div>
    </div>
  );
}

function Lv2Placeholder({ learnedWords }) {
  return (
    <div
      style={{
        background: C.panel,
        border: `1px solid ${C.border}`,
        borderRadius: 24,
        padding: 24,
        textAlign: "center",
        color: C.textMuted,
        fontSize: 14,
        lineHeight: 1.55,
      }}
    >
      <div style={{ color: C.gold, fontWeight: 900, marginBottom: 8 }}>LV2</div>
      {learnedWords.length === 0
        ? "단어를 더 배운 뒤 LV2 확인을 열 수 있어요."
        : "LV2 확인은 준비 중이에요."}
    </div>
  );
}

export default function TestScreen({ learned, words }) {
  const [level, setLevel] = useState("lv1");
  const learnedWords = words.filter((word) => learned.has(word.id));

  return (
    <div className="confirm-screen" style={{ height: "100%", overflow: "auto", padding: 18 }}>
      <div style={{ maxWidth: 460, margin: "0 auto" }}>
        <ConfirmThumbnail />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 8,
            marginBottom: 14,
          }}
        >
          <LevelButton
            label="LV1"
            active={level === "lv1"}
            onClick={() => setLevel("lv1")}
          />
          <LevelButton
            label="LV2"
            active={level === "lv2"}
            onClick={() => setLevel("lv2")}
          />
        </div>

        {level === "lv1" ? (
          <Lv1Quiz learnedWords={learnedWords} words={words} />
        ) : (
          <Lv2Placeholder learnedWords={learnedWords} />
        )}
      </div>
    </div>
  );
}
