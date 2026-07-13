import React from "react";
import { C } from "../../theme/colors";

export default function MapKanjiHud({
  score = 0,
  hideScore = false,
  onBack,
  backLabel = "← 구역 맵",
  title,
  hint,
}) {
  return (
    <div
      style={{
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: "0 0 10px",
      }}
    >
      <div
        className="map-kanji-hud__row"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <button
          type="button"
          onClick={onBack}
          className="situation-back-button map-kanji-hud__back"
          style={{
            border: `1px solid ${C.border}`,
            borderRadius: 999,
            background: "rgba(255,255,255,.88)",
            color: C.text,
            padding: "8px 14px",
            fontSize: 13,
            fontWeight: 800,
            cursor: "pointer",
            boxShadow: "0 6px 16px rgba(70,54,30,0.08)",
          }}
        >
          {backLabel}
        </button>

        {!hideScore && (
        <div
          className="map-kanji-hud__score"
          style={{
            flex: 1,
            maxWidth: 200,
            borderRadius: 16,
            border: `1px solid ${C.gold}55`,
            background:
              "linear-gradient(135deg, rgba(255,252,245,.95), rgba(245,232,200,.92))",
            boxShadow: "0 8px 20px rgba(70,54,30,0.10)",
            padding: "10px 14px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 10,
              fontWeight: 800,
              color: C.textMuted,
              letterSpacing: "0.06em",
            }}
          >
            점수
          </div>
          <div
            className="map-kanji-hud__score-value"
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: C.gold,
              lineHeight: 1.1,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {score.toLocaleString()}
          </div>
        </div>
        )}
      </div>

      {(title || hint) && (
        <div style={{ textAlign: "center" }}>
          {title && (
            <div style={{ fontSize: 15, fontWeight: 900, color: C.gold }}>
              {title}
            </div>
          )}
          {hint && (
            <div
              className="map-kanji-hud__hint"
              style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}
            >
              {hint}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
