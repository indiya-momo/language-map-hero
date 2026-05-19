export const MAP_CATEGORY_STYLES = {
  편의점: {
    label: "편의점",
    ja: "コンビニ",
    color: "#c49a3a",
    bg: "rgba(240, 220, 168, 0.34)",
  },
  교통: {
    label: "교통",
    ja: "駅・交通",
    color: "#5f7fb8",
    bg: "rgba(184, 207, 240, 0.28)",
  },
  음식: {
    label: "음식",
    ja: "食べ物",
    color: "#b57a48",
    bg: "rgba(239, 202, 170, 0.28)",
  },
  여행: {
    label: "여행",
    ja: "旅行",
    color: "#6f9f7a",
    bg: "rgba(194, 226, 196, 0.26)",
  },
  기타: {
    label: "기타",
    ja: "その他",
    color: "#8a8472",
    bg: "rgba(210, 206, 194, 0.26)",
  },
};

export function getMapCategory(word) {
  const tags = word.tags || [];
  return tags[0] || "기타";
}


