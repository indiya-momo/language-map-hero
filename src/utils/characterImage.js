import { CHARACTERS } from "../constants/characters";

/** Pose id → public path. Add PNGs under public/images/characters/<key>/ */
export const CHARACTER_POSES = {
  momo: {
    default: "/images/characters/momo/cat_momo.png",
    think: "/images/characters/momo/cat_momo.png",
    happy: "/images/characters/momo/cat_momo_happy.png",
    hmm: "/images/characters/momo/cat_momo_hmm.png",
    surprise: "/images/characters/momo/cat_momo_surprise.png",
  },
  podo: {
    default: "/images/characters/podo/dog_podo.png",
  },
  dubu: {
    default: "/images/characters/dubu/capy_dubu.png",
  },
  rue: {
    default: "/images/characters/rue/rabbit_rue.png",
  },
};

export const AUTO_REACTION_POSE_BY_BUCKET = {
  ok: "happy",
  hmm: "hmm",
  new: "surprise",
};

export function publicCharacterSrc(imagePath) {
  const path = String(imagePath || "").trim();
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${process.env.PUBLIC_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Resolve a character image path from an explicit path and/or pose id.
 * Path wins when it starts with `/` or `http`.
 */
export function resolveCharacterImage(characterKey, { image = "", pose = "" } = {}) {
  const explicit = String(image || "").trim();
  if (explicit.startsWith("/") || explicit.startsWith("http")) {
    return explicit;
  }

  const poses = CHARACTER_POSES[characterKey];
  if (explicit && poses?.[explicit]) {
    return poses[explicit];
  }

  const poseKey = String(pose || "").trim().toLowerCase();
  if (poseKey && poses?.[poseKey]) {
    return poses[poseKey];
  }

  return CHARACTERS[characterKey]?.image || poses?.default || "";
}

export function resolveAutoReactionImage(
  situation,
  characterKey,
  bucket,
  fallbackImage = ""
) {
  const bucketKey = String(bucket || "").trim();
  if (!bucketKey) return fallbackImage;

  const imageField = `autoReaction${bucketKey.charAt(0).toUpperCase()}${bucketKey.slice(1)}Image`;
  const poseField = `autoReaction${bucketKey.charAt(0).toUpperCase()}${bucketKey.slice(1)}Pose`;

  return (
    resolveCharacterImage(characterKey, {
      image: situation?.[imageField] || "",
      pose:
        situation?.[poseField] ||
        AUTO_REACTION_POSE_BY_BUCKET[bucketKey] ||
        "",
    }) || fallbackImage
  );
}
