# 시트 스키마 (언어맵)

구글 시트 **컬럼 계약** 문서입니다. **컬럼 이름은 아래 그대로** 써야 앱이 추가 매핑 없이 가져옵니다.

인벤토리 시트는 [inventory-framework.md](inventory-framework.md)를 봅니다. 첫 등장 = `debut_situation_id` (+ 단어는 `word_role`). 단계 기획 = [curriculum-spine.md](curriculum-spine.md). **앱에 넣는 확정 콘텐츠**만 아래 시트를 씁니다.

## situations

**한 행 = 상황 카드 1개.** 탐험의 입구입니다.

### 필수·주요 컬럼

- `id`: 고정 id (예: `conbini_drinks`)
- `title_ko`: 갤러리·목록에 보이는 한국어 제목
- `title_ja`: 그 아래 일본어 제목
- `description`: 내부 메모 (선택)
- `series_id`: 시리즈 id (예: `conbini` = 편의점편)
- `series_title_ko`: 시리즈 목록 라벨 (예: `편의점`)
- `episode`: 시리즈 안 화 번호 (`1`부터)
- `presentation`: `intro`(말풍선 인트로 후 상황), `auto`(골라보기 3단), `event`(고정 상황 화면)
- `series_background`: `auto`용 공통 배경 (예: `/images/situations/conbini_cat.png`)
- `auto_character_id`: `auto` 캐릭터 id (예: `cat_momo`)
- `auto_character_key`: 캐릭터 키 (예: `momo`) → 앱에서 **이름** 표시
- `auto_prompt_ja` / `auto_prompt_ko`: **시트·기획용** 메모. `{label}` / `{label_ko}` = `selectable_1` 단어의 `word` / `meaning`. **앱 대기 화면 말풍선에는 안 나옴** (이름만 표시)
- `auto_prompt_label`: (선택) `{label}`과 같은 의도
- `scene_character_image` / `scene_character_pose`: 일러 안 캐릭터 (통로·장면 왼쪽). 대기·선택 단계에 표시. 모모 포즈: `default`, `think`, `happy`, `hmm`, `surprise` → `/images/characters/momo/cat_momo_<pose>.png` (없으면 `default`)
- `auto_prompt_character_image` / `auto_prompt_pose`: **예약** — 현재 앱 대기 단계 미사용. 장면 스프라이트는 `scene_character_*`만
- `auto_reaction_ok_image` / `auto_reaction_ok_pose`, `auto_reaction_hmm_*`, `auto_reaction_new_*`: 골라보기 **선택 후** 말풍선 표정 (포즈 id 또는 이미지 경로). 비우면 ok→`happy`, hmm→`hmm`, new→`surprise`
- `auto_reaction_ok_ja_1` … `auto_reaction_ok_ko_3`, hmm/new 동일 패턴: **반응 대사** (아래 [골라보기 대사 블록](#골라보기-대사-블록)). 빈 칸 = 생략. 버킷 전체 비면 앱 기본값 (`src/constants/autoEpisode.js`)
- `image`: 상황 일러 경로
- `thumbnail`: 목록 썸네일 (선택). 말풍선 없는 배경+캐릭터 권장
- `kanji_1` ~ `kanji_8`: 상황에 노출할 한자 (빈 칸 생략, 최대 8)
- `selectable_1` ~ `selectable_12`: 단어 id (`words.id`). 빈 칸 생략, 최대 12
- `dialogue_1_ja` ~ `dialogue_5_ja`: 인트로 말풍선 일본어 (선택)
- `dialogue_1_ko` ~ `dialogue_5_ko`: 한국어 번역
- `dialogue_1_pose` ~ `dialogue_5_pose`: 줄마다 포즈 id
- `dialogue_1_character_image` ~ `dialogue_5_character_image`: 줄마다 이미지 경로 (포즈 덮어씀)

### 템플릿 규칙

- 일러: 4:3 한 장
- 썸네일: 4:3 한 장, 말풍선 없이
- 한자 카드: **4~8**칸 (채운 것만)
- 단어 카드: **8~12**칸 (채운 것만)
- 장면은 일본 여행에서 **자연스럽게** 만나는 순간 (유치한 학습 포스터 X)
- 편의점·식당·역·호텔·길·신사·카페·상점·안내 표 등 **실전** 우선

### 골라보기 대사 블록

`presentation` = `auto` 일 때만. **상황 행 1개 = 에피소드 1화.**

**앱 흐름** (단어 탭 · `AutoEpisodeFlow`)

| 단계 | 플레이어가 보는 것 | 시트 필드 |
|------|-------------------|-----------|
| 대기 | 배경 + 장면 속 캐릭터 (`scene_character_*`) + **이름만**(「모모」) + **골라보기** 버튼 | `series_background` 또는 `image`, `scene_character_*`, `auto_character_id` |
| 선택 | 같은 장면 + **뭐가 좋을까?** + 단어 버튼만 | `selectable_2`~`12` = 버튼 (`word` 텍스트). **`selectable_1`은 버튼 아님** (테마·`{label}` 출처) |
| 선택 후 | 반응 JA/KO 말풍선 + 표정 | `auto_reaction_*_ja_N` / `auto_reaction_*_ko_N` + `auto_reaction_*_pose` |

> **화면에 안 나오지만 시트에 둘 것:** `auto_prompt_ja`, `auto_prompt_ko` — 대기 UI에 「{label}」が食べたいな… 같은 문장 기대하지 말 것.

**반응 버킷** (버킷 안에서 한 줄 랜덤)

| 버킷 | 언제 | `*_pose` 비었을 때 기본 |
|------|------|------------------------|
| `ok` | 이미 `learned`인 단어를 골랐을 때 | `happy` |
| `hmm` | 같은 경우 (다른 톤) | `hmm` |
| `new` | 그 단어를 처음 골랐을 때 | `surprise` |

버킷당 **3칸** (`_1` … `_3`). 안 쓰는 칸은 비움. **짧고 말하는 톤** (모모: 편한 반말, 먹을 것/편의점, 교과서체 X).

**`auto_prompt_*` 치환자** (기획용, UI 미표시)

- `{label}` → `selectable_1` 일본어 (예: パン)
- `{label_ko}` → `selectable_1` 뜻 (예: 빵)

붙여넣기용 파일:

- 골라보기 전체 헤더: `docs/templates/situations_auto_episode_columns.tsv`
- 예시 행: `docs/templates/situations_auto_episode_example.tsv`
- 반응 대사만: `docs/templates/situations_auto_reaction_headers_only.tsv`

> **수정 경로:** (1) `public/data/situations.local.json` + `npm run sync-data`, 또는 (2) [구글 시트 쓰기 설정](google-sheet-write-setup.md) 후 시트/로컬 수정 → `npm run sheet:push` → `npm run sync-data`

## words

**한 행 = 단어 카드 1개.**

### 필수·주요 컬럼

- `id`: 고정 id (예: `w_ryokucha`)
- `word`: 일본어 (예: `緑茶`)
- `reading`: 히라가나 읽기 (TTS도 이 값)
- `meaning`: 한국어 뜻
- `kanji`: MAP·한자 분해용 한자만 쉼표 (예: `緑,茶`). 가타카나만 → `-`. `生ビール` → `生`만
- `readingType`: `on`, `kun`, `mixed`, `special`, `katakana`
- `reading_part_1` ~ `reading_part_4`: 색 나눠 보여줄 읽기 조각. `mixed`일 때 필수
- `reading_part_1_type` ~ `reading_part_4_type`: 조각 타입 `on`, `kun`, `kata`, `special`
- `learningPoint`: 짧은 학습 포인트
- `stars`: 1~5
- `jlpt`: 예 `N5`
- `grade`: 예 `小2`
- `tags`: 쉼표 태그 (예: `편의점,음식`). **첫 태그 = MAP 구역 배경**
- `character_id`, `character_image`: 캐릭터
- `character_line_ja`: 캐릭터 대사 (일본어). 줄바꿈 또는 `|` (예: `生ビール|ください`)
- `character_line_ko`: 한국어 번역, 같은 형식
- `character_line_ja_1`~`_3` / `character_line_ko_1`~`_3`: 구식. 위 한 칸 필드 권장

### 템플릿 규칙

- 카드에 읽기·뜻·한자 분해·학습 포인트·캐릭터 반응
- `reading` = 전체 발음 (예: `ぎゅうにゅう`, `いりぐち`)
- 색 조각이 필요하면 `reading_part_*` 사용
- 첫 `tags` = MAP 구역 (넓은 세계 먼저: `편의점,음식`)
- 캐릭터 대사 최대 3줄, 짧게
- 우선: 초1 한자, N5, 여행 즉시 유용. 2학년+/N4도 실전 장면이면 OK

### readingType

| 값 | 쓸 때 | 예 |
|----|-------|-----|
| `on` | 전체가 음독 위주 | `牛乳`, `緑茶` |
| `kun` | 전체가 훈독 위주 | `玉子`, `お水` |
| `mixed` | on/kun/가타 혼합 → `reading_part_*` 채움 | `学生`, `生ビール` |
| `special` | on/kun으로 안 나뉘는 읽기 | `海老` |
| `katakana` | `kanji`에 `-`, 가타카나만 | `コーヒー`, `ハム` |

### reading_part_* 와 type

읽기를 색 조각으로 나눌 때 사용.

**한자 맵 (`on` / `kun` / `mixed`):** `reading_part_1` = `kanji` 첫 글자, `reading_part_2` = 두 번째 … **1:1** 순서. 허브 옆 좌(훈)·우(음)는 **그 허브 글자의 part type**으로 정함. `map_hub` 컬럼 없음.

**예외 (`special`):** 熟字訓 등은 `reading_part_1` 한 칸에 전체 히라가나. **한자 2글자**면 앱이 발음을 반으로 나눠 맵·미니패에 씀. 3글자 이상이면 part를 글자 수만큼 나누는 것을 권장.

| type | 의미 | 앱 색 | 한자 맵 (해당 글자) |
|------|------|-------|---------------------|
| `on` | 음독 조각 | 빨강 | 허브 **오른쪽** |
| `kun` | 훈독 조각 | 파랑 | 허브 **왼쪽** |
| `kata` | 가타카나·外来語 | 보라 (카드용) | 한자 타일 없음 |
| `special` | 熟字訓 등 | 금 | 허브 **아래** |

| word | reading | readingType | kanji | part1 | type1 | part2 | type2 | 맵 (`生` 허브) |
|------|---------|-------------|-------|-------|-------|-------|-------|----------------|
| 牛乳 | ぎゅうにゅう | `on` | 牛,乳 | `ぎゅう` | `on` | `にゅう` | `on` | — |
| 入り口 | いりぐち | `kun` | 入,口 | `いり` | `kun` | `ぐち` | `kun` | — |
| 出口 | でぐち | `kun` | 出,口 | `で` | `kun` | `ぐち` | `kun` | — |
| 生ビール | なまびーる | `mixed` | 生 | `なま` | `kun` | | | `生` **왼쪽** |
| 学生 | がくせい | `on` | 学,生 | `がく` | `on` | `せい` | `on` | `生` **오른쪽** |
| 一生 | いっしょう | `on` | 一,生 | `いっ` | `on` | `しょう` | `on` | `生` **오른쪽** |
| 玉子 | たまご | `kun` | 玉,子 | (비움 가능) | | | | |
| 海老 | えび | `special` | 海,老 | `えび` | `special` | | | |
| コーヒー | | `katakana` | `-` | (비움) | | | | 맵 제외 |

작성 순서:

1. `word`, `reading`, `meaning`
2. `kanji` (한자만, 쉼표 순서 = part 순서)
3. 전부 같은 스타일이면 `readingType`만으로도 됨
4. 글자마다 다르면 **한자 1개당 part 1개**
5. `special`: part 1칸 가능 (2한자 → 앱 반분). 3한자 이상은 part 분할 권장
6. 가타카나만: `kanji` = `-`, `readingType` = `katakana`
7. `生ビール`형: `kanji`에 `生`만, `reading_part_1` = `なま`, type `kun`
8. 外来語는 `learningPoint`에 설명

### 구글 시트 검수 설정 (조건부 서식·필터)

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

`生` 허브 예시 (배운 단어가 `kanji`에 `生`을 포함하면 양쪽 허브에 각각 붙을 수 있음):

| word | kanji | part for 生 | type | `生` 옆 위치 |
|------|-------|-------------|------|-------------|
| 生ビール | 生 | なま | kun | 왼쪽 |
| 生魚 | 生,魚 | なま | kun | 왼쪽 |
| 学生 | 学,生 | せい | on | 오른쪽 |
| 生活 | 生,活 | せい | on | 오른쪽 |
| 一生 | 一,生 | しょう | on | 오른쪽 |

## kanji

**한 행 = 한자 카드 1개.**

### 필수·주요 컬럼

- `char`: 한자 (예: `茶`)
- `meaning_ko`: 앱에 보이는 한국어 뜻
- `korean_name`: 한국식 이름 (예: `차 차/다`)
- `radical`: 부수
- `radical_meaning`: 부수 뜻 (한국어)
- `structure`: 짧은 해체 (예: `艹(초두머리 초) + …`)
- `onyomi`: 음독 (가타카나)
- `kunyomi`: 훈독 (히라가나). 없으면 비움
- `note`: 이 상황에서 왜 중요한지
- `stars`, `jlpt`, `grade`, `tags`
- `connected_word_ids`: 연결 단어 id (쉼표)
- `character_id`, `character_image`
- `character_line_ja` / `character_line_ko`: 대사 (줄바꿈 또는 `|`)
- `character_line_ja_1`~`_3`: 구식, 위 필드 권장

### 템플릿 규칙

- 상황 화면: 한자 글자만
- 한자 상세: 구조·읽기·연결 단어·캐릭터 반응
- 우선 초1 한자. 2학년+도 여행·음식·교통·쇼핑·숙소·표지판 등 실전이면 OK
