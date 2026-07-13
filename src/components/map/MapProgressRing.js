import React from "react";
import { C } from "../../theme/colors";

export default function MapProgressRing({
  learned,
  total,
  color = C.gold,
  size = 86,
  label,
}) {
  const progress = total > 0 ? Math.round((learned / total) * 100) : 0;
  const innerSize = Math.round(size * 0.67);

  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          margin: "0 auto",
          width: size,
          height: size,
          borderRadius: "50%",
          background: `conic-gradient(${color} ${progress * 3.6}deg, rgba(255,255,255,.62) 0deg)`,
          border: `1px solid ${color}22`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "inset 0 0 0 7px rgba(255,255,255,.62)",
        }}
      >
        <div
          style={{
            width: innerSize,
            height: innerSize,
            borderRadius: "50%",
            background: "rgba(255,255,255,.82)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: C.text,
            fontWeight: 900,
            lineHeight: 1.05,
          }}
        >
          <span style={{ fontSize: size >= 86 ? 17 : 15 }}>{learned}</span>
          <span style={{ fontSize: 10, color: C.textMuted }}>/ {total}</span>
        </div>
      </div>
      {label && (
        <div style={{ color: C.textMuted, fontSize: 11, marginTop: 6 }}>
          {label}
        </div>
      )}
    </div>
  );
}
