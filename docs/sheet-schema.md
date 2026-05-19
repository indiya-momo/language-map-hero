# Language Map Sheet Schema

This document is the working column contract for Google Sheets content. Keep column names exactly as written so the app can import rows without extra mapping.

Inventory sheets are defined separately in `docs/inventory-framework.md`. Use inventory sheets to manage candidates and usage status. Use the app sheets below for confirmed content only.

## situations

One row is one situation card. A situation is the entry point for exploration.

Required columns:

- `id`: Stable situation id, for example `conbini_drinks`.
- `title_ko`: Korean title shown in the gallery.
- `title_ja`: Japanese title shown under the Korean title.
- `description`: Optional internal note.
- `image`: Public image path, for example `/images/situations/conbini_cat.png`.
- `thumbnail`: Optional list thumbnail image path. Use a clean background plus character image without speech bubbles when possible.
- `kanji_1`: First kanji card shown in the situation.
- `kanji_2`: Second kanji card shown in the situation.
- `kanji_3`: Third kanji card shown in the situation. Leave blank if unused.
- `kanji_4`: Fourth kanji card shown in the situation. Leave blank if unused.
- `selectable_1`: First word id.
- `selectable_2`: Second word id.
- `selectable_3`: Third word id. Leave blank if unused.
- `selectable_4`: Fourth word id. Leave blank if unused.
- `selectable_5`: Fifth word id. Leave blank if unused.
- `selectable_6`: Sixth word id. Leave blank if unused.
- `selectable_7`: Seventh word id. Leave blank if unused.
- `selectable_8`: Eighth word id. Leave blank if unused.
- `dialogue_1_ja` through `dialogue_5_ja`: Optional Japanese illustration dialogue.
- `dialogue_1_ko` through `dialogue_5_ko`: Optional Korean dialogue translation.

Template rule:

- Image: one 4:3 illustration.
- Thumbnail: one 4:3 list image. Prefer background plus character only, without speech bubbles.
- Kanji: 2 to 4 square cards.
- Words: 4 to 8 word cards.
- Situation choice rule: the scene should feel like a natural moment from Japan, not a childish lesson poster or generic textbook scene.
- Travel usefulness rule: prefer situations that a learner could actually meet while traveling, such as convenience stores, restaurants, train stations, hotels, streets, shrines, cafes, shops, or public signs.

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
| `mixed` | The word mixes on, kun, and/or katakana chunks. Fill `reading_part_*` | `入り口`, `生ビール` |
| `special` | The reading does not split cleanly into on/kun rules | `海老` |
| `katakana` | Katakana-only word with no hanja in `kanji` | `コーヒー`, `ハム` |

### reading_part_* and reading_part_*_type

Use these when the reading should be split into colored chunks.

**한자 맵 규칙:** `reading_part_1`은 `kanji`의 첫 글자, `reading_part_2`는 두 번째 글자… 순서가 **1:1**이어야 한다. 허브 옆 좌·우(훈=왼쪽, 음=오른쪽)는 **그 허브 글자의 part type**으로 정해진다. `map_hub` 컬럼은 쓰지 않는다.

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
| 入り口 | いりぐち | `mixed` | 入,口 | `いり` | `kun` | `ぐち` | `on` | — |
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
4. If readings differ per kanji, or the word is `mixed` / used on the kanji map, fill **one `reading_part_*` per kanji**.
5. For katakana-only words, set `kanji` to `-` and `readingType` to `katakana`.
6. For `生ビール`-style words, put only `生` in `kanji` and put `なま` + `kun` in `reading_part_1`.
7. Explain loanword or irregular parts in `learningPoint`, for example `ビールは外来語`.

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
