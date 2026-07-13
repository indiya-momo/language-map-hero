# AI Content Generation Prompt

Use this prompt with another AI to draft Language Map content. After generation, review and edit the result before putting it into Google Sheets.

```text
일본어 학습 앱 "언어맵"의 콘텐츠 초안을 만들어줘.

앱의 핵심은 단어 암기가 아니라, 한자를 중심으로 일본어 세계가 조금씩 열리는 탐험형 학습이야.

이번 상황 주제:
[여기에 상황 주제 입력]

이번 situation id: [예: conbini_sandwich]

참고 inventory:
[kanji_inventory / word_inventory에서 debut_situation_id, word_role, status, priority, grade, jlpt, travel_use 열만 붙여넣기]

curriculum 규칙 (docs/curriculum-spine.md):
- 이번 situation id에 debut_situation_id가 맞는 항목만 "새로 배움" 메인으로 고른다.
- word_role=review 인 단어는 복습용으로만 넣는다 (이전 화에서 이미 debut한 단어/한자).
- 한자 char는 inventory에 더 이른 debut가 있으면 이번 화에서 새 한자로 넣지 않는다.

예시 상황:
- 편의점 음료
- 학교 생활
- 식당 주문
- 전철역
- 집 안 물건

콘텐츠 조건:
- 상황 1개를 만든다.
- 상황에는 4:3 비율 일러스트 1장이 들어간다고 가정한다.
- 한자 카드는 2~4개만 만든다.
- 단어 카드는 4~8개 만든다.
- 처음 검증용 상황은 단어 4개로 시작해도 되지만, 여행 상황이 자연스럽게 확장되면 6~8개까지 허용한다.
- 한자와 단어는 쉬워야 한다. 우선순위는 `일본 초등학교 1학년 수준`, `JLPT N5`, `일본 여행에서 바로 쓰이는 말`이다.
- 초등학교 2학년 이상 한자나 N4 단어도 쓸 수 있지만, 편의점/식당/역/숙소/길찾기처럼 여행자가 바로 만나는 말이어야 한다.
- 단어는 JLPT N5~N4 중심으로 고른다.
- 상황은 유치하거나 식상하면 안 된다. 실제 일본에서 자연스럽게 마주칠 수 있는 장면이어야 한다.
- 상황 일러스트는 학습용 포스터처럼 설명적이면 안 된다. 한 장면을 훔쳐보는 느낌의 자연스러운 컷이어야 한다.
- 너무 사전식 설명은 피한다.
- 한국어 학습자가 직관적으로 이해할 수 있게 쓴다.
- 캐릭터 대사는 짧고 귀엽게 쓴다.
- 캐릭터 대사는 일본어 1~3줄, 한국어 번역 1~3줄로 제한한다.
- 결과는 구글시트에 붙여넣기 쉬운 표 형태로 작성한다.

필수 출력 1: situations 시트
컬럼:
id, title_ko, title_ja, description, image, thumbnail, kanji_1, kanji_2, kanji_3, kanji_4, selectable_1, selectable_2, selectable_3, selectable_4, selectable_5, selectable_6, selectable_7, selectable_8, dialogue_1_ja, dialogue_1_ko, dialogue_2_ja, dialogue_2_ko, dialogue_3_ja, dialogue_3_ko, dialogue_4_ja, dialogue_4_ko, dialogue_5_ja, dialogue_5_ko

필수 출력 2: words 시트
컬럼:
id, word, reading, meaning, kanji, readingType, reading_part_1, reading_part_1_type, reading_part_2, reading_part_2_type, reading_part_3, reading_part_3_type, reading_part_4, reading_part_4_type, learningPoint, stars, jlpt, grade, tags, character_id, character_image, character_line_ja, character_line_ko

필수 출력 3: kanji 시트
컬럼:
char, meaning_ko, korean_name, radical, radical_meaning, structure, onyomi, kunyomi, note, stars, jlpt, grade, tags, connected_word_ids, character_id, character_image, character_line_ja, character_line_ko

작성 규칙:
- inventory가 제공되면 inventory 안에서 먼저 고른다.
- 이번 `situation id`에 맞는 `debut_situation_id`만 새로 배움으로 사용한다.
- `word_role`이 `review`인 단어는 선택지에 넣어도 되지만 복습으로 표시한다. `stretch`는 1개 이하 권장.
- status가 `unused`인 항목을 우선 사용한다.
- priority가 `1` 또는 `2`인 항목을 우선 사용한다.
- status가 `used`이고 debut가 더 이른 상황인 항목은 메인 "새 단어"로 반복하지 않는다.
- id는 영어 소문자와 언더스코어만 사용한다.
- words.id는 `w_`로 시작한다.
- situations.selectable_1~8에는 words.id를 넣는다.
- kanji.connected_word_ids에는 연결되는 words.id를 쉼표로 넣는다.
- words.kanji에는 단어를 구성하는 한자를 쉼표로 넣는다. 예: 緑,茶
- readingType은 `on`, `kun`, `mixed`, `special`, `katakana` 중 하나를 쓴다.
- reading은 단어 전체 발음이다. TTS는 이 값을 읽는다.
- 발음이 한 종류면 `readingType`만 적어도 된다. 섞이면 `readingType`은 `mixed`로 두고 `reading_part_*`를 채운다.
- reading_part_*는 화면에서 색으로 나눠 보여줄 발음 조각이다.
- reading_part_*_type은 `on`, `kun`, `kata`, `special` 중 하나다. 가타카나·外来語 조각은 `kata`를 쓴다.
- kanji에는 한자만 넣는다. 가타카나만 있는 단어는 `kanji`에 `-`를 쓴다. `生ビール`처럼 한자+가타카나는 `kanji`에 `生`만 넣는다.
- `reading_part_1`은 `kanji` 첫 글자, `reading_part_2`는 두 번째 글자… 순서를 맞춘다 (**`on`/`kun`/`mixed`**). **`special`**은 전체를 `reading_part_1` 한 칸에 둘 수 있다 (2한자면 앱이 반으로 분할).
- 2글자 이상 한자 단어는 한자맵용으로 part/type을 채우는 것을 권장한다.
- character_image는 일단 `/images/characters/cat_food.png`를 사용한다.
- image는 일단 `/images/situations/[상황id].png` 형태로 제안한다.
- thumbnail은 일단 `/images/situations/[상황id]_thumb.png` 형태로 제안한다. 말풍선 없는 배경+캐릭터 버전이 좋다.

마지막에 검수 메모를 따로 써줘:
- 너무 어려울 수 있는 단어
- JLPT/학년 확인이 필요한 항목
- 일본 여행에서 바로 쓰이지 않거나 초급자에게 덜 중요한 항목
- 상황이 유치하거나 식상해 보일 수 있는 지점
- 앱 분위기에 맞게 더 귀엽게 고칠 수 있는 대사
- 이번 초안에 사용한 inventory 항목 (new / review 구분)
- status를 `drafted` 또는 `review`로 바꿔야 할 항목
- curriculum-spine 표와 맞는지 (새 한자·단어 debut 중복 없음)
```

## Review Checklist

- Do new kanji match `debut_situation_id` for this stage? No earlier debut in inventory?
- Are review words marked `word_role=review` and not taught as brand-new?
- Does the situation have 2 to 4 kanji?
- Does the situation have 4 to 8 words?
- Are the kanji and words either first-grade/N5 level or immediately useful for travel in Japan?
- Does the situation feel natural rather than childish, textbook-like, or generic?
- Are the word ids used consistently across `situations`, `words`, and `kanji`?
- Are the explanations short enough for a mobile card?
- Are character lines short and easy to understand?
- Are all image paths public paths beginning with `/images/`?
- For words: are `reading_part_*` and types filled 1:1 with `kanji` when needed? Use Google Sheets conditional formatting and `part_ok` as in `docs/sheet-schema.md` (Google Sheets review setup).
