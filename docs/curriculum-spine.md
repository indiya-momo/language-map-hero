# 커리큘럼 스파인 (Curriculum Spine)

**한자·단어를 몇 화에서 처음 등장시킬지** 정하는 기획 뼈대 문서입니다.  
앱은 이 파일을 **읽지 않습니다**. `kanji_inventory` / `word_inventory`와 함께 쓰며, 로사·AI가 같은 화에 같은 항목을 고르게 합니다.

**운영 원칙 (A):** 이 문서(뼈대) → 구글 시트 → `npm run sync-data` → `public/data/*.json` 확인 → 앱.  
`situations.local.json`은 시트가 망가졌을 때만 쓰고, `sheet:push` 후 시트와 맞추면 삭제합니다.

---

## 로사님 작업 순서 (당장 할 것 — 여기부터)

**손 놓지 않으려면** 아래 **「지금 당장」** 부터. 큰 그림은 다음 절.

### 순서 (시즌 목표)


| #     | 할 일                                                                                  | 끝났다고 말할 때                                                |
| ----- | ------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| **1** | **와이어프레임** — [wireframe-screens.html](wireframe-screens.html) **전체 앱** (단어·맵·확인·갤러리) | 편의점 1~3 **시즌** + 나머지 화면 있음 · 시트 id 병기                    |
| **2** | **시트 sync 습관** — 시트 ↔ `sync-data` ↔ JSON 한 줄 구글클라우드 프로젝트 API필요                       | `.env` `SPREADSHEET_ID` · sync 후 JSON 확인이 **기본**         |
| **3** | **편의점 1~3 제대로** — 1·2 습관 들이며 화마다 **「화 하나 끝」** 체크                                     | `conbini_drinks` → `conbini_onigiri` → `conbini_bread` 순 |


편의점 4~5·MAP·PRD 전체 루프는 **이번 시즌 밖** → [아이디어 주차장](#아이디어-주차장-하다-보면-늘는-것).

---

### 지금 당장 (오늘·이번 세션 — 체크만 해도 됨)

**오늘 모드:** [x] **1. 와이어프레임 v0** (착수·HTML 상세화까지 — 2026-05-20 세션 종료)

- **[wireframe-screens.html](wireframe-screens.html)** 더블클릭 → **전체** 와이어프레임 (단어 탭 전 화 + 맵·확인·갤러리)
- 마음에 들면 스크린샷 → Miro/PDF · 싫은 화면 **한글 제목**만 말해 주면 AI가 HTML 수정
- (선택) 체크리스트: [wireframe-miro-frames.md](wireframe-miro-frames.md) · [wireframe-frames-for-sheet.csv](templates/wireframe-frames-for-sheet.csv)
- 끝나면 **「오늘 대상」** 에 적기: `편의점2 · 오니기리 · 골라보기 — 선택`

**다음 세션 후보** (오늘 안 해도 됨 — 순서만 기억):

- **2번** `.env`에 쓰는 시트 ID 확인 → `npm run sync-data` → `public/data/situations.json`에서 `conbini_onigiri` 한 줄 눈으로 확인
- **3번** 편의점1 **「화 하나 끝」** ([아래 체크리스트](#화-하나-끝-데이터연출-통과)) 통과 후 2 → 3

**막히면:** 와이어프레임은 **완벽 X** · 편의점 **1~3만** · 30분 안에 v0면 충분.

---

## 지금 단계 (큰 그림 — 먼저 읽기)

**지금 만드는 것 ≠ PRD에 그린 완성 앱 전체.**


|            | 지금 (2026 파일럿)                     | PRD 목표 (나중)                     |
| ---------- | --------------------------------- | ------------------------------- |
| 범위         | **편의점 1~5** (+ 역·길 일부) 콘텐츠·화면 맞추기 | VOCA↔MAP↔TEST↔GALLERY **전체 루프** |
| 앱 상태       | **프로토타입** — 단어 탭·맵 등 일부만 동작       | EXP·레벨·갤러리 보상 등                 |
| 로사님 오늘 할 일 | **한 화·한 화면** 데이터·연출 통과            | 제품 전체 UX 통일 (한 번에 X)            |


**헷갈리지 말 것**

- 「골라보기가 안 돼」= 보통 **편의점 한 화** 문제이지, PRD 전체 실패가 아님.
- 시트·JSON을 맞춰도 **PRD 루프가 완성된 것은 아님**.
- **와이어프레임:** [wireframe-screens.html](wireframe-screens.html) — 로사님 말 + **시트 열·id**가 화면 옆에 병기됨.

### 이름·탭·코드 (2026-05 통일 — spine·앱·와이어프레임 동일)


| 로사님이 부르는 말                  | 시트                               | 앱 (개발만)                | **아닌 것**                            |
| --------------------------- | -------------------------------- | ---------------------- | ----------------------------------- |
| **시리즈 목록** (편의점·역·길 카드)     | `series_id` `series_title_ko`    | `phase` = `**series`** | ~~`phase=gallery`~~ · **하단 「갤러리」탭** |
| **에피소드 목록 · 편의점**           | `id` `episode` `title_ko` …      | `phase` = `episodes`   | —                                   |
| **편의점1 · 음료** (화 이름)        | 행 `id=conbini_drinks`            | —                      | `편의점1`만 (주제 빠짐)                     |
| **편의점2 · 오니기리 · 골라보기 — 선택** | `selectable_2` `w_tunama` …      | `auto` 안 단계            | `phase` 열 없음                        |
| **상황 화면** (일러+리스트)          | `image` `kanji_`* `selectable_`* | `phase` = `situation`  | 시트에 `situation` 열 없음                |
| **갤러리 탭** (하단 네 번째)         | (수집·별도)                          | `tab` = `gallery`      | **시리즈 목록** · PRD **GALLERY** 루프     |


**화 이름 규칙:** `편의점{번호} · {주제}` (가운뎃점 · 띄어쓰기 통일). 골라보기는 `· 골라보기 — 대기/선택/반응 후` 붙임.

**문서·작업 층 (위 → 아래)**

```text
PRD 한 줄 (왜 만드는지)
  → 완성 제품 그림 (전체 루프)     … 아직 앱 1:1 아님
  → 화면 지도 (와이어프레임)       … 로사님 말 = 어느 화면
  → 이 문서 (curriculum-spine)    … 몇 화에 뭐 debut
  → 시트 → sync → JSON            … 앱이 읽는 데이터
  → 앱 화면                       … 오늘 눈으로 보는 것
```

---

## 오늘의 작업 · 완료 정의 (로사님이 채움)

매번 작업 시작 전에 **오늘 모드** 하나만 고르고, 끝날 때 **완료**를 체크합니다.  
AI·개발에게도 먼저 이걸 말합니다. (예: 「오늘은 편의점2 · 오니기리 · 골라보기 — 선택만」)

### 오늘 모드 (하나만)

- **화면 지도** — 와이어프레임·용어 맞추기 (코드/시트 손대기 전)
- **편성** — spine 표·인벤토리 `debut` 정리
- **시트·JSON** — 시트 수정 → `sync-data` → JSON 확인
- **한 화 연출** — 앱에서 **로사님 말로 한 화면**만 (예: 편의점2 · 오니기리 · 골라보기 — 선택)
- **MAP 연동** — 이번에 넣은 단어 `reading_part` + 맵 탭
- **인프라** — `sheet:push` 설정, `.env` 시트 ID

**오늘 대상 (적기):**  
예) 편의점2 · 오니기리 · 골라보기 — 선택 (`conbini_onigiri`)

### 화 하나 “끝” (데이터·연출 통과)

해당 `id` · 로사님 화면 이름: `________________________`

- spine **공식 화 표**와 `episode` · `presentation` 일치
- `npm run sync-data` 후 `situations.json` 해당 행 OK (`selectable_*`, `kanji_*`)
- `words.json` / `kanji.json` — `debut_situation_id`, `word` 비음, `reading_part`(맵용)
- 앱 **단어 탭**에서 그 **화면만** 통과 (로사님 말로 말한 그 화면)
- (필요 시) **맵 탭** — 이번 화 단어 한두 개만 확인
- `situations.local.json` 응급 썼으면 → `sheet:push` → local에서 해당 id **삭제**

### 오늘은 안 함 (범위 밖이라고 써 두기)

- PRD 전체 루프 (EXP, TEST 본격 연동 등)
- 단어 탭 **다른 화** / 다른 `presentation`
- MAP 대규모 규칙 변경
- UI 전체 리디자인

**메모:**  

---

## 아이디어 주차장 (하다 보면 늘는 것)

작업하다 보면 **좋은 아이디어가 계속 붙는 것**은 정상입니다 (특히 기획·작가).  
주차장은 아이디어를 **막는 게 아니라**, **「이 화는 닫았다」** 뒤에 새 아이디어가 **다시 그 화를 열지 않게** 하는 곳입니다.

### 규칙 (짧게)

1. **닫은 화** (`화 하나 “끝”` 체크 통과) — 그 `id`·그 화면은 **파일럿 기준으로 더 안 건드림**.
2. 새 아이디어는 **여기(아래) 또는 별도 메모**에만 적기 — **「나중에 / 다음 버전」**.
3. **PRD·큰 방향**은 바뀔 수 있음 — 바뀐 내용은 **다음 화·다음 스프린트**에만 넣기.
4. 오늘 손대는 화 **한 개**만 — `오늘 대상`에 없는 아이디어는 **오늘은 안 함**으로 보냄.

### 적는 곳 (하나만 정해 두기)

- 이 문서 **아래 메모** / 노트 / 시트 `memo` 열 / `docs/backlog.md` 등 **한 곳**만 씀.

### 주차장 (자유 메모)


| 날짜  | 아이디어 (한 줄) | 어느 화·탭 관련? | 넣을 때기 (나중에) |
| --- | ---------- | ---------- | ----------- |
|     |            |            |             |
|     |            |            |             |


**예:** 「편의점3 빵 — 선택 후 모모 대사 더 길게」→ `conbini_bread` / **다음 버전**  
**예:** 「MAP에서 구역마다 색 다르게」→ 맵 탭 / **편의점 시리즈 닫은 뒤**

---

## 왜 있는지

- **난이도**는 “매 화마다 전부 새 수업”이 아니라 **첫 등장 시점**으로 조절합니다.
- **복습(review)** 은 명시합니다. 이미 본 한자·단어는 뒤 화에서 `review`로만 넣습니다.
- 나중에 편의점·역·길 등을 늘려도, 앞에서 만난 것과 **겹치지 않게** 계획합니다.

**해금(unlock)** 과 **커리큘럼(첫 등장)** 은 다릅니다.


| 구분           | 의미                             | 어디에 적나                                         |
| ------------ | ------------------------------ | ---------------------------------------------- |
| 해금           | 이전 화를 **한 번 플레이 완료**하면 다음 화 열림 | 앱 `localStorage` (`language-map-episode-done`) |
| 첫 등장 (debut) | 이 한자·단어를 **처음 가르치는 화**         | 인벤토리 `debut_situation_id` / 시트 `words`·`kanji` |


---

## 공식 화 목록 (편의점·역·길)

**이 표가 뼈대입니다.** 시트 `situations`·sync 후 JSON의 `episode`·`presentation`과 **반드시 같아야** 합니다.  
아래 예시 절이 이 표와 다르면 **옛 초안**으로 보지 마세요.


| 화 이름 (로사님·와이어프레임) | 상황 id (`debut_situation_id`) | `episode` | `presentation` | 비고                          |
| ----------------- | ---------------------------- | --------- | -------------- | --------------------------- |
| **편의점1 · 음료**     | `conbini_drinks`             | 1         | `intro`        | 앱: 대사 없으면 **상황 화면** 직행      |
| **편의점2 · 오니기리**   | `conbini_onigiri`            | 2         | `auto`         | 골라보기 3단 (시트 `selectable_*`) |
| **편의점3 · 빵**      | `conbini_bread`              | 3         | `auto`         | 동일                          |
| **편의점4 · 샌드위치**   | `conbini_sandwich`           | 4         | `auto`         | 동일                          |
| **편의점5 · 계산**     | `conbini_cashier`            | 5         | `event`        | 상황 화면(일러+리스트)               |
| 역 1               | `station_wayfinding`         | (시트 확인)   | (시트 확인)        |                             |
| 길 1               | `michi_step`                 | (시트 확인)   | (시트 확인)        |                             |


---

## 화 이름 짓기 (Stage naming)

- 인벤토리(`word_inventory` / `kanji_inventory`)에는 `**debut_situation_id`만** 넣으면 됩니다. (= 위 표의 상황 id)
- 시리즈 이름·몇 화인지·`intro`/`auto`/`event` 는 `**situations` 시트 행**에 둡니다 (`series_id`, `episode`, `presentation`).

---

## 단어 역할 (`word_role`, `word_inventory` 전용)


| 값 (`word_role`) | 뜻                                 |
| --------------- | --------------------------------- |
| `new`           | 이 화에서 **처음** 가르치는 단어 (메인)         |
| `review`        | 이전 화에서 이미 debut 한 단어·한자 → **복습만** |
| `stretch`       | 조금 어려워도 여행에 쓰임 → **가끔만**          |


---

## 한자 debut 규칙

- 한 글자(한자)당 **첫 등장 화는 하나**만: `debut_situation_id`.
- 뒤 화에서 같은 한자가 나오면, 단어는 `word_role=review` 로 두거나 짧게만 언급합니다.  
(예: 오니기리에서 肉 debut → 샌드에서 肉 포함 단어는 `review`)

---

## 편의점1 · 음료 (`conbini_drinks`, `intro`)


| 종류       | 항목               | 첫 등장             | 메모                                                  |
| -------- | ---------------- | ---------------- | --------------------------------------------------- |
| 한자 (new) | 水, 茶, 牛, 乳       | `conbini_drinks` |                                                     |
| 단어 (new) | お水, お茶, 牛乳, 緑茶 … | `conbini_drinks` | `situations`의 `selectable_*`·`word_inventory`와 맞출 것 |


---

## 편의점2 · 오니기리 (`conbini_onigiri`, `auto`)


| 종류       | 항목                    | 첫 등장              | 메모                                     |
| -------- | --------------------- | ----------------- | -------------------------------------- |
| 한자 (new) | 握, 鮭, 明, 太, 梅, 天, 牛 … | `conbini_onigiri` | JSON `kanji_1`~ 참고                     |
| 단어 (new) | お握り, ツナマヨ, 明太, 梅干し …  | `conbini_onigiri` | `selectable_1`=테마(`w_onigiri`), 2~=선택지 |


---

## 편의점3 · 빵 (`conbini_bread`, `auto`)


| 종류       | 항목                | 첫 등장            | 메모                       |
| -------- | ----------------- | --------------- | ------------------------ |
| 한자 (new) | 餡, 焼, 食, 塩 …      | `conbini_bread` |                          |
| 단어 (new) | パン, クリームパン, 餡パン … | `conbini_bread` | `selectable_1`=`w_bread` |


---

## 편의점4 · 샌드위치 (`conbini_sandwich`, `auto`)


| 종류             | 항목                | 첫 등장               | 메모                       |
| -------------- | ----------------- | ------------------ | ------------------------ |
| 한자 (new)       | 海, 老, 玉, 子 …      | `conbini_sandwich` |                          |
| 단어 (new)       | 海老, 玉子, ハム, チーズ … | `conbini_sandwich` |                          |
| 한자·단어 (review) | 이전 화에서 debut 한 것  | 이전 id              | 예: 肉 — 오니기리 이후면 `review` |


---

## 편의점5 · 계산 (`conbini_cashier`, `event`)


| 종류       | 항목                       | 첫 등장              | 메모                     |
| -------- | ------------------------ | ----------------- | ---------------------- |
| 한자 (new) | 一, 二, 三, 十, 百, 合, 計, 願 … | `conbini_cashier` | 시트·JSON 정리 중이면 표부터 맞추기 |
| 단어 (new) | 計算, 合計 …                 | `conbini_cashier` |                        |


---

## 로사님이 확인하는 방법 (한 화씩) — 1~5

앱 코드를 몰라도, **아래 순서**만 지키면 “뭘 놓쳤는지”가 보입니다.


| 단계    | 무엇             | 확인                                                             |
| ----- | -------------- | -------------------------------------------------------------- |
| **1** | 데이터 진실         | `npm run sync-data` 후 `public/data/*.json` (시트+local 합성 결과)    |
| **2** | 시트 품질          | JSON에서 `selectable_*`=`w_` id, `kanji_*`=한 글자, `word` 비어 있지 않음 |
| **3** | spine ↔ 데이터    | 공식 화 표 = JSON `id`·`episode`·`presentation`                    |
| **4** | 단어 탭 **어느 화면** | 로사님 말 (예: 편의점2 · 오니기리 · 골라보기 — 선택) — 아래 용어 표                   |
| **5** | MAP 연동         | `words`의 `reading_part_*` + 맵 탭 가볍게 (아래 절)                     |


**한 화 상세 (3·데이터):**

1. **위 공식 화 목록** — id·episode·presentation
2. `**public/data/situations.json`** — 해당 `id` 한 행 (`selectable_*`, `kanji_*`)
3. `**public/data/words.json`** — `debut_situation_id` = 그 id 인 단어, `word_role`
4. `**public/data/kanji.json`** — `debut_situation_id` = 그 id 인 한자

2~4가 맞으면 **이 화 콘텐츠가 앱에 들어간 것**입니다. 4·5는 **그 다음** 검수입니다.

---

## 작업 순서 (Operating rules)

1. **이 문서**에 화별 표 짧게 계획 (공식 화 목록 갱신).
2. **인벤토리**에 복사: `debut_situation_id` (+ 단어는 `word_role`).
3. **초안**: 인벤토리에서 `debut_situation_id` = 이번 상황 id 만 필터.
4. **확정** → 앱 시트 `situations` / `words` / `kanji` → `npm run sync-data` → JSON 확인.
5. 인벤토리 `status=used` 등으로 “반영됨” 표시.
6. 같은 한자를 두 화에서 **new** 로 두지 않기 → 뒤 화는 `review`.

---

## 새 화 체크리스트 (AI·사람 공통)

**편성·데이터 (1~3)**

- 이번 화 **new** 한자는 전부 `debut_situation_id` = 이 상황 id 이고, 인벤토리에 **더 이른 debut 없음**
- **review** 단어·한자는 **이전 화**에서 이미 debut 됨
- **new** 단어는 화당 대략 4~8개 (auto 선택지가 읽기 좋게)
- `situations` 행에 `series_id`, `episode`, `presentation` 있음 (인벤토리에는 없음)
- `npm run sync-data` 후 JSON에서 이 `id` 행 확인 (`local` 응급만, push 후 비우기)

**단어 탭 — 어느 화면 (4)**

- 로사님·AI가 **같은 화면 이름** 씀 (예: 「편의점2 · 오니기리 · 골라보기 — 선택」= 행 `conbini_onigiri`, `presentation=auto`)
- 공식 화 표의 `presentation`과 시트·JSON이 같음
- 앱에서 **그 화면만** 열어 확인 (`intro` 말풍선 / `auto` 골라보기 / 상황 카드 등)

**MAP·단어 품질 (5)**

- 2글자 이상 **new** 단어는 `reading_part_`* + `reading_part_*_type` 있음 (`docs/sheet-schema.md`)
- 가타카나 전용 단어는 맵에 안 나오는 것이 정상인지 인지
- 단어 카드에서 학습 처리되면 맵에 `learned` / `learnedKanji` 반영되는지 (맵 탭 한번)

---

## 단어 탭 — 로사님 말 ↔ 앱/시트 용어 (먼저 이걸 맞춤)

**핵심:** 문제는 “모드가 많아서”만이 아니라, **같은 화면을 부르는 말이 달랐던 것**입니다.  
로사님은 **눈에 보이는 말**로 말하고, 개발·시트는 **코드 이름**으로 말합니다. 대화·검수 전에 **아래 표**로 맞춥니다.

### 화면에서 보이는 것 (로사님이 이렇게 말하면 됨)


| 로사님이 보는 화면              | 로사님이 쓰는 말 (예)               | 앱·문서 쪽 이름                                               | 데이터와 연결                                                   |
| ----------------------- | --------------------------- | ------------------------------------------------------- | --------------------------------------------------------- |
| 단어 탭 맨 처음, `편의점` `역` 카드 | **시리즈 목록**                  | `phase` = `**series`** · `series_id`                    | `situations` `series_id` `series_title_ko` (≠ 갤러리 탭)      |
| `편의점` 누른 뒤 목록           | **에피소드 목록** · **편의점 시리즈 안** | 시트 `series_id`=conbini, `episode`=1·2…                  | **편의점1 · 음료**, **편의점2 · 오니기리** … (각 행 = `situations` 한 줄) |
| 한 화 들어간 뒤 (대사만)         | **편의점1 · 음료** (말풍선)         | `presentation` = **intro**                              | `dialogue_`*                                              |
| 한 화 들어간 뒤 (골라보기)        | **편의점2 · 오니기리 · 골라보기 — ○○** | `presentation` = **auto**                               | `selectable_1`(테마) `selectable_2`~(버튼) `auto_reaction_*`  |
| 한 화 들어간 뒤 (일러+리스트)      | **상황 화면** (예: 편의점1 · 음료)    | 시트 `presentation` **intro/event** · 앱 `phase`=situation | `image`, `kanji_`*, `selectable_*` (시트에 `phase` 없음)       |
| 단어 눌러 카드                | **단어 카드**                   | `phase` = word                                          | `words` 시트                                                |
| 한자 눌러 카드                | **한자 카드**                   | `phase` = kanji                                         | `kanji` 시트                                                |


**시리즈(series)** = `편의점`, `역` 같이 묶는 **큰 덩어리**. 시트 `series_id` (예: `conbini`).  
**에피소드(episode)** = 그 안의 **1화**. 시트 `episode` + `id` (예: `conbini_onigiri` = **편의점2 · 오니기리**).  
**상황(situation)** — **두 뜻** (헷갈리기 쉬움):


| 뜻                    | 로사님 말               | 시트·코드                                              |
| -------------------- | ------------------- | -------------------------------------------------- |
| **① 에피소드 한 덩어리**     | 「편의점2 · 오니기리 **화**」 | `situations` **한 행** · `id` = `conbini_onigiri`    |
| **② 화면 종류 (일러+리스트)** | 「**상황 화면**」         | 앱만: `phase` = **situation** (시트에 `phase` 열 **없음**) |


### 시트에 쓰는 것 vs `phase` (로사님은 **시트 열만** 보면 됨)

`**phase`는 시트에 안 씁니다.** 앱이 화면을 바꿀 때 쓰는 **내부 이름**입니다.


| 로사님이 보는 화면                   | 시트 `situations`에 쓸 것                                            | 앱 `phase` (외울 필요 없음)               |
| ---------------------------- | --------------------------------------------------------------- | ---------------------------------- |
| 시리즈 목록                       | (행 여러 개의 `series_id` `series_title_ko`)                         | `series`                           |
| 에피소드 목록 · 편의점                | `title_ko` `episode` `id` …                                     | `episodes`                         |
| **편의점1 · 음료** 말풍선 먼저         | `presentation` = `**intro`** + `dialogue_*`                     | `intro` → (끝나면) `situation`        |
| **편의점1 · 음료** 일러+리스트만 (지금 앱) | 같은 행 + `image` `kanji_*` `selectable_*` (`dialogue` 비면 말풍선 생략)  | `**situation`**                    |
| **편의점2 · 오니기리** 골라보기         | `presentation` = `**auto`** + `selectable_*` `auto_reaction_*`  | `auto` (안에서 대기/선택/반응 — `phase` 아님) |
| **편의점5 · 계산** 같은 일러+리스트      | `presentation` = `**event`** + `image` `kanji_*` `selectable_*` | `**situation`**                    |
| 단어·한자 카드                     | `words` / `kanji` 시트                                            | `word` / `kanji`                   |


**정리:** 「상황 화면」을 고칠 때 시트에서는 `**presentation`이 intro/event인 그 행**을 열고, `**image`·`kanji_1`~~·`selectable_1**~~`를 고칩니다.`phase=situation`이라고 적을 칸은 **없습니다.**

**골라보기(`auto`)** 화는 시트에 `presentation=auto` 한 줄로 두고, 앱 안 단계(대기/선택/반응)는 **시트 열로 나뉘지 않음** — `selectable_2`~=버튼, `auto_reaction_`*=반응 대사.

### “시리즈 목록에 뭐가 안 떠” — 이렇게 말하면 됨

로사님이 **「시리즈 목록에 편의점이 안 보여」**라고 하면, AI·개발은 아래부터 보면 됩니다 (코드 말 먼저 X).

1. **단어 탭** 맞는지 (맵/확인 탭 아님)
2. `npm run sync-data` 했는지
3. `public/data/situations.json`에 `series_id`·`series_title_ko` 있는 행이 **한 줄이라도** 있는지
4. spine **공식 화 표**에 있는 `id`가 JSON에 있는지

반대로 AI가 **「presentation이 auto라서…」**만 말하면, 로사님 입장에선 **어느 화면인지** 안 잡힙니다.  
**「편의점2 · 오니기리 · 골라보기 — 선택」**처럼 **화 이름+단계**로 말해야 합니다. (`presentation`만 말하지 않기)

### 화면 종류가 여러 개인 이유 (용어 맞춘 뒤)

에피소드 **한 화**를 열면, 시트 `presentation`에 따라 **다른 화면**으로 갑니다. UX를 한 번에 통일하는 문제와 별개로, **검수도 화면마다** 다릅니다.


| `presentation` | 로사님 말 (예)                         | 시트에서 특히 볼 것                                             |
| -------------- | --------------------------------- | ------------------------------------------------------- |
| `intro`        | **편의점1 · 음료** 말풍선 (있을 때)          | `dialogue_*_ja/ko` → 없으면 **상황 화면**만                     |
| `auto`         | **편의점2 · 오니기리 · 골라보기 — 대기/선택/반응** | 아래 표 · [wireframe-screens.html](wireframe-screens.html) |
| `event`        | **편의점5 · 계산** 상황 화면               | `image`, `kanji_`*, `selectable_`*                      |


`**auto` 골라보기 3단** (시트 행 하나 · `phase` 열 없음):


| 로사님 말 (한 화면)      | 시트 열 (와이어프레임 노란 태그)                                                                    |
| ----------------- | -------------------------------------------------------------------------------------- |
| · 골라보기 — **대기**   | 배경 `series_background`/`image` · 캐릭터 `scene_character_*` · 이름 `auto_character_id`/`auto_character_key` · (시트만) `auto_prompt_ja/ko` · 테마 `selectable_1` |
| · 골라보기 — **선택**   | `selectable_2`~ → `words.id`                                                           |
| · 골라보기 — **반응 후** | 말풍선 `auto_reaction_ok_ja_1`/`auto_reaction_ok_ko_1` … · `auto_reaction_*_pose` · `kanji_*` · `selectable_*` (리스트) |
| · **편의점1 말풍선** (intro) | `dialogue_1_ja` · `dialogue_1_ko` · `dialogue_1_pose` · `dialogue_1_character_image` (2~5 동일) |


**작업·대화 순서:** spine 표에서 **몇 화·id** → 로사님 말로 **어느 화면** → sync → JSON → 앱에서 **그 화면만** 확인.

---

## PRD 전체 루프 vs 지금 앱 · MAP (콘텐츠만 넣으면 두 번째 사고)

PRD에 그려진 **완성 게임** (목표 이미지):

```text
VOCA 학습 → MAP 슬롯 자동 반영(□→■) → EXP·레벨
  → 한자 선택 → 연결 단어 → (선택) 다시 VOCA
  → 클러스터 완성 → GALLERY 보상
  → TEST 심화(■→✦)
```

**지금 앱 (2026 기준, 대략)**


| PRD                     | 지금                                                              |
| ----------------------- | --------------------------------------------------------------- |
| 단어·상황 학습 (VOCA)         | ✅ 단어 탭 (위 여러 모드)                                                |
| MAP에 배운 것 표시            | ✅ `learned` / `learnedKanji` (단어 탭에서 배우면 맵에도 반영)                |
| EXP · 레벨업               | ❌ 없음 (상단은 `배운 단어 수 / 전체` %)                                     |
| MAP → 한자 → 연결 단어 → VOCA | △ 맵·한자맵 있음, PRD 그림과 1:1 아님                                      |
| GALLERY 보상·지역 해금 (PRD)  | △ **하단 갤러리 탭** (`tab=gallery`) — **시리즈 목록**(`phase=series`)과 무관 |
| TEST → 희귀·추가 EXP        | △ 확인 탭 있음, 코어와 약하게 연결                                           |


**그래서 지금 단계 목표는**

- PRD **전체 루프 완성**이 아니라  
- **spine + 시트 + JSON + 모드별 단어 탭 통과 + MAP이 망가지지 않게** 콘텐츠 넣기.

**콘텐츠만 늘리면 MAP에서 터지는 경우 (두 번째 사고)**


| 시트·JSON 실수                     | MAP에서                                  |
| ------------------------------ | -------------------------------------- |
| 2글자+ 단어인데 `reading_part_`* 비움  | 한자 맵 좌·우·아래 규칙 깨짐                      |
| `kanji` 열 잘못                   | 허브·미니패가 엉뚱하거나 안 붙음                     |
| 가타카나만 (`readingType=katakana`) | 맵에서 **제외** (의도된 규칙)                    |
| 단어 화면에서 학습 안 함                 | `learned` / `learnedKanji` 없어서 맵에 안 보임 |
| 「처음부터」리셋                       | 단어 진도 + **맵 타일·배치** 같이 초기화             |


**MAP 검수는 별도 문서**

- `docs/kanji-map-rules.md` — 허브·훈음·배운 것만 표시  
- `docs/kanji-map-play.md` — 플레이·점수

**화 하나 넣은 뒤 루틴 (로사님)**

1. spine · sync · JSON (1~3)
2. 단어 탭 — **로사님 말로 이 화면** (예: 편의점2 · 오니기리 · 골라보기 — 선택) (4)
3. 맵 탭 — 이번 화에서 넣은 **다자 한자 단어** `reading_part` 확인 (5)

---

## 세션 기록 · 2026-05-20

**한 일**

- [wireframe-screens.html](wireframe-screens.html) — 편의점1~3·역·길 등, 화면 안에 `id`·`selectable_*`·`dialogue_*`·`auto_prompt_*`·`auto_reaction_*` 병기
- [wireframe-miro-frames.md](wireframe-miro-frames.md) · [wireframe-frames-for-sheet.csv](templates/wireframe-frames-for-sheet.csv) 추가
- [sheet-schema.md](sheet-schema.md) · [inventory-framework.md](inventory-framework.md) · [first-situation-sample.md](first-situation-sample.md) · [ai-content-prompt.md](ai-content-prompt.md) — 본문 한국어화
- spine: 골라보기 시트 열 표 보강 (`auto_character_*`, `auto_prompt_*`, `dialogue_*`)

**다음에**

- 와이어프레임 브라우저로 훑고 수정 요청 (한글 화면 이름만)
- `.env` + `sync-data` 습관 (2번)
- 편의점1 **화 하나 끝** (3번)
- [kanji-map-rules.md](kanji-map-rules.md) — 맵 탭 **구역 맵 / 한자 맵** 2단은 아직 문서 미반영 (콘텐츠 규칙은 동일)

**메모**

- 프로젝트 폴더 → 바탕 화면 이동 가능 · OneDrive 필수 아님
- AI 대화: **질문한 것만 짧게** · spine 우선

---

## 관련 문서

- [wireframe-screens.html](wireframe-screens.html) — 단어 탭 와이어프레임 (로사님 말 + 시트 열 병기)
- [wireframe-miro-frames.md](wireframe-miro-frames.md) · [wireframe-frames-for-sheet.csv](templates/wireframe-frames-for-sheet.csv) — 체크리스트·CSV
- `docs/inventory-framework.md` — 인벤토리 열 설명
- `docs/sheet-schema.md` — 앱 시트 `situations` / `words` / `kanji` (단어 탭 모드별)
- `docs/kanji-map-rules.md` — MAP 한자 맵 규칙 (콘텐츠 5단계)
- `docs/kanji-map-play.md` — MAP 플레이·점수
- `docs/google-sheet-write-setup.md` — 시트 쓰기 (`sheet:push`) 설정
- `docs/ai-content-prompt.md` — AI 초안 프롬프트

