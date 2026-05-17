# Inventory Framework

Use inventory sheets as the source pool for AI content generation. The app does not need to read these sheets directly. They exist so Rosa can see what exists, what has been used, and what should be used next.

## Sheet Split

- `kanji_inventory`: all candidate kanji.
- `word_inventory`: all candidate words.
- `situations`: app-ready situation cards.
- `kanji`: app-ready kanji cards.
- `words`: app-ready word cards.

Inventory sheets are the material warehouse. App sheets are the final selected cards.

## Status Values

Use only these status values:

- `unused`: available but not used yet.
- `drafted`: selected by AI in a draft, not confirmed yet.
- `review`: needs Rosa review.
- `used`: confirmed and reflected in app content.
- `skip`: intentionally not using.

## Priority Values

Use simple numeric priority:

- `1`: use soon. Very easy, very useful, or core to travel.
- `2`: good candidate after priority 1.
- `3`: keep for later.

## Selection Rule

AI should choose items that match at least one of these:

- Japanese elementary grade 1.
- JLPT N5.
- Immediately useful while traveling in Japan.

Grade 2+ or N4 items are allowed only when they are highly practical in real travel scenes, such as convenience stores, restaurants, train stations, hotels, streets, cafes, shops, signs, tickets, or payment.

## kanji_inventory Columns

- `char`: kanji.
- `meaning_ko`: Korean meaning.
- `korean_name`: Korean hanja name.
- `grade`: Japanese school grade, for example `小1`.
- `jlpt`: JLPT level, for example `N5`.
- `travel_use`: `TRUE` or `FALSE`.
- `travel_scene`: where it is useful, for example `편의점`, `역`, `식당`.
- `priority`: `1`, `2`, or `3`.
- `status`: `unused`, `drafted`, `review`, `used`, or `skip`.
- `used_in_situations`: comma-separated situation ids.
- `candidate_words`: comma-separated useful words that contain this kanji.
- `memo`: Rosa notes.

## word_inventory Columns

- `id`: candidate word id. Use `w_` prefix when it is ready for the app.
- `word`: Japanese word.
- `reading`: hiragana reading.
- `meaning`: Korean meaning.
- `kanji`: comma-separated kanji list.
- `grade_hint`: easiest known grade among the kanji, or mixed grade note.
- `jlpt`: JLPT level.
- `travel_use`: `TRUE` or `FALSE`.
- `travel_scene`: where it is useful.
- `priority`: `1`, `2`, or `3`.
- `status`: `unused`, `drafted`, `review`, `used`, or `skip`.
- `used_in_situations`: comma-separated situation ids.
- `source`: where the candidate came from, for example `소1`, `JLPT N5`, `travel`.
- `memo`: Rosa notes.

## AI Usage Prompt Add-On

When asking AI to generate a situation from inventory, add this:

```text
아래 inventory에서 콘텐츠를 골라줘.

선정 규칙:
- status가 unused인 항목을 우선 사용한다.
- priority가 1 또는 2인 항목을 우선 사용한다.
- grade가 小1이거나, jlpt가 N5이거나, travel_use가 TRUE인 항목을 우선 사용한다.
- status가 used인 항목은 메인 선택지로 반복하지 않는다.
- 단, 이미 used인 항목도 연결 설명이나 비교 대상으로는 짧게 언급할 수 있다.
- 상황은 유치하거나 교과서식이면 안 된다. 실제 일본 여행 중 자연스럽게 만나는 장면이어야 한다.

출력 후 마지막에 다음을 따로 표시해줘:
- 이번 초안에 사용한 inventory 항목
- status를 drafted로 바꿔야 할 항목
- review가 필요한 항목
- 사용하지 않은 좋은 후보
```

## Operating Flow

1. Rosa adds candidates to `kanji_inventory` and `word_inventory`.
2. AI drafts one situation using mostly `unused` priority 1 or 2 items.
3. Rosa reviews the draft.
4. Drafted inventory rows become `review`.
5. Confirmed rows become `used`.
6. Final content is copied into `situations`, `kanji`, and `words`.
