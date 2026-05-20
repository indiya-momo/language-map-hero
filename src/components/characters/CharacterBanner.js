import React, { useState } from "react";
import { CHARACTERS } from "../../constants/characters";
import CharacterAvatar from "./CharacterAvatar";

/**
 * Full-width character thumbnail (4:3). Portrait art uses cover + top anchor.
 */
export default function CharacterBanner({
  characterKey,
  className = "",
  style,
}) {
  const character = CHARACTERS[characterKey];
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = character?.image && !imageFailed;

  return (
    <div
      className={`ip-banner ${className}`.trim()}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "4 / 3",
        overflow: "hidden",
        background:
          character?.fallbackBg ||
          "linear-gradient(180deg, rgba(255,250,240,.92) 0%, #f1ead6 100%)",
        ...style,
      }}
    >
      {showImage ? (
        <img
          className="ip-banner__img"
          src={`${process.env.PUBLIC_URL}${character.image}`}
          alt=""
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CharacterAvatar characterKey={characterKey} size={120} />
        </div>
      )}
    </div>
  );
}
