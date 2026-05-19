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
- `kanji`: Comma-separated kanji list, for example `緑,茶`.
- `readingType`: `on` or `kun`. Use the reading type that best explains this word in the current card.
- `reading_part_1` through `reading_part_4`: Optional reading chunks for color display, for example `いり`, `ぐち`.
- `reading_part_1_type` through `reading_part_4_type`: Optional chunk type, `on` or `kun`.
- `learningPoint`: Short learning explanation.
- `stars`: Difficulty or importance, 1 to 5.
- `jlpt`: JLPT level, for example `N5`.
- `grade`: Japanese school grade, for example `小2`.
- `tags`: Comma-separated tags, for example `편의점,음식`. The first tag is the MAP category background.
- `character_id`: Character id, for example `cat_food`.
- `character_image`: Public character image path.
- `character_line_ja_1` through `character_line_ja_3`: Character line in Japanese.
- `character_line_ko_1` through `character_line_ko_3`: Korean translation.

Template rule:

- Word card is for learning, so it should show reading, meaning, kanji breakdown, learning point, and a character reaction.
- The top reading should use `reading` for TTS, and `reading_part_*` for red/blue visual chunks when mixed readings are needed.
- The first `tags` value controls the MAP category. Put the broad world first, for example `편의점,음식` or `교통,여행`.
- Character lines should be short. Three lines is the maximum.
- Word selection should prioritize Japanese elementary grade 1 kanji, JLPT N5 words, or words immediately useful during travel in Japan.
- If a word is grade 2+ or N4, it should still be highly practical in a real travel situation.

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
- `character_line_ja_1` through `character_line_ja_3`: Character line in Japanese.
- `character_line_ko_1` through `character_line_ko_3`: Korean translation.

Template rule:

- Situation screen shows only the kanji character.
- Kanji detail screen explains structure, reading groups, connected words, and character reaction.
- Kanji selection should prioritize elementary grade 1 kanji first.
- Grade 2+ kanji can be used when the word is highly useful for travel, food, transit, shopping, lodging, or signs.
