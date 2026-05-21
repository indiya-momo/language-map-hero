# Google Sheet 직접 수정 설정 (쓰기 API)

시트 **읽기**는 `npm run sync-data` (공개 CSV)로 이미 됩니다.  
**쓰기**는 Google 서비스 계정이 필요합니다. 한 번만 설정하면, 로컬 JSON → 시트로 밀어 넣을 수 있습니다.

## 1. Google Cloud에서 서비스 계정 만들기

1. [Google Cloud Console](https://console.cloud.google.com/) → 프로젝트 선택(없으면 생성).
2. **API 및 서비스** → **라이브러리** → **Google Sheets API** → **사용**.
3. **API 및 서비스** → **사용자 인증 정보** → **사용자 인증 정보 만들기** → **서비스 계정**.
4. 이름 예: `language-map-sheet` → 완료.
5. 만든 서비스 계정 → **키** 탭 → **키 추가** → **JSON** → 다운로드.

## 2. 시트에 편집 권한 주기

JSON 파일 안 `client_email` 값(예: `language-map-sheet@....iam.gserviceaccount.com`)을 복사합니다.

구글 시트를 연 뒤 **공유** → 그 이메일 추가 → 역할 **편집자**.

시트 ID는 URL 중간 부분입니다.

`https://docs.google.com/spreadsheets/d/여기가_SPREADSHEET_ID/edit`

## 3. 이 프로젝트에 키 넣기

다운로드한 JSON을 아래 경로에 저장합니다( Git에 올리지 않음 ).

```
secrets/google-sheets-service-account.json
```

`.env` 또는 `.env.development`에 추가:

```
SPREADSHEET_ID=1vm04PrTvd6WeF_7G0zbeHdw6YP7hUSkechNo9CrYmLI
GOOGLE_SHEETS_CREDENTIALS=secrets/google-sheets-service-account.json
```

## 4. 시트 헤더(1행)

`situations` 탭 1행에 컬럼 이름이 있어야 합니다. 공백만 있는 헤더는 안 됩니다.

반응 대사만 넣을 때 최소:

`auto_reaction_ok_ja_1` … (설계 전체는 `docs/templates/situations_auto_reaction_headers_only.tsv`)

프롬프트·시리즈까지 쓰려면:

`docs/templates/situations_auto_episode_columns.tsv` 1행을 1행에 붙여 넣기.

> 시트에 **헤더 이름을 데이터 행으로 붙여 넣은 줄**(`id` = `id`인 행)이 있으면 삭제하세요. `sync-data`는 그 행을 무시합니다.

## 5. 사용 방법

### A. 로컬에서 문구 수정 → 시트로 올리기

1. `public/data/situations.local.json` 수정 (또는 에이전트에게 수정 요청).
2. 터미널:

```bash
npm run sheet:push
npm run sync-data
```

`sheet:push` = `situations.local.json` 내용을 시트 해당 `id` 행에 덮어씀.  
`sync-data` = 시트 + local 병합 → `public/data/situations.json`.

### B. 시트 UI에서 직접 수정

설정 후에는 구글 시트에서 셀만 고쳐도 됩니다. 반영:

```bash
npm run sync-data
```

## 6. 문제 해결

| 증상 | 확인 |
|------|------|
| JSON not found | `secrets/google-sheets-service-account.json` 경로 |
| Permission denied | 시트 공유에 `client_email` 편집자 추가 |
| column not in header | 1행에 컬럼명 추가 후 `sheet:push` 재실행 |
| HTML instead of CSV on sync | 시트 공개 또는 SPREADSHEET_ID 확인 |

## 7. 보안

- 서비스 계정 JSON은 **절대** GitHub에 올리지 않습니다 (`secrets/`는 `.gitignore` 처리됨).
- 키가 유출되면 Cloud Console에서 키 삭제 후 새로 발급하세요.
