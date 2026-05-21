import React, { useMemo, useState } from "react";
import { C } from "../../theme/colors";
import CharacterAvatar, {
  AVATAR_VARIANT_EXPRESSION,
  AVATAR_VARIANT_STATIC_LABEL,
} from "../characters/CharacterAvatar";
import { publicCharacterSrc } from "../../utils/characterImage";
import {
  fillAutoPrompt,
  getAutoEpisodeChoiceWords,
  getAutoEpisodePromptLabels,
  pickAutoReaction,
} from "../../constants/autoEpisode";
import {
  getSeriesSceneCharacterKey,
  getSituationBackground,
  getSituationSeriesMeta,
  SITUATION_OVERRIDES,
} from "../../utils/situationSeries";
import {
  resolveAutoReactionImage,
  resolveCharacterImage,
} from "../../utils/characterImage";
import SituationSceneLists from "./SituationSceneLists";
import SituationSceneImage from "./SituationSceneImage";

const BUBBLE_AVATAR_STATIC_PX = 56;
const BUBBLE_AVATAR_EXPRESSION_PX = 84;

function SpeechBubble({
  linesJa,
  linesKo,
  characterKey,
  expressionImage = "",
}) {
  const useExpression = Boolean(String(expressionImage || "").trim());
  const avatarPx = useExpression
    ? BUBBLE_AVATAR_EXPRESSION_PX
    : BUBBLE_AVATAR_STATIC_PX;

  return (
    <div
      style={{
        display: "flex",
        alignItems: useExpression ? "flex-start" : "center",
        gap: 12,
        marginTop: 14,
      }}
    >
      <div style={{ flexShrink: 0, width: avatarPx }}>
        <CharacterAvatar
          key={useExpression ? expressionImage : "static"}
          characterKey={characterKey}
          variant={
            useExpression
              ? AVATAR_VARIANT_EXPRESSION
              : AVATAR_VARIANT_STATIC_LABEL
          }
          imageSrc={useExpression ? publicCharacterSrc(expressionImage) : ""}
          size={avatarPx}
        />
      </div>
      <div
        style={{
          flex: 1,
          position: "relative",
          background: C.panel,
          border: `1.5px solid ${C.textMuted}66`,
          borderRadius: 18,
          padding: "14px 16px",
          boxShadow: "0 6px 16px rgba(40,32,18,0.08)",
        }}
      >
        {linesJa.map((line) => (
          <div
            key={line}
            style={{
              fontFamily: "'Noto Serif JP', serif",
              fontSize: 16,
              fontWeight: 800,
              color: C.text,
              lineHeight: 1.45,
            }}
          >
            {line}
          </div>
        ))}
        {linesKo.map((line) => (
          <div
            key={line}
            style={{
              marginTop: linesJa.length ? 6 : 0,
              fontSize: 13,
              color: C.textMuted,
              lineHeight: 1.45,
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AutoEpisodeFlow({
  situation,
  words,
  learned,
  learnedKanji,
  onLearn,
  onComplete,
  onWordClick,
  onKanjiClick,
  onBackToEpisodes,
  onNextEpisode,
  hasNextEpisode,
}) {
  const meta = getSituationSeriesMeta(situation);
  const override = SITUATION_OVERRIDES[situation.id] || {};
  const background = getSituationBackground(situation);
  const sceneCharacterKey = getSeriesSceneCharacterKey(
    meta.seriesId,
    meta.autoCharacterKey
  );

  const sceneCharacterImage = resolveCharacterImage(sceneCharacterKey, {
    image: situation.sceneCharacterImage || "",
    pose: situation.sceneCharacterPose || override.sceneCharacterPose || "default",
  });
  const promptCharacterImage = resolveCharacterImage(sceneCharacterKey, {
    image: situation.autoPromptCharacterImage || "",
    pose:
      situation.autoPromptPose ||
      override.autoPromptPose ||
      "think",
  });
  const sceneWords = useMemo(
    () =>
      (situation.wordIds || [])
        .map((id) => words.find((w) => w.id === id))
        .filter(Boolean),
    [situation.wordIds, words]
  );

  const [step, setStep] = useState("prompt");
  const [reaction, setReaction] = useState(null);
  const [pickedWord, setPickedWord] = useState(null);

  const choiceWords = useMemo(
    () => getAutoEpisodeChoiceWords(sceneWords),
    [sceneWords]
  );

  const promptLabels = useMemo(
    () => getAutoEpisodePromptLabels(situation, sceneWords),
    [situation, sceneWords]
  );

  const promptJa = fillAutoPrompt(meta.autoPromptJa, promptLabels);
  const promptKo = fillAutoPrompt(meta.autoPromptKo, promptLabels);

  function handlePick(word) {
    const wasLearned = learned.has(word.id);
    onLearn(word.id);
    setPickedWord(word);
    setReaction(pickAutoReaction({ wasLearned, situation }));
    onComplete();
    setStep("summary");
  }

  const showExitLink = step === "prompt" || step === "choice";

  const showSceneCharacter = step === "prompt";

  const reactionExpressionImage =
    step === "summary" && reaction
      ? resolveAutoReactionImage(
          situation,
          sceneCharacterKey,
          reaction.bucket,
          promptCharacterImage || sceneCharacterImage
        )
      : "";

  const activeSceneImage = showSceneCharacter
    ? promptCharacterImage || sceneCharacterImage
    : "";

  return (
    <div className="auto-episode-screen">
      <SituationSceneImage
        key={`scene-${step}-${reaction?.bucket ?? "idle"}`}
        background={background}
        characterKey={sceneCharacterKey}
        characterImage={activeSceneImage}
        showCharacter={showSceneCharacter}
      />

      {step === "prompt" && (
        <>
          <SpeechBubble
            characterKey={sceneCharacterKey}
            linesJa={[promptJa]}
            linesKo={[promptKo]}
          />
          <button
            type="button"
            onClick={() => setStep("choice")}
            style={{
              marginTop: 16,
              width: "100%",
              padding: "12px 16px",
              borderRadius: 14,
              border: "none",
              background: C.brownDark,
              color: C.gold,
              fontWeight: 800,
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            골라보기
          </button>
        </>
      )}

      {step === "choice" && (
        <>
          <SpeechBubble
            characterKey={sceneCharacterKey}
            linesJa={[promptJa]}
            linesKo={[promptKo]}
          />
          <div
            style={{
              marginTop: 10,
              color: C.gold,
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            뭐가 좋을까?
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginTop: 10,
            }}
          >
            {choiceWords.map((w) => {
              const isLearned = learned.has(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => handlePick(w)}
                  style={{
                    textAlign: "left",
                    padding: "12px 14px",
                    borderRadius: 14,
                    border: "none",
                    background: isLearned ? C.brownDark : C.panel,
                    color: isLearned ? C.gold : C.text,
                    cursor: "pointer",
                    boxShadow: "0 8px 18px rgba(40,32,18,0.08)",
                    fontSize: 16,
                    fontWeight: 700,
                    lineHeight: 1.35,
                  }}
                >
                  {w.word}
                </button>
              );
            })}
          </div>
        </>
      )}

      {step === "summary" && reaction && (
        <>
          <SpeechBubble
            characterKey={sceneCharacterKey}
            expressionImage={reactionExpressionImage}
            linesJa={[reaction.ja]}
            linesKo={[reaction.ko]}
          />
          {pickedWord && (
            <div
              style={{
                marginTop: 10,
                fontSize: 12,
                color: C.textMuted,
              }}
            >
              「{pickedWord.word}」 기록됨
            </div>
          )}
          <SituationSceneLists
            situation={situation}
            words={words}
            learned={learned}
            learnedKanji={learnedKanji}
            onWordClick={onWordClick}
            onKanjiClick={onKanjiClick}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginTop: 20,
            }}
          >
            {hasNextEpisode && (
              <button
                type="button"
                onClick={onNextEpisode}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  border: "none",
                  background: C.brownDark,
                  color: C.gold,
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                다음 화 →
              </button>
            )}
            <button
              type="button"
              onClick={onBackToEpisodes}
              style={{
                padding: "11px 14px",
                borderRadius: 12,
                border: `1px solid ${C.border}`,
                background: "transparent",
                color: C.textMuted,
                cursor: "pointer",
              }}
            >
              ← 에피소드 목록
            </button>
          </div>
        </>
      )}

      {showExitLink && (
        <div style={{ marginTop: 14, textAlign: "center" }}>
          <button
            type="button"
            onClick={onBackToEpisodes}
            style={{
              background: "transparent",
              border: "none",
              color: C.textMuted,
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            ← 나가기
          </button>
        </div>
      )}
    </div>
  );
}
