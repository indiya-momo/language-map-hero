import React from "react";
import { C } from "../../theme/colors";

// 맵 탭 목업 화면.
// '일본어 탐험 지도' 게임은 아직 구현 전이라, 제목만 남기고 '구현중입니다' 안내만 보여준다.
// 게임 로직/데이터에 의존하지 않는 완전한 정적 화면이다.
export default function MapMockupScreen() {
  return (
    <div
      style={{
        height: "100%",
        overflowY: "auto",
        padding: 16,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: 520,
          margin: "0 auto",
          borderRadius: 18,
          border: `1px solid ${C.border}`,
          background:
            "radial-gradient(circle at 18% 18%, rgba(158,190,138,.34), transparent 28%), radial-gradient(circle at 78% 28%, rgba(226,185,132,.34), transparent 26%), #f7f1df",
          boxShadow: "0 18px 42px rgba(70,54,30,0.12)",
          overflow: "hidden",
        }}
      >
        {/* 제목만 유지 */}
        <div style={{ padding: "16px 18px 12px" }}>
          <div style={{ color: C.gold, fontWeight: 900, fontSize: 17 }}>
            일본어 탐험 지도
          </div>
        </div>

        {/* 나머지는 막고 안내 문구만 */}
        <div
          style={{
            margin: "0 14px 16px",
            padding: "40px 20px",
            borderRadius: 14,
            border: `1px dashed ${C.border}`,
            background: "rgba(255,255,255,.55)",
            textAlign: "center",
            color: C.textMuted,
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          구현중입니다
        </div>
      </div>
    </div>
  );
}
