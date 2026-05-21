import React, { useState } from "react";
import { CHARACTERS } from "../../constants/characters";

/** Gray circle with character name inside — no image (prompt / choice bubble). */
export const AVATAR_VARIANT_STATIC_LABEL = "staticLabel";

/** Rounded expression crop for speech-bubble avatar after a choice. */
export const AVATAR_VARIANT_EXPRESSION = "expression";

/** Face-forward zoom inside the expression circle (full-body PNGs). */
const EXPRESSION_FACE_SCALE = 1;
const EXPRESSION_FACE_ORIGIN = "50% 22%";

export default function CharacterAvatar({
  characterKey,
  imageSrc = "",
  variant = "",
  size = 48,
  style,
  className,
}) {
  const character = CHARACTERS[characterKey];
  const [imageFailed, setImageFailed] = useState(false);

  if (!character) return null;

  if (variant === AVATAR_VARIANT_STATIC_LABEL) {
    const label = character.name || "모모";
    return (
      <div
        className={className}
        aria-label={label}
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: "#e7e5e4",
          color: "#78716c",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: Math.max(11, Math.round(size * 0.22)),
          fontWeight: 800,
          letterSpacing: "-0.03em",
          flexShrink: 0,
          boxShadow: "0 4px 12px rgba(40,32,18,0.06)",
          ...style,
        }}
      >
        {label}
      </div>
    );
  }

  if (variant === AVATAR_VARIANT_EXPRESSION) {
    const resolvedSrc = String(imageSrc || "").trim();
    if (!resolvedSrc || imageFailed) {
      return (
        <CharacterAvatar
          characterKey={characterKey}
          variant={AVATAR_VARIANT_STATIC_LABEL}
          size={size}
          style={style}
          className={className}
        />
      );
    }
    return (
      <div
        className={className}
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          overflow: "hidden",
          background: "#e7e5e4",
          flexShrink: 0,
          boxShadow: "0 4px 12px rgba(40,32,18,0.08)",
          ...style,
        }}
      >
        <img
          src={resolvedSrc}
          alt=""
          width={size}
          height={size}
          decoding="async"
          onError={() => setImageFailed(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 12%",
            transform: `scale(${EXPRESSION_FACE_SCALE})`,
            transformOrigin: EXPRESSION_FACE_ORIGIN,
          }}
        />
      </div>
    );
  }

  const resolvedSrc =
    imageSrc ||
    (character.image ? `${process.env.PUBLIC_URL}${character.image}` : "");
  const showImage = resolvedSrc && !imageFailed;

  if (showImage) {
    return (
      <img
        src={resolvedSrc}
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
