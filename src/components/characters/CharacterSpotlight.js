import React from "react";
import { C } from "../../theme/colors";
import { CHARACTERS } from "../../constants/characters";
import CharacterAvatar from "./CharacterAvatar";

export default function CharacterSpotlight({
  characterKey,
  message,
  compact = false,
  align = "center",
}) {
  const character = CHARACTERS[characterKey];
  if (!character) return null;

  const text = message || character.line;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: compact ? "row" : "column",
        alignItems: align,
        justifyContent: align,
        gap: compact ? 12 : 10,
        textAlign: align === "center" ? "center" : "left",
      }}
    >
      <CharacterAvatar characterKey={characterKey} size={compact ? 52 : 72} />
      <div style={{ maxWidth: compact ? 280 : 320 }}>
        <div
          style={{
            color: C.gold,
            fontSize: compact ? 13 : 14,
            fontWeight: 900,
            marginBottom: 4,
          }}
        >
          {character.name}
        </div>
        <div
          style={{
            color: C.textMuted,
            fontSize: compact ? 13 : 14,
            lineHeight: 1.5,
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
}
