import { C } from "../theme/colors";

export function getGlobalStyles() {
  return `

        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Noto+Sans+KR:wght@400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { height: 100%; }
        .app-root {
          min-height: 100vh;
          min-height: 100dvh;
          padding-bottom: env(safe-area-inset-bottom, 0);
        }
        .app-topbar {
          padding-left: max(10px, env(safe-area-inset-left, 0px));
          padding-right: max(10px, env(safe-area-inset-right, 0px));
        }
          .app-tab {
            min-height: 34px;
          }
        .ip-banner__img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }
        .map-kanji-hud__hint {
          line-height: 1.35;
        }
        .map-grid-shell {
          border-radius: 16px;
        }
        .map-score-panel__formula-list {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 520px) {
          .app-topbar {
            padding-top: 6px;
            padding-bottom: 6px;
            gap: 6px !important;
          }
          .app-topbar-main {
            gap: 5px !important;
          }
          .app-topbar-reset {
            font-size: 9px !important;
            padding: 4px 7px !important;
          }
          .app-tabs {
            padding: 2px !important;
          }
          .app-tab {
            min-height: 32px;
            padding: 6px 2px !important;
            font-size: 11px !important;
          }
          .app-topbar-progress-bar {
            width: 48px !important;
          }
          .map-kanji-hud__row {
            flex-wrap: wrap;
          }
          .map-kanji-hud__back {
            font-size: 12px !important;
            padding: 7px 11px !important;
          }
          .map-kanji-hud__score {
            max-width: none !important;
            flex: 1 1 120px;
            min-width: 100px;
          }
          .map-kanji-hud__score-value {
            font-size: 20px !important;
          }
          .map-kanji-hud__hint {
            font-size: 11px !important;
          }
          .map-screen--kanji {
            padding: 8px 8px 6px !important;
          }
          .map-grid-shell {
            border-radius: 12px;
            min-height: 0 !important;
          }
          .map-score-panel--top {
            margin-bottom: 4px !important;
            max-height: min(40vh, 220px) !important;
          }
          .map-score-panel__reset,
          .map-score-panel__back {
            font-size: 10px !important;
            padding: 5px 9px !important;
          }
          .map-score-panel__total {
            font-size: 24px !important;
          }
          .map-score-panel__main {
            min-height: 64px !important;
          }
          .map-scroll-rail {
            width: 36px !important;
            padding: 6px 4px !important;
          }
          .map-scroll-rail__btn {
            width: 28px !important;
            height: 28px !important;
            font-size: 12px !important;
          }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${C.gray}; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 2px; }
        button:hover { opacity: 0.82; }
        input:focus { border-color: #7a5c2e !important; }
        .situation-screen {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          align-items: start;
          max-width: 520px;
          margin: 0 auto;
          padding-bottom: 28px;
        }
        .situation-back-button {
          border: none;
          background: transparent;
          color: ${C.textMuted};
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          padding: 6px 0;
        }
        .situation-back-row {
          display: flex;
          justify-content: center;
          padding: 6px 0 12px;
        }
        .situation-image-card {
          width: 100%;
          aspect-ratio: 4 / 3;
          min-height: 0;
          max-height: none;
          border-radius: 0 0 22px 22px;
        }
        .auto-episode-screen {
          display: flex;
          flex-direction: column;
          min-height: 0;
        }
        .auto-episode-scroll {
          flex: 0 1 auto;
          min-height: 0;
        }
        .auto-episode-screen .situation-image-card {
          max-height: min(36vh, 260px);
        }
        .auto-episode-screen .situation-scene-character {
          transform: scale(1.35);
        }
        .auto-episode-footer {
          position: sticky;
          bottom: 0;
          z-index: 4;
          flex-shrink: 0;
          padding-top: 10px;
          padding-bottom: 6px;
          background: linear-gradient(
            180deg,
            rgba(245, 243, 238, 0) 0%,
            rgba(245, 243, 238, 0.92) 28%,
            rgba(245, 243, 238, 1) 100%
          );
        }
        .situation-image-placeholder {
          min-height: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: ${C.textMuted};
          padding: 24px;
          text-align: center;
          position: relative;
          z-index: 0;
        }
        .situation-content {
          padding: 0 14px 20px;
          gap: 14px !important;
        }
        .situation-card-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px !important;
        }
        .situation-kanji-grid {
          display: grid !important;
          width: 100%;
          align-items: start;
        }
        .situation-word-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          width: 100%;
        }
        .situation-kanji-cell {
          width: 100%;
        }
        .mahjong-kanji-tile {
          display: flex !important;
          flex-direction: column !important;
          align-items: stretch !important;
          justify-content: flex-start !important;
        }
        .mahjong-kanji-tile__gold {
          flex-shrink: 0 !important;
        }
        .situation-kanji-card--plain {
          width: 100%;
          aspect-ratio: 1 / 1;
          min-height: 0;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .situation-kanji-char {
          font-size: clamp(30px, 9vw, 48px);
        }
        .situation-word-card {
          min-height: 94px;
          padding: 12px 14px;
          overflow: hidden;
        }
        .situation-word-title {
          font-size: 32px;
        }
        @media (min-width: 760px) {
          .situation-screen {
            max-width: 1040px;
            grid-template-columns: minmax(360px, 480px) minmax(360px, 1fr);
            gap: 28px;
            align-items: start;
            padding-bottom: 0;
          }
          .situation-back-row {
            grid-column: 1 / -1;
          }
          .situation-image-card,
          .situation-image-placeholder {
            min-height: 0;
          }
          .situation-content {
            justify-content: flex-start;
            padding: 0 28px 72px 0;
          }
          .situation-word-grid {
            grid-template-columns: repeat(2, minmax(180px, 240px));
          }
          .situation-kanji-card--plain {
            padding: 0;
          }
          .situation-kanji-char {
            font-size: clamp(40px, 4.8vw, 52px);
          }
          .situation-word-card {
            min-height: 140px;
            padding: 18px 20px;
          }
          .situation-word-title {
            font-size: 38px;
          }
        }
        @media (max-width: 420px) {
          .situation-image-card,
          .situation-image-placeholder {
            min-height: 0;
          }
        }
`;
}
