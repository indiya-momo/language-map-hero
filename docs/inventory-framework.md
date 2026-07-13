# 인벤토리 프레임워크

AI가 콘텐츠 초안을 만들 때 쓰는 **후보 풀** 시트입니다. 앱이 이 시트를 직접 읽을 필요는 없습니다. 로사님이 **무엇이 있는지**, **어디에 썼는지**, **다음에 무엇을 쓸지** 보기 위한 표입니다.

## 시트 나누기

- `kanji_inventory`: 후보 한자 전체
- `word_inventory`: 후보 단어 전체
- `situations`: 앱에 넣을 **확정** 상황 카드
- `kanji`: 앱에 넣을 **확정** 한자 카드
- `words`: 앱에 넣을 **확정** 단어 카드

인벤토리 = 재료 창고. 앱 시트 = 최종 선별 카드.

**커리큘럼 기획:** 첫 등장은 인벤토리 **한 칸** `debut_situation_id` (= `situations.id`). 단어는 `word_role`(`new` / `review` / `stretch`)도 씁니다. [curriculum-spine.md](curriculum-spine.md) 참고. 에피소드 잠금 등 앱 진행은 별도입니다.

## status 값

아래만 사용합니다.

- `unused`: 아직 안 씀. 사용 가능
- `drafted`: AI 초안에 넣었지만 미확정
- `review`: 로사님 검수 필요
- `used`: 확정·앱 콘텐츠에 반영됨
- `skip`: 일부러 안 씀

## priority 값

숫자만 씁니다.

- `1`: 곧 쓸 것. 매우 쉽거나, 여행 핵심
- `2`: 1 다음 후보
- `3`: 나중에

## 선정 규칙

AI·기획 시 아래 **하나 이상** 맞는 항목을 고릅니다.

- 일본 초등 1학년 수준
- JLPT N5
- 일본 여행에서 **바로** 쓰는 말

2학년 이상·N4도 **편의점·식당·역·숙소·길·카페·상점·안내·결제**처럼 실전 장면에서 쓰이면 허용합니다.

## debut (최소)

- **`debut_situation_id`**: 이 한자/단어를 **처음** 가르치는 `situations.id` (예: `conbini_drinks`). 비우면 아직 일정 없음
- **`word_role`** (단어만): `new`, `review`, `stretch`

인벤토리에 `series_id` / `episode`를 **또 넣지 않습니다** — `situations` 행에 이미 있습니다. 그 화 초안 쓸 때 `debut_situation_id`로 필터하세요.

## kanji_inventory 컬럼

- `char`: 한자
- `meaning_ko`: 한국어 뜻
- `korean_name`: 한국식 한자 이름
- `grade`: 일본 학년 (예: `小1`)
- `jlpt`: JLPT (예: `N5`)
- `travel_use`: `TRUE` / `FALSE`
- `travel_scene`: 쓰이는 장면 (예: `편의점`, `역`, `식당`)
- `debut_situation_id`: 첫 등장 상황 id (예: `conbini_drinks`)
- `priority`: `1`, `2`, `3`
- `status`: `unused`, `drafted`, `review`, `used`, `skip`
- `used_in_situations`: 실제로 쓴 상황 id (쉼표)
- `candidate_words`: 이 한자가 들어 있는 유용한 단어 id (쉼표)
- `memo`: 로사님 메모

## word_inventory 컬럼

- `id`: 후보 단어 id. 앱용이면 `w_` 접두사
- `word`: 일본어 단어
- `reading`: 히라가나 읽기
- `meaning`: 한국어 뜻
- `kanji`: 한자 목록 (쉼표)
- `grade_hint`: 포함 한자 중 가장 쉬운 학년, 또는 혼합 메모
- `jlpt`: JLPT
- `travel_use`: `TRUE` / `FALSE`
- `travel_scene`: 쓰이는 장면
- `debut_situation_id`: 첫 등장 상황 id
- `word_role`: `new`, `review`, `stretch`
- `priority`: `1`, `2`, `3`
- `status`: 위와 동일
- `used_in_situations`: 쓴 상황 id (쉼표)
- `source`: 출처 (예: `소1`, `JLPT N5`, `travel`)
- `memo`: 로사님 메모

## AI에 붙일 추가 지시 (인벤토리에서 뽑을 때)

```text
아래 inventory에서 콘텐츠를 골라줘.

선정 규칙:
- debut_situation_id가 이번 situation id이거나 비어 있는 unused 후보만 "새로 배움"으로 고른다.
- word_role이 review인 항목은 메인 선택지로 넣어도 되지만 "복습"으로 표시한다.
- status가 unused인 항목을 우선 사용한다.
- priority가 1 또는 2인 항목을 우선 사용한다.
- grade가 小1이거나, jlpt가 N5이거나, travel_use가 TRUE인 항목을 우선 사용한다.
- status가 used인 항목은 새 상황에서 debut로 다시 쓰지 않는다. review로만 재사용한다.
- 한자 char는 inventory에 이미 더 이른 debut가 있으면 이번 상황에서 "새 한자"로 넣지 않는다.
- 상황은 유치하거나 교과서식이면 안 된다. 실제 일본 여행 중 자연스럽게 만나는 장면이어야 한다.
- curriculum-spine.md 표와 맞는지 마지막에 확인한다.

출력 후 마지막에 다음을 따로 표시해줘:
- 이번 초안에 사용한 inventory 항목
- status를 drafted로 바꿔야 할 항목
- review가 필요한 항목
- 사용하지 않은 좋은 후보
```

## 운영 흐름

1. [curriculum-spine.md](curriculum-spine.md)에서 단계 기획 (신규 vs 복습)
2. 인벤토리에 `debut_situation_id`, 단어는 `word_role` 반영
3. AI가 그 `debut_situation_id`용 상황 1개 초안
4. 로사님 검수
5. 초안 반영 행 → `review`
6. 확정 → `used`
7. 최종 내용을 `situations`, `kanji`, `words` 앱 시트에 복사
