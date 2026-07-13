import React, { useState } from "react";
import { C } from "../../theme/colors";
import CharacterAvatar from "../characters/CharacterAvatar";
import {
  getSeriesSceneCharacterKey,
  getSituationBackground,
  getSituationSeriesMeta,
} from "../../utils/situationSeries";
import {
  publicCharacterSrc,
  resolveCharacterImage,
} from "../../utils/characterImage";
import SituationSceneImage from "./SituationSceneImage";

export default function SituationIntroFlow({ situation, onFinish, onSkip }) {
  const dialogues = situation.dialogues || [];
  const [index, setIndex] = useState(0);
  const meta = getSituationSeriesMeta(situation);
  const sceneCharacterKey = getSeriesSceneCharacterKey(
    meta.seriesId,
    meta.autoCharacterKey
  );
  const background = getSituationBackground(situation);
  const line = dialogues[index];
  const lineCharacterImage = resolveCharacterImage(sceneCharacterKey, {
    image: line?.characterImage || "",
    pose: line?.pose || "default",
  });

  function advance() {
    if (index >= dialogues.length - 1) {
      onFinish();
      return;
    }
    setIndex((i) => i + 1);
  }

  if (!dialogues.length) {
    onFinish();
    return null;
  }

  const showLineCharacter =
    Boolean(line?.characterImage || line?.pose) && Boolean(lineCharacterImage);

  return (
    <div className="situation-intro-flow">
      <SituationSceneImage
        background={background}
        characterKey={sceneCharacterKey}
        characterImage={lineCharacterImage}
      />

      <div
        style={{
          background: C.panel,
          borderRadius: 16,
          padding: "18px 16px",
          border: `1px solid ${C.border}`,
          minHeight: 100,
        }}
      >
        {showLineCharacter && (
          <div style={{ marginBottom: 10 }}>
            <CharacterAvatar
              characterKey={sceneCharacterKey}
              imageSrc={publicCharacterSrc(lineCharacterImage)}
              size={48}
            />
          </div>
        )}
        {line?.ja && (
          <div
            style={{
              fontFamily: "'Noto Serif JP', serif",
              fontSize: 18,
              fontWeight: 800,
              color: C.text,
              lineHeight: 1.5,
            }}
          >
            {line.ja}
          </div>
        )}
        {line?.ko && (
          <div
            style={{
              marginTop: 8,
              fontSize: 14,
              color: C.textMuted,
              lineHeight: 1.5,
            }}
          >
            {line.ko}
          </div>
        )}
        <div
          style={{
            marginTop: 12,
            fontSize: 11,
            color: C.textMuted,
          }}
        >
          {index + 1} / {dialogues.length}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 8,
          marginTop: 14,
        }}
      >
        <button
          type="button"
          onClick={advance}
          style={{
            flex: 1,
            padding: "12px 16px",
            borderRadius: 14,
            border: "none",
            background: C.brownDark,
            color: C.gold,
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          {index >= dialogues.length - 1 ? "장면 보기" : "다음"}
        </button>
        <button
          type="button"
          onClick={onSkip}
          style={{
            padding: "12px 14px",
            borderRadius: 14,
            border: `1px solid ${C.border}`,
            background: "transparent",
            color: C.textMuted,
            cursor: "pointer",
          }}
        >
          건너뛰기
        </button>
      </div>
    </div>
  );
}
