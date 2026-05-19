import React, { useState } from "react";
import { C } from "../../theme/colors";

export default function TestScreen({ learned, words }) {
  const learnedWords = words.filter((word) => learned.has(word.id));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);

  if (learnedWords.length === 0) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          color: C.textMuted,
          textAlign: "center",
        }}
      >
        단어카드를 보면 테스트가 열려요.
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
    <div style={{ height: "100%", overflow: "auto", padding: 18 }}>
      <div
        style={{
          maxWidth: 460,
          margin: "0 auto",
          background: C.panel,
          border: `1px solid ${C.border}`,
          borderRadius: 24,
          padding: 20,
          boxShadow: "0 16px 34px rgba(40,32,18,0.12)",
        }}
      >
        <div style={{ color: C.textMuted, fontSize: 12, fontWeight: 800 }}>
          TEST {questionIndex + 1}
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
            color: isCorrect ? C.green : C.textMuted,
            fontWeight: 800,
            textAlign: "center",
          }}
        >
          {isAnswered
            ? isCorrect
              ? "정답! MAP 조각이 더 선명해졌어요."
              : `정답은 ${question.meaning}`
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
        <div style={{ textAlign: "center", color: C.textMuted, fontSize: 12, marginTop: 10 }}>
          맞힌 문제 {correctCount}개 · 학습 단어 {learnedWords.length}개
        </div>
      </div>
    </div>
  );
}
