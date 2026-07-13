# Miro 와이어프레임 — 전체 프레임 목록

**용도:** Miro 보드에 **프레임(화면) 단위**로 복사·붙여 넣기.  
**기준:** 2026-05 앱 코드(`WordScreen`, `AutoEpisodeFlow`, `App.js`) + `public/data/situations.json`.

**로사님 말** = Miro·와이어프레임 제목 (편의점 시리즈, 편의점2 …).  
**`phase` / `series_id` / `conbini`** = 개발·시트만 — [wireframe-screens.html](wireframe-screens.html)에는 **한글만** 표기.

**이번 시즌 집중:** 편의점 1~3 (`conbini_drinks` ~ `conbini_bread`) — 나머지 프레임도 **전체 지도**용으로 같이 둠.

**로사님 ↔ AI 대화:** 이 문서·프레임 ID **안 외워도 됨**. **「편의점2 골라보기」** 같은 한글 화면 이름만.

---

## 공유 방법 (Miro 첨부 안 될 때 · 엑셀/시트)

`.md`는 Miro AI에 **파일 첨부가 안 되는 경우가 많음** (로컬만 있거나 형식 미지원). 아래가 더 편함.

### 0) AI 와이어프레임 (로사님이 안 그림) — **먼저 이것**

**파일:** [`wireframe-screens.html`](wireframe-screens.html)

- 탐색기에서 더블클릭 → 브라우저에 **폰 네모 8장** (안에 버튼·리스트·골라보기 위치).
- **스크린샷** 찍어 Miro/PDF에 붙이면 됨. 인쇄(Ctrl+P) → PDF 저장도 가능.

### 1) 구글 시트 → 엑셀 다운로드 (추천)

1. PC에서 [`docs/templates/wireframe-frames-for-sheet.csv`](../templates/wireframe-frames-for-sheet.csv) 열기 (또는 탐색기에서 더블클릭).
2. **구글 시트** 새 스프레드시트 → **파일 → 가져오기 → 업로드** → 이 CSV 선택 → **새 시트**로 가져오기.  
   (또는 시트에 탭 하나 더 만들고 `와이어프레임` 탭으로 붙여 넣기.)
3. **파일 → 다운로드 → Microsoft Excel(.xlsx)** → 엑셀 파일 생김.

CSV **컬럼명은 전부 한글** (`로사님_화면이름`, `시즌_지금` …). 영어는 `화_id`·`presentation` 등 **시트와 맞는 것만** 열에 적혀 있음.

**시즌_지금 = `지금`** 행만 필터하면 Miro·오늘 작업용 **약 15행**.

### 2) Miro AI에 넣기

- 시트에서 **`로사님_화면이름` 열 + `다음화면` 열** 드래그 복사 → Miro AI 채팅에 **붙여넣기**.  
- 또는 아래 **한글 프롬프트**만 (첨부 없이) — [curriculum-spine.md](curriculum-spine.md) 「지금 당장」 참고.

### 3) 저(AI)에게 공유

- **「편의점2 골라보기 이상해」** — 파일 없이 OK.  
- 시트 붙여넣기: `와이어프레임` 탭에서 해당 **행 한 줄**만 복사해도 됨.

### 4) 안 되는 것

- Miro가 **GitHub md 링크**를 자동으로 읽지는 않음.  
- **콘텐츠 시트(`situations`)** 와 이 와이어프레임 표는 **탭 분리** 권장 (역할이 다름).

---

## Miro 보드 구성 (추천)


| 영역                 | 프레임 ID 접두사 | 개수(대략)       |
| ------------------ | ---------- | ------------ |
| 앱 껍데기 (하단 탭)       | `APP-`     | 4            |
| 단어 탭 — 공통 템플릿      | `W-TPL-`   | 9            |
| 단어 탭 — 시리즈·에피소드 목록 | `W-LIST-`  | 4            |
| 단어 탭 — 화별 인스턴스     | `W-EP-`    | 7화 × (해당 흐름) |
| 맵 탭                | `M-`       | 4            |
| 확인·갤러리 탭           | `T-` `G-`  | 각 1          |


---

## 0. 범례 (Miro에 맨 위 한 칸)


| 기호             | 뜻                                                                           |
| -------------- | --------------------------------------------------------------------------- |
| `phase`        | 단어 탭 **안** 화면 상태 (`series` `episodes` `intro` `auto` `situation` `word` `kanji`) — **`series` ≠ 하단 탭 갤러리** |
| `presentation` | 시트·JSON (`intro` `auto` `event`) — **에피소드 진입 방식**                           |
| →              | 사용자가 가는 다음 화면                                                               |
| 🔒             | 이전 화 미완료 시 잠금 (`episode-done`)                                              |
| **시즌**         | 이번 파일럿에서 「끝」 목표                                                             |


---

## 1. 앱 껍데기 (`APP-`)

하단 탭 4개. 단어 탭 안만 아래에서 상세.


| 프레임 ID   | Miro 제목 (로사님 말) | 앱 `tab`   | 비고                           |
| -------- | --------------- | --------- | ---------------------------- |
| `APP-01` | **단어 탭** (기본)   | `word`    | `WordScreen` — 이 문서 **2~4절** |
| `APP-02` | **맵 탭**         | `map`     | 5절                           |
| `APP-03` | **확인 탭**        | `test`    | 6절 · 단어 퀴즈                   |
| `APP-04` | **갤러리 탭**       | `gallery` | 6절 · 수집 (파일럿 얕음)             |


상단 공통: 진도 바 `learned / words.length` · (맵 한자 플레이 중엔 탭 바 숨김 가능)

---

## 2. 단어 탭 — 공통 템플릿 (`W-TPL-`)

**에피소드마다 반복**되는 화면. Miro에서는 템플릿 1벌 + 화 옆에 `id` 스티커.


| 프레임 ID               | Miro 제목             | `phase`               | 화면에 있는 것                    | 시트·데이터                                                 |
| -------------------- | ------------------- | --------------------- | --------------------------- | ------------------------------------------------------ |
| `W-TPL-SERIES`       | **시리즈 목록**          | `series`              | 편의점·역·길 카드, N화              | `situations` `series_id` `series_title_ko` `thumbnail` |
| `W-TPL-EPISODES`     | **에피소드 목록**         | `episodes`            | ○화 리스트, 완료·🔒·「선택」뱃지(auto)  | `episode` `title_ko` `id`                              |
| `W-TPL-INTRO`        | **말풍선 인트로** (있을 때만) | `intro`               | 배경+일러, 대사 JA/KO, 다음/건너뛰기    | `dialogue_*_ja/ko` → `dialogues[]`                     |
| `W-TPL-SITUATION`    | **상황 화면** (일러+리스트)  | `situation`           | 큰 `image`, 단어·한자 리스트, ←에피소드 | `image` `kanji_`* `selectable_`*                       |
| `W-TPL-AUTO-PROMPT`  | **골라보기 — 대기**       | `auto` step `prompt`  | 배경+캐릭터, 이름, 하단 **골라보기** 버튼  | `selectable_1` 테마, `auto_prompt_`*                     |
| `W-TPL-AUTO-CHOICE`  | **골라보기 — 선택**       | `auto` step `choice`  | 「뭐가 좋을까?」+ 단어 버튼들           | `selectable_2`~ (선택지)                                  |
| `W-TPL-AUTO-SUMMARY` | **골라보기 — 반응 후**     | `auto` step `summary` | 말풍선 반응, 단어·한자 리스트, 다음 화     | `auto_reaction_`*                                      |
| `W-TPL-WORD`         | **단어 카드**           | `word`                | 읽기·뜻·예문·학습 처리               | `words` 시트                                             |
| `W-TPL-KANJI`        | **한자 카드**           | `kanji`               | 한자 정보·관련 단어                 | `kanji` 시트                                             |


**오버레이 (어디서나):** `W-TPL-WORD`, `W-TPL-KANJI` — 상황·auto 요약·맵 등에서 단어/한자 탭하면 위로 덮임.

---

## 3. 단어 탭 — 시리즈·목록 (`W-LIST-`)

`W-TPL-SERIES` / `W-TPL-EPISODES`의 **인스턴스** (카드 내용만 다름).


| 프레임 ID           | Miro 제목             | `series_id` | 에피소드 수 | 비고                       |
| ---------------- | ------------------- | ----------- | ------ | ------------------------ |
| `W-LIST-conbini` | 에피소드 목록 · **편의점**   | `conbini`   | 5      | 편의점1~5                   |
| `W-LIST-station` | 에피소드 목록 · **역·지하철** | `station`   | 1      | `station_wayfinding`     |
| `W-LIST-street`  | 에피소드 목록 · **길거리**   | `street`    | 1      | `michi_step`             |
| `W-LIST-SERIES` | 시리즈 목록 (전체)         | —           | 3시리즈   | `W-TPL-SERIES`와 동일 레이아웃 |


---

## 4. 단어 탭 — 화별 인스턴스 (`W-EP-`)

**한 화 = `situations.id` 한 줄.** Miro에서 화마다 **실제로 거치는 프레임**을 화살표로 연결.

### 4.1 편의점 시리즈


| 프레임 ID                  | Miro 제목            | `id`               | ep  | `presentation` | 실제 사용자 흐름 (지금 앱)                       | 시즌     |
| ----------------------- | ------------------ | ------------------ | --- | -------------- | -------------------------------------- | ------ |
| `W-EP-conbini_drinks`   | 편의점1 · 음료          | `conbini_drinks`   | 1   | `intro` ※      | `W-TPL-SITUATION` 직행 ※대사 없음            | **시즌** |
| `W-EP-conbini_onigiri`  | 편의점2 · 오니기리 · 골라보기 | `conbini_onigiri`  | 2   | `auto`         | PROMPT → CHOICE → SUMMARY → (단어/한자 카드) | **시즌** |
| `W-EP-conbini_bread`    | 편의점3 · 빵 · 골라보기    | `conbini_bread`    | 3   | `auto`         | 동일                                     | **시즌** |
| `W-EP-conbini_sandwich` | 편의점4 · 샌드 · 골라보기   | `conbini_sandwich` | 4   | `auto`         | 동일                                     | 나중     |
| `W-EP-conbini_cashier`  | 편의점5 · 계산          | `conbini_cashier`  | 5   | `event`        | `W-TPL-SITUATION` (이벤트형 일러+리스트)        | 나중     |


※ **편의점1:** 기획상 `intro`이나, `dialogue_`*가 비어 있으면 인트로 UI 없이 **상황 화면**만 나옴. Miro에 둘 다 그릴 경우: `W-EP-conbini_drinks-A` 인트로(선택) / `W-EP-conbini_drinks-B` 상확(실제).

**편의점2·3·4 auto 상세 (프레임 3장씩):**

```text
W-TPL-AUTO-PROMPT  --[골라보기]-->  W-TPL-AUTO-CHOICE  --[단어 탭]-->  W-TPL-AUTO-SUMMARY
                                              |                                    |
                                              +--------> W-TPL-WORD / KANJI <-------+
```

- `selectable_1` = 테마 단어 (골라보기 **목록에 안 나옴**, 프롬프트용)
- 선택지 = `selectable_2`~

---

## 5. 단어 탭 — 전체 흐름도 (Miro 화살표용)

```mermaid
flowchart TD
  subgraph shell [앱]
    APP01[APP-01 단어 탭]
  end
  G[W-TPL-SERIES 시리즈 목록]
  E[W-TPL-EPISODES 에피소드 목록]
  I[W-TPL-INTRO 말풍선]
  S[W-TPL-SITUATION 상황]
  AP[W-TPL-AUTO-PROMPT]
  AC[W-TPL-AUTO-CHOICE]
  AS[W-TPL-AUTO-SUMMARY]
  WC[W-TPL-WORD]
  KJ[W-TPL-KANJI]

  APP01 --> G
  G --> E
  E -->|presentation auto| AP
  AP --> AC
  AC --> AS
  E -->|presentation intro + 대사 있음| I
  I --> S
  E -->|intro 대사 없음 또는 event| S
  S --> WC
  S --> KJ
  AS --> WC
  AS --> KJ
  AS -->|다음 화| E
  S --> E
  AS --> E
  WC --> S
  WC --> AS
  KJ --> WC
  KJ --> S
```



---

## 6. 맵 탭 (`M-`) — 전체 지도 (얕게)


| 프레임 ID | Miro 제목      | 모드              | 비고              |
| ------ | ------------ | --------------- | --------------- |
| `M-01` | 맵 · **구역 맵** | `mapMode=zone`  | 음식·교통 등 구역 카드   |
| `M-02` | 맵 · 구역 상세    | zone 선택 후       | 그 구역 단어·진도 링    |
| `M-03` | 맵 · **한자 맵** | `mapMode=kanji` | 마작패·허브·점수 (플레이) |
| `M-04` | 맵 · 빈 상태     | —               | 배운 한자 없을 때 안내   |


단어 탭에서 학습한 `learned` / `learnedKanji`가 맵에 반영됨 — **파일럿 시즌 밖**이면 프레임만 두고 연결선 생략 가능.

---

## 7. 확인·갤러리 (`T-` `G-`)


| 프레임 ID | Miro 제목    | 비고                                   |
| ------ | ---------- | ------------------------------------ |
| `T-01` | 확인 탭 · 퀴즈  | `TestScreen`                         |
| `G-01` | 갤러리 탭 · 수집 | `GalleryScreen` · PRD 갤러리 보상과 1:1 아님 |


---

## 8. Miro에 붙일 때 체크리스트

- 프레임 제목 = **로사님 말** (예: 편의점2 골라보기)
- 설명란에 `id` · `phase` · `presentation` 한 줄
- **시즌** 화(1~3)는 색/스티커로 표시
- 편의점1은 **실제 경로**(상황 직행 vs 인트로) 로사님이 확인한 쪽만 굵은 화살표
- spine [로사님 말 ↔ 앱 용어](curriculum-spine.md#단어-탭--로사님-말--앱시트-용어-먼저-이걸-맞춤) 표를 Miro 범례 옆에 링크

---

## 9. 프레임 개수 요약 (복사용)


| 구분               | ID 예시                       | 장수          |
| ---------------- | --------------------------- | ----------- |
| 앱 탭              | APP-01~04                   | 4           |
| 단어 공통 템플릿        | W-TPL-*                     | 9           |
| 단어 목록 인스턴스       | W-LIST-*                    | 4           |
| 편의점1             | drinks × (상황 ± 인트로)         | 1~2         |
| 편의점2~4 auto      | 각 3 (prompt/choice/summary) | 9           |
| 편의점5             | cashier 상황                  | 1           |
| 역·길              | 각 상황                        | 2           |
| 맵                | M-01~04                     | 4           |
| 확인·갤러리           | T-01, G-01                  | 2           |
| **합계 (전부 그릴 때)** |                             | **약 35~36** |


**최소 v0 (시즌만):** APP-01 + W-TPL-SERIES + W-LIST-conbini + W-TPL-EPISODES + (drinks 상황 1) + (onigiri·bread auto 각 3) + WORD/KANJI 템플릿 2 ≈ **15프레임**.

---

관련: [curriculum-spine.md](curriculum-spine.md) · [kanji-map-rules.md](kanji-map-rules.md) · [sheet-schema.md](sheet-schema.md)