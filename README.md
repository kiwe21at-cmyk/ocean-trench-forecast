# 해구별 예측정보

한반도 주변 해구(0.5° 격자) 432개의 단기(12시간) 해양기상 예측을 지도 위에 시각화하는 정적 웹앱입니다.

> **참고용 자료입니다.** Open-Meteo 모델 자료이며 기상청이 발표한 예보·특보가 아닙니다.
> 항해·조업 판단은 기상청 공식 예보를 확인하세요.

## 기능

- 요소별 지도 표출: 유의파고, 풍속, 파주기, 수온, 시정
- 지도 표출 기준 선택: 해구 내 5개 지점의 최솟값, 25%, 중앙값, 평균값, 75%, 최댓값
- 풍향·파향 화살표 (풍속·유의파고에 결합)
- 시간 다이얼로 현재부터 12시간까지 1시간 간격 이동 및 자동 재생
- 해구 탭 시 상세 시트, 주의·위험 구간 색 표시
- 즐겨찾기 해구, PWA 매니페스트(홈 화면 추가)

## 데이터

| 앱 요소 | API | 변수 |
|---|---|---|
| 유의파고 / 파향 / 파주기 / 수온 | Open-Meteo Marine | `wave_height` / `wave_direction` / `wave_period` / `sea_surface_temperature` |
| 풍속 / 풍향 / 시정 | Open-Meteo Forecast | `wind_speed_10m` / `wind_direction_10m` / `visibility` |

- 해구 번호는 국립수산과학원 해구도 체계를 따릅니다(`js/zones.js`, 좌표 목록은 기상청 API허브 제공 자료 기준). 해구 범위는 0.5° 격자(남서쪽 모서리 기준 `[lat, lat+0.5] × [lon, lon+0.5]`)이며, 해구당 5개 지점(중심 + 4분면 중심)에서 모델값을 조회합니다. 해양수산부 소해구도 폴리곤(2022-12-31)과 대조해 확인했습니다.
- 연안 해구는 파랑 모델 특성상 값이 없을 수 있습니다.
- 주의·위험 기준(`js/data.js`의 `THRESHOLDS`)은 단순화한 값이며 기상청 특보 기준이 아닙니다.
- 출처: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0, **비상업적 이용**). 지도: Esri World Ocean Base.

## 구조

```
index.html            진입 페이지 (Leaflet CDN 사용)
css/style.css
js/app.js             UI 컨트롤러
js/data.js            데이터 로드·요소 정의·위험 기준
js/map.js             Leaflet 지도·격자 렌더링
js/zones.js           해구 목록 (id, lat, lon)
scripts/fetch-forecast.mjs   Open-Meteo → data.json 생성 (Node 18+)
assets/               PWA 아이콘
manifest.json
.github/workflows/deploy.yml
```

빌드 단계는 없습니다. `data.json`은 저장소에 커밋하지 않고 배포 시 생성합니다.
`data.json`이 없으면 앱이 모의 데이터로 대체하고 "모의 데이터" 안내를 표시합니다.

## 로컬 실행

ES 모듈과 `fetch`를 쓰므로 파일을 직접 열지 말고 정적 서버로 실행합니다.

```bash
node scripts/fetch-forecast.mjs data.json   # 실데이터 생성 (생략하면 모의 데이터)
python3 -m http.server 8000                 # http://localhost:8000
```

## 배포 (dothome FTP)

`main`에 푸시하거나 하루 2회(cron `10 6,18 * * *`, 생산시간 00·12 UTC 의 6시간 뒤) GitHub Actions가 다음을 수행합니다.

1. `node scripts/fetch-forecast.mjs data.json` 으로 생산시간부터 48시간 예측 생성 (약 10분, 같은 생산시간은 캐시 재사용)
   (유효 데이터가 부족하면 실패 처리되어 이전 배포가 유지됩니다)
2. FTP로 dothome에 업로드 (`.github/`, `scripts/`, `.git*` 제외)

저장소 Settings → Secrets and variables → Actions에 등록합니다.

| Secret | 설명 |
|---|---|
| `FTP_SERVER` | FTP 호스트 (예: `아이디.dothome.co.kr`, `ftp://` 제외) |
| `FTP_USERNAME` | 호스팅 FTP 아이디 |
| `FTP_PASSWORD` | FTP 비밀번호 (변경 시 재등록) |
| `FTP_DIR` | 업로드 경로, 기본 `/html/` (끝 슬래시는 자동 보정) |

수동 실행: Actions 탭 → Deploy to dothome (FTP) → Run workflow, 또는 `gh workflow run deploy.yml`.

문제 해결:

- `530 로그인에 실패했습니다` — FTP 아이디/비밀번호(Secrets) 확인
- 업로드는 됐는데 사이트에 안 보임 — `FTP_DIR`가 실제 웹 루트와 맞는지 확인
- 모의 데이터 안내가 뜸 — 서버에 `data.json`이 올라갔는지 확인
- 이전 화면이 보임 — 강력 새로고침(Ctrl+Shift+R)

## 라이선스·이용 조건

코드는 [MIT License](LICENSE)입니다. 단, 예측 자료에는 아래 조건이 별도로 적용됩니다.

예측 자료는 Open-Meteo 무료 API(CC BY 4.0, 비상업적 이용)를 사용하므로 광고·수익 목적의 서비스에는 사용할 수 없습니다.
