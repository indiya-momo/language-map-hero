# Curriculum Spine

Design document for **when each kanji and word is introduced for the first time**. The app does not read this file directly. Use it with `kanji_inventory` and `word_inventory` so AI and Rosa pick consistent stages.

## Why this exists

- **Difficulty** is controlled by *first appearance*, not by making every stage feel like a fresh lesson.
- **Review** is explicit: the same kanji or word can appear again in a later stage without being taught as new.
- **New content** later (편의점 4, 오니기리, etc.) stays aligned with what learners already met.

Progress unlock (episode cleared) and curriculum (debut stage) are separate:

- Unlock: previous episode **one play complete** (`language-map-episode-done`).
- Debut: planned in inventory (`debut_*` columns).

## Stage naming

**Inventory only needs `debut_situation_id`.** Series and episode live on the `situations` row (for the app UI).

| Label | `debut_situation_id` |
|-------|----------------------|
| 편의점 1 | `conbini_drinks` |
| 편의점 2 (오니기리) | `conbini_onigiri` |
| 편의점 3 (샌드위치) | `conbini_sandwich` |
| 편의점 4 | `conbini_cashier` |
| 역 1 | `station_wayfinding` |
| 길 1 | `michi_step` |

## Word roles (`word_role` in `word_inventory`)

| Value | Meaning |
|-------|---------|
| `new` | First time this **word** is a main learning target in that stage. |
| `review` | Word (or its kanji) was introduced earlier; practice only. |
| `stretch` | Optional harder item; still travel-useful. Use sparingly. |

## Kanji debut rule

- Each **han character** has exactly one planned first stage: `debut_situation_id`.
- If a later stage uses the same kanji again, words may be `review` even when the scene is new (e.g. 肉 in sandwich after onigiri).

## Planned spine (편의점 — shipped)

### 편의점 1 — 음료 (`conbini_drinks`, intro)

| Kind | Item | Debut | Notes |
|------|------|-------|-------|
| Kanji (new) | 水, 茶, 牛, 乳 | conbini:1 | |
| Word (new) | お水, お茶, 牛乳, 緑茶, … | conbini:1 | See `word_inventory` / `conbini_drinks` selectables |

### 편의점 2 — 샌드위치 (`conbini_sandwich`, auto)

| Kind | Item | Debut | Notes |
|------|------|-------|-------|
| Kanji (new) | 海, 老, 玉, 子 | conbini:2 | |
| Word (new) | 海老, 玉子, ハム, … | conbini:2 | |
| Kanji (review) | — | — | None required in v1 set |
| Word (review) | — | — | Add when a kanji/word repeats from ep1 |

### 편의점 3 — 계산 (`conbini_cashier`, event)

| Kind | Item | Debut | Notes |
|------|------|-------|-------|
| Kanji (new) | 一, 二, 三, 十, 百, 合, 計, 願 | conbini:3 | |
| Word (new) | IC카드, 計算, 合計, … | conbini:3 | |

## Planned spine (example — not shipped yet)

Use this pattern when adding 오니기리 / more 편의점 stages:

### 편의점 2 — 오니기리 (`conbini_onigiri`)

| Kind | Item | Debut | Notes |
|------|------|-------|-------|
| Kanji (new) | 飯, 米, 肉, … | conbini:2 | Adjust episode numbers when inserted |
| Word (new) | おにぎり, ご飯, 肉, おいしい | conbini:2 | |
| Word (review) | 肉 | conbini:2 | If 肉 debuted in an earlier stage, set `word_role=review` |

### 편의점 2-alt B — 샌드위치 (current `conbini_sandwich`)

| Kind | Item | Debut | Notes |
|------|------|-------|-------|
| Kanji (new) | 海, 老, 玉, 子 | conbini:2 | Current app |
| Word (new) | チーズ, レタス, … | conbini:2 | |
| Kanji (review) | 肉 | earlier stage | Only after 肉 has a debut |
| Word (review) | 肉 | earlier stage | `word_role=review` |

## Operating rules

1. **Plan** debut in this doc (short table per stage).
2. **Copy** into inventory: `debut_situation_id` (+ `word_role` on words).
3. **Draft** situation: filter inventory where `debut_situation_id` = this situation id.
4. **Confirm** → app sheets `situations`, `words`, `kanji`; set inventory `status=used`.
5. **Do not** teach the same kanji as “new” in two stages; use `review` on words or a short mention only.

## AI / human checklist per new stage

- [ ] Every **new** kanji in the stage has `debut_situation_id` = this situation and no earlier debut in inventory.
- [ ] Every **review** word/kanji has debut in an earlier stage.
- [ ] At most 4–8 **new** words per stage; reviews extra are OK but keep the auto choice list readable.
- [ ] `reading_part_*` planned for multi-kanji **new** words (see `docs/sheet-schema.md`).
- [ ] `situations` row has `series_id`, `episode`, `presentation` (app only; not on inventory).

## Related docs

- `docs/inventory-framework.md` — column definitions
- `docs/sheet-schema.md` — app `situations` / `words` / `kanji`
- `docs/ai-content-prompt.md` — generation prompt
