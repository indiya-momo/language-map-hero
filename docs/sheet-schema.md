# Language Map Sheet Schema

This document is the working column contract for Google Sheets content. Keep column names exactly as written so the app can import rows without extra mapping.

Inventory sheets are defined separately in `docs/inventory-framework.md`. First appearance = `debut_situation_id` only (+ `word_role` on words). Stage planning: `docs/curriculum-spine.md`. Use the app sheets below for confirmed content only.

## situations

One row is one situation card. A situation is the entry point for exploration.

Required columns:

- `id`: Stable situation id, for example `conbini_drinks`.
- `title_ko`: Korean title shown in the gallery.
- `title_ja`: Japanese title shown under the Korean title.
- `description`: Optional internal note.
- `series_id`: Series group id, for example `conbini` (편의점편).
- `series_title_ko`: Series label in the series list, for example `편의점`.
- `episode`: Episode number within the series, starting at `1`.
- `presentation`: `intro` (first full scene), `auto` (shared background + choice mini-game), or `event` (mid-series fixed scene).
- `series_background`: Shared image for `auto` episodes, for example `/images/situations/conbini_cat.png`.
- `auto_character_id`: Character for auto episodes, for example `rabbit_rue`.
- `auto_prompt_ja` / `auto_prompt_ko`: **시트·기획용** (에피소드 맥락 메모). Placeholders `{label}` / `{label_ko}` = **selectable_1** `word` / `meaning`. **앱 prompt 화면에는 표시하지 않음** (단어 탭 기준선 `61e696a`: 나레이션은 캐릭터 **이름만**). Optional `auto_prompt_label` = same intent as `{label}` for writers.
- `scene_character_image` / `scene_character_pose`: Character **in the illustration** (aisle / scene), left side. Shown on prompt + choice steps. Pose ids for Momo: `default`, `think`, `happy`, `hmm`, `surprise` → `/images/characters/momo/cat_momo_<pose>.png` (missing file → `default`).
- `auto_prompt_character_image` / `auto_prompt_pose`: **Reserved** — not used on the prompt step in the current app; scene sprite uses `scene_character_*` only.
- `auto_reaction_ok_image` / `auto_reaction_ok_pose`, `auto_reaction_hmm_image` / `auto_reaction_hmm_pose`, `auto_reaction_new_image` / `auto_reaction_new_pose`: **Speech-bubble expression** after the player picks a word (pose id or image path). Defaults if blank: ok → `happy`, hmm → `hmm`, new → `surprise`.
- `auto_reaction_ok_ja_1` … `auto_reaction_ok_ko_3`, `auto_reaction_hmm_ja_1` … `auto_reaction_hmm_ko_3`, `auto_reaction_new_ja_1` … `auto_reaction_new_ko_3`: **Reaction dialogue** (see [Auto-episode dialogue block](#auto-episode-dialogue-block) below). Blank slot = omitted; entire bucket blank = app uses built-in defaults in `src/constants/autoEpisode.js` until sync is wired.
- `image`: Public image path, for example `/images/situations/conbini_cat.png`.
- `thumbnail`: Optional list thumbnail image path. Use a clean background plus character image without speech bubbles when possible.
- `kanji_1`: First kanji card shown in the situation.
- `kanji_2`: Second kanji card.
- `kanji_3`: Third. Leave blank if unused.
- `kanji_4`: Fourth. Leave blank if unused.
- `kanji_5` through `kanji_8`: Optional. Up to **8** kanji slots; blanks are omitted in the app.
- `selectable_1`: First word id.
- `selectable_2`: Second word id.
- `selectable_3` through `selectable_8`: More word ids. Leave blank if unused.
- `selectable_9` through `selectable_12`: Optional. Up to **12** word slots; blanks are omitted in the app.
- `dialogue_1_ja` through `dialogue_5_ja`: Optional Japanese illustration dialogue.
- `dialogue_1_ko` through `dialogue_5_ko`: Optional Korean dialogue translation.
- `dialogue_1_pose` through `dialogue_5_pose`: Optional pose id per intro line (same ids as above).
- `dialogue_1_character_image` through `dialogue_5_character_image`: Optional full image path per intro line (overrides pose).

Template rule:

- Image: one 4:3 illustration.
- Thumbnail: one 4:3 list image. Prefer background plus character only, without speech bubbles.
- Kanji: **4–8** square cards (only filled cells).
- Words: **8–12** word cards (only filled cells).
- Situation choice rule: the scene should feel like a natural moment from Japan, not a childish lesson poster or generic textbook scene.
- Travel usefulness rule: prefer situations that a learner could actually meet while traveling, such as convenience stores, restaurants, train stations, hotels, streets, shrines, cafes, shops, or public signs.

### Auto-episode dialogue block

For `presentation` = `auto` only. One **situation row** = one episode.

**Flow in the app** (Word tab · `AutoEpisodeFlow` · baseline `61e696a`)

| Step | What the player sees | Sheet fields |
|------|----------------------|--------------|
| Prompt | Shared background + **character in scene** (`scene_character_*`) + narration **name only** (gray 「모모」 badge) + **골라보기** button | `series_background` or `image`, `scene_character_image` / `scene_character_pose`, `auto_character_id` |
| Choice | Same scene + **뭐가 좋을까?** + word buttons only | `selectable_2` … `selectable_12` = buttons (`word` text). **`selectable_1` is not a button** (episode theme / `{label}` source only) |
| After pick | Random reaction JA/KO + expression in bubble | `auto_reaction_*_ja_N` / `auto_reaction_*_ko_N` + `auto_reaction_*_pose` |

> **Not shown on screen (keep in sheet for writers):** `auto_prompt_ja`, `auto_prompt_ko` — do not expect 「{label}」が食べたいな… in the prompt UI.

**Reaction buckets** (app picks one line at random inside the bucket):

| Bucket | When | Default pose if `*_pose` blank |
|--------|------|--------------------------------|
| `ok` | Player picked a word already in `learned` | `happy` |
| `hmm` | Same (alternate tone) | `hmm` |
| `new` | First time picking that word | `surprise` |

Use **3 slots** per bucket (`_1` … `_3`). Leave unused slots empty. Write **short, spoken** lines (모모: 편한 반말, 먹을 것/편의점 맥락, 교과서체 X).

**Placeholders in `auto_prompt_*`** (writer reference only; not rendered in prompt UI):

- `{label}` → `selectable_1` word (Japanese), e.g. パン
- `{label_ko}` → `selectable_1` meaning (Korean), e.g. 빵

Paste-ready files:

- Full auto-episode header row: `docs/templates/situations_auto_episode_columns.tsv`
- Example rows (conbini): `docs/templates/situations_auto_episode_example.tsv`
- Reaction dialogue columns only (append to existing sheet): `docs/templates/situations_auto_reaction_headers_only.tsv`

> **Editing:** (1) `public/data/situations.local.json` + `npm run sync-data`, or (2) after [Google Sheet write setup](google-sheet-write-setup.md): edit sheet or local file → `npm run sheet:push` → `npm run sync-data`.

## words

One row is one word card.

Required columns:

- `id`: Stable word id, for example `w_ryokucha`.
- `word`: Japanese word, for example `緑茶`.
- `reading`: Hiragana reading, for example `りょくちゃ`.
- `meaning`: Korean meaning.
- `kanji`: Comma-separated kanji list for MAP and kanji breakdown, for example `緑,茶`. Use only hanja characters. For katakana-only words, use `-`. For mixed words such as `生ビール`, list only the hanja part, for example `生`.
- `readingType`: Word-level reading category. Allowed values: `on`, `kun`, `mixed`, `special`, `katakana`.
- `reading_part_1` through `reading_part_4`: Optional reading chunks for colored reading display. Required when `readingType` is `mixed`.
- `reading_part_1_type` through `reading_part_4_type`: Chunk type for each reading part. Allowed values: `on`, `kun`, `kata`, `special`.
- `learningPoint`: Short learning explanation.
- `stars`: Difficulty or importance, 1 to 5.
- `jlpt`: JLPT level, for example `N5`.
- `grade`: Japanese school grade, for example `小2`.
- `tags`: Comma-separated tags, for example `편의점,음식`. The first tag is the MAP category background.
- `character_id`: Character id, for example `cat_food`.
- `character_image`: Public character image path.
- `character_line_ja`: Character speech in Japanese. Line breaks in the cell, or `|` between lines. Example: `生ビール|ください`.
- `character_line_ko`: Korean translation. Same format.
- `character_line_ja_1`~`_3` / `character_line_ko_1`~`_3`: Legacy. Still works, but prefer single fields above.

Template rule:

- Word card is for learning, so it should show reading, meaning, kanji breakdown, learning point, and a character reaction.
- `reading` is the full pronunciation used for TTS, for example `ぎゅうにゅう`, `いりぐち`, `なまびーる`.
- Use `reading_part_*` when the pronunciation should be shown in colored chunks.
- The first `tags` value controls the MAP category. Put the broad world first, for example `편의점,음식` or `교통,여행`.
- Character lines should be short. Three lines is the maximum.
- Word selection should prioritize Japanese elementary grade 1 kanji, JLPT N5 words, or words immediately useful during travel in Japan.
- If a word is grade 2+ or N4, it should still be highly practical in a real travel situation.

### readingType

| Value | When to use | Example |
|-------|-------------|---------|
| `on` | The whole word is mainly on-yomi | `牛乳`, `緑茶` |
| `kun` | The whole word is mainly kun-yomi | `玉子`, `お水` |
| `mixed` | The word mixes on, kun, and/or katakana chunks. Fill `reading_part_*` | `学生`, `生ビール` |
| `special` | The reading does not split cleanly into on/kun rules | `海老` |
| `katakana` | Katakana-only word with no hanja in `kanji` | `コーヒー`, `ハム` |

### reading_part_* and reading_part_*_type

Use these when the reading should be split into colored chunks.

**한자 맵 규칙 (`on` / `kun` / `mixed`):** `reading_part_1`은 `kanji`의 첫 글자, `reading_part_2`는 두 번째 글자… 순서가 **1:1**이어야 한다. 허브 옆 좌·우(훈=왼쪽, 음=오른쪽)는 **그 허브 글자의 part type**으로 정해진다. `map_hub` 컬럼은 쓰지 않는다.

**예외 (`special`):** 熟字訓처럼 한 덩어리로만 적는 경우 `readingType`을 `special`로 두고 `reading_part_1`에 전체 히라가나(또는 음절)를 한 칸에 넣을 수 있다. **한자 2글자**이면 앱이 `getWordMiniSegments`에서 발음을 반으로 나눠 맵·미니패에 쓴다. 한자 3글자 이상이면 맵 색·슬롯이 부정확할 수 있으니, 가능하면 글자 수만큼 `reading_part_*`를 나누는 것을 권장한다.

| Type | Meaning | App color | 한자 맵 위치 (해당 글자 기준) |
|------|---------|-----------|-------------------------------|
| `on` | On-yomi chunk | Red | 허브 **오른쪽** |
| `kun` | Kun-yomi chunk | Blue | 허브 **왼쪽** |
| `kata` | Katakana or loanword chunk | Separate highlight | (한자 타일 없음, 단어 카드용) |
| `special` | Irregular / 熟字訓 chunk | Gold | 허브 **아래** |

Examples:

| word | reading | readingType | kanji | part1 | type1 | part2 | type2 | 맵 (`生` 허브) |
|------|---------|-------------|-------|-------|-------|-------|-------|----------------|
| 牛乳 | ぎゅうにゅう | `on` | 牛,乳 | `ぎゅう` | `on` | `にゅう` | `on` | — |
| 入り口 | いりぐち | `kun` | 入,口 | `いり` | `kun` | `ぐち` | `kun` | — |
| 出口 | でぐち | `kun` | 出,口 | `で` | `kun` | `ぐち` | `kun` | — |
| 生ビール | なまびーる | `mixed` | 生 | `なま` | `kun` | | | `生` **왼쪽** |
| 学生 | がくせい | `on` | 学,生 | `がく` | `on` | `せい` | `on` | `生` **오른쪽** |
| 一生 | いっしょう | `on` | 一,生 | `いっ` | `on` | `しょう` | `on` | `生` **오른쪽** |
| 玉子 | たまご | `kun` | 玉,子 | leave blank | | | | |
| 海老 | えび | `special` | 海,老 | `えび` | `special` | | | |
| コーヒー | | `katakana` | `-` | leave blank | | | | 맵 제외 |

`生` 허브 예시 (배운 단어가 `kanji`에 `生`을 포함하면 양쪽 허브에 각각 붙을 수 있음):

| word | kanji | part for 生 | type | `生` 옆 위치 |
|------|-------|-------------|------|-------------|
| 生ビール | 生 | なま | kun | 왼쪽 |
| 生魚 | 生,魚 | なま | kun | 왼쪽 |
| 学生 | 学,生 | せい | on | 오른쪽 |
| 生活 | 生,活 | せい | on | 오른쪽 |
| 一生 | 一,生 | しょう | on | 오른쪽 |

Writing order:

1. Fill `word`, `reading`, and `meaning`.
2. Fill `kanji` with hanja only (comma order = reading_part order).
3. If every kanji chunk uses the same style, `readingType` alone may be enough for simple words.
4. If readings differ per kanji, or the word is `mixed` / used on the kanji map, fill **one `reading_part_*` per kanji** (1:1 with `kanji` list).
5. For `readingType` `special` (熟字訓 등), you may use **one** `reading_part_1` for the whole reading; **two kanji** works well (the app splits the string for map tiles). With **three or more** kanji, prefer one part per kanji when you need accurate per-glyph readings.
6. For katakana-only words, set `kanji` to `-` and `readingType` to `katakana`.
7. For `生ビール`-style words, put only `生` in `kanji` and put `なま` + `kun` in `reading_part_1`.
8. Explain loanword or irregular parts in `learningPoint`, for example `ビールは外来語`.

### Google Sheets review setup (조건부 서식·필터)

AI가 words 시트에 초안을 붙여넣은 뒤, **앱과 같은 색 규칙**으로 시트에서 바로 검수할 수 있게 조건부 서식과 필터를 켜 두면 좋다. 한자 시트의 `onyomi`/`kunyomi`는 한자 카드용이고, **단어 카드·한자맵·요미 색의 진실은 words의 `reading_part_*` + `reading_part_*_type`** 이다.

#### words 열 위치 (템플릿 기준)

| 열 | 컬럼 |
|----|------|
| A | id |
| B | word |
| C | reading |
| D | meaning |
| E | kanji |
| F | readingType |
| G | reading_part_1 |
| H | reading_part_1_type |
| I | reading_part_2 |
| J | reading_part_2_type |
| K | reading_part_3 |
| L | reading_part_3_type |
| M | reading_part_4 |
| N | reading_part_4_type |

- **1행 = 헤더**, **2행부터 데이터**.
- 아래 수식·범위는 `H2:H5000`처럼 데이터 끝까지 넉넉히 잡는다.

#### 앱 색과 맞추는 배경색

| type / 용도 | 배경색 | 앱 |
|-------------|--------|-----|
| `kun` | `#DBEAFE` | 훈독 파랑 |
| `on` | `#FEE2E2` | 음독 빨강 |
| `special` | `#FEF3C7` | 특수 금 |
| `kata` | `#EDE9FE` | 가타카나 |
| `part_ok` = CHECK | `#FCA5A5` | 수정 필요 |

#### 1. type 열 조건부 서식 (H, J, L, N)

가장 중요하다. **한자맵 미니패·단어 카드 강조**가 이 값을 따른다.

1. **H열** 클릭(열 전체 선택) → **서식 → 조건부 서식**
2. **사용자 지정 수식** → 아래 규칙 4개 추가 (각각 배경색 다름)

| 수식 (H열) | 배경색 |
|------------|--------|
| `=$H2="kun"` | `#DBEAFE` |
| `=$H2="on"` | `#FEE2E2` |
| `=$H2="special"` | `#FEF3C7` |
| `=$H2="kata"` | `#EDE9FE` |

3. 적용 범위: `H2:H5000` (또는 데이터 끝)
4. **J, L, N열**도 동일. 수식의 열문자만 바꾼다 (`$J2`, `$L2`, `$N2`).

**팁:** H열 규칙을 만든 뒤 **다른 범위에 규칙 복사**로 J/L/N에 붙이고 열문자만 수정하면 빠르다.

#### 2. part 텍스트 열도 같은 색 (G, I, K, M) — 권장

part와 type이 **한 덩어리**로 보이면 `ほ`+`on`, `どう`+`on` 같은 짝을 바로 확인할 수 있다.

| 열 | type을 참조하는 수식 |
|----|----------------------|
| G | `=$H2="kun"` 등 (H열 type 기준) |
| I | `=$J2="kun"` 등 |
| K | `=$L2="kun"` 등 |
| M | `=$N2="kun"` 등 |

part는 비어 있고 type만 채운 경우, 또는 그 반대면 색이 어긋나서 눈에 띈다.

#### 3. readingType 열 (F)

단어 **전체** 유형. type 열과 구분되게 연한 톤을 쓴다.

| 수식 | 배경색 | 의미 |
|------|--------|------|
| `=$F2="kun"` | `#EFF6FF` | 전부 훈 |
| `=$F2="on"` | `#FEF2F2` | 전부 음 |
| `=$F2="mixed"` | `#FFF7ED` | part 1:1 검수 필수 |
| `=$F2="special"` | `#FFFBEB` | 熟字訓 등 |
| `=$F2="katakana"` | `#F5F3FF` | 가타카나 전용 |

#### 4. 기본 필터

1. 헤더 **1행** 아무 셀 클릭
2. **데이터 → 필터 만들기**
3. 열 헤더 **▼** 로 걸러 본다

| 검수 목적 | 필터 |
|-----------|------|
| part/type 집중 | F = `mixed` |
| 2한자 이상 | E에 `,` 포함 |
| 의심 분류 | H~N = `on` 또는 `kun`만 |

#### 5. 필터 보기 저장 (권장)

매번 필터를 다시 거는 대신 **데이터 → 필터 보기 만들기**로 뷰를 저장한다.

| 보기 이름 | 설정 예 |
|-----------|---------|
| `검수-mixed` | F = mixed |
| `검수-2한자이상` | E에 `,` 포함 |
| `검수-CHECK` | (아래 `part_ok` 열) O = CHECK |

#### 6. 보조 열 `part_ok` (권장)

**O열**(또는 비어 있는 열) 헤더에 `part_ok`, **O2** 수식:

```excel
=IF(E2="","",IF(LEN(E2)-LEN(SUBSTITUTE(E2,",",""))+1=
 COUNTA(G2,I2,K2,M2),"OK","CHECK"))
```

| 값 | 의미 |
|----|------|
| OK | `kanji` 개수 = 채운 `reading_part_*` 개수 |
| CHECK | part 비었거나 개수 불일치 → **한자맵 분할 오류** 가능 (例: 歩道 `ほどう`를 반으로 나누면 `ほど`+`う`로 깨짐) |

O열 조건부 서식: `=$O2="CHECK"` → 배경 `#FCA5A5`. 필터 보기 `검수-CHECK`로 CHECK 행만 본다.

#### 7. 검수 루틴 (AI 초안 → sync)

1. **CHECK만** 필터 → 2한자 이상은 `reading_part_*` + type **1:1** 채우기
2. **mixed** 필터 → G~N 색 패턴 확인 (한자마다 kun/on 맞는지)
3. 수동 확인:
   - 連濁 `ぐち` → **kun** (on 아님): 入り口, 出口
   - 음독 compound: 歩道 `ほ`+`どう`, 車道 `しゃ`+`どう` (둘 다 on)
4. `npm run sync-data` → 앱에서 단어 카드 + 한자맵 확인

#### 8. 자주 하는 실수

| 실수 | 결과 |
|------|------|
| 수식에 `$H1` 사용 | 2행부터 색 안 칠해짐 → **`$H2`** 사용 |
| 적용 범위가 1행만 | 헤더만 색칠됨 |
| kanji 시트만 보고 words part 생략 | 맵·색 틀어짐 |
| 2한자 + part 비움 + reading 길이 홀수 | 앱이 읽기를 **길이 반**으로 추정 → 歩道 등 오류 |

## kanji

One row is one kanji card.

Required columns:

- `char`: Kanji, for example `茶`.
- `meaning_ko`: Korean meaning used in the app, for example `차 다`.
- `korean_name`: Korean hanja name, for example `차 차/다`.
- `radical`: Radical, for example `艹`.
- `radical_meaning`: Korean radical meaning, for example `초두머리 초`.
- `structure`: Short visual decomposition, for example `艹(초두머리 초) + 𠆢(사람 인) + 木(나무 목)`.
- `onyomi`: Katakana onyomi, for example `チャ`.
- `kunyomi`: Hiragana kunyomi. Leave blank if there is no useful beginner kunyomi.
- `note`: Short explanation of why this kanji matters in the situation.
- `stars`: Difficulty or importance, 1 to 5.
- `jlpt`: JLPT level, for example `N5`.
- `grade`: Japanese school grade, for example `小2`.
- `tags`: Comma-separated tags.
- `connected_word_ids`: Comma-separated word ids connected to this kanji.
- `character_id`: Character id.
- `character_image`: Public character image path.
- `character_line_ja`: Character speech in Japanese. Line breaks or `|` between lines.
- `character_line_ko`: Korean translation. Same format.
- `character_line_ja_1`~`_3` / `character_line_ko_1`~`_3`: Legacy. Still works.

Template rule:

- Situation screen shows only the kanji character.
- Kanji detail screen explains structure, reading groups, connected words, and character reaction.
- Kanji selection should prioritize elementary grade 1 kanji first.
- Grade 2+ kanji can be used when the word is highly useful for travel, food, transit, shopping, lodging, or signs.
