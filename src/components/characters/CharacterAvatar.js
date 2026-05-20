import React, { useState } from "react";
import { CHARACTERS } from "../../constants/characters";

export default function CharacterAvatar({
  characterKey,
  size = 48,
  style,
  className,
}) {
  const character = CHARACTERS[characterKey];
  const [imageFailed, setImageFailed] = useState(false);

  if (!character) return null;

  const showImage = character.image && !imageFailed;

  if (showImage) {
    return (
      <img
        src={`${process.env.PUBLIC_URL}${character.image}`}
        alt={character.name}
        className={className}
        width={size}
        height={size}
        decoding="async"
        onError={() => setImageFailed(true)}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          flexShrink: 0,
          ...style,
        }}
      />
    );
  }

  return (
    <div
      className={className}
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: character.fallbackBg,
        color: character.fallbackColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: Math.max(11, Math.round(size * 0.38)),
        fontWeight: 900,
        flexShrink: 0,
        boxShadow: "0 4px 12px rgba(40,32,18,0.08)",
        ...style,
      }}
    >
      {character.initial}
    </div>
  );
}
