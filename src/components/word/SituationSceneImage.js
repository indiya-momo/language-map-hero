import React, { useEffect, useState } from "react";
import { C } from "../../theme/colors";
import { CHARACTERS } from "../../constants/characters";
import {
  CHARACTER_POSES,
  publicCharacterSrc,
} from "../../utils/characterImage";
import CharacterAvatar from "../characters/CharacterAvatar";

/**
 * Situation background with IP standing in the aisle (conbini: Momo).
 * No image → title only (e.g. 지도2).
 */
export default function SituationSceneImage({
  background,
  title = "",
  characterKey = "momo",
  characterImage = "",
  showCharacter = true,
  characterSide = "right",
  className = "",
}) {
  const character = CHARACTERS[characterKey];
  const [bgFailed, setBgFailed] = useState(false);
  const [charFailed, setCharFailed] = useState(false);
  const hasBackground = Boolean(background) && !bgFailed;
  const defaultSceneSrc = publicCharacterSrc(
    CHARACTER_POSES[characterKey]?.default || character?.image || ""
  );
  const requestedSceneSrc =
    showCharacter && hasBackground
      ? publicCharacterSrc(characterImage || character?.image || "")
      : "";
  const [activeSceneSrc, setActiveSceneSrc] = useState(requestedSceneSrc);

  useEffect(() => {
    setActiveSceneSrc(requestedSceneSrc);
    setCharFailed(false);
  }, [requestedSceneSrc]);

  function handleCharacterImageError() {
    if (
      activeSceneSrc &&
      defaultSceneSrc &&
      activeSceneSrc !== defaultSceneSrc
    ) {
      setActiveSceneSrc(defaultSceneSrc);
      return;
    }
    setCharFailed(true);
  }

  return (
    <div
      className={`situation-image-card ${className}`.trim()}
      style={{
        overflow: "hidden",
        position: "relative",
        boxShadow: "0 16px 34px rgba(40,32,18,0.16)",
        marginBottom: 12,
        minHeight: hasBackground ? undefined : 160,
        background: C.illoBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {hasBackground ? (
        <img
          src={background}
          alt=""
          onError={() => setBgFailed(true)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
      ) : (
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: C.gold,
            zIndex: 1,
          }}
        >
          {title || "상황"}
        </div>
      )}
      {hasBackground && showCharacter && character && (
        <div
          className="situation-scene-character"
          aria-hidden
          style={{
            position: "absolute",
            ...(characterSide === "left"
              ? { left: "6%", right: "auto" }
              : { right: "4%", left: "auto" }),
            bottom: 0,
            width: "38%",
            height: "88%",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            zIndex: 2,
            pointerEvents: "none",
            transform: "scale(1.8)",
            transformOrigin: "bottom center",
          }}
        >
          {activeSceneSrc && !charFailed ? (
            <img
              src={activeSceneSrc}
              alt=""
              onError={handleCharacterImageError}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                objectPosition: "bottom center",
                filter: "drop-shadow(0 8px 16px rgba(40,32,18,0.25))",
              }}
            />
          ) : (
            <CharacterAvatar characterKey={characterKey} size={120} />
          )}
        </div>
      )}
    </div>
  );
}
