/**
 * Open-Meteo(Marine + Forecast API)에서 한반도 주변 해구별 단기 예측을 받아 data.json으로 저장.
 * - 실행: node scripts/fetch-forecast.mjs [출력경로]   (Node 18+, 전역 fetch 사용)
 * - GitHub Actions에서 생산시간(00·12 UTC)마다 하루 2회 수집해 FTP 배포 (저장소에 커밋하지 않음)
 * - 해구당 5개 지점(중심 + 4분면 중심)을 받아, 앱에서 표출 기준(최솟값~최댓값)을 고를 수 있게 한다
 * - 데이터 출처: Open-Meteo.com (CC BY 4.0, 비상업적 무료 이용)
 */
import { writeFileSync } from 'node:fs';

const OUT = process.argv[2] || 'data.json';
const CYCLE = 12 * 3600;   // 생산 주기: 00·12 UTC
const DELAY = 6 * 3600;    // 생산시간 후 이만큼 지나야 해당 주기를 사용 (모델 자료 공개 지연 고려)
const HOURS = 48;          // 생산시간부터 48시간 (다음 갱신이 한 번 실패해도 12시간 표출 가능)
const CHUNK = 150;         // 한 요청당 최대 좌표 수
const CHUNK_INTERVAL = 18000; // ms. 좌표 1개 = 1호출로 보고 분당 600호출 한도 아래로 유지
// 해구 중심 기준 위도·경도 편차(도): 중심 + 4분면 중심
const OFFSETS = [[0, 0], [0.125, -0.125], [0.125, 0.125], [-0.125, -0.125], [-0.125, 0.125]];

// 생산시간(UTC epoch 초). 워크플로우가 캐시 키와 같은 값을 쓰도록 BASE_TIME 으로 넘길 수 있다.
const baseTime = Number(process.env.BASE_TIME) || Math.floor((Date.now() / 1000 - DELAY) / CYCLE) * CYCLE;
if (OUT === '--print-cycle') {
  console.log(baseTime);
  process.exit(0);
}
const isoHour = sec => new Date(sec * 1000).toISOString().slice(0, 16);
const TZ_NOTE = 'times 는 UTC epoch(초)';

// zones.js 를 ES 모듈로 직접 읽어 해구 목록 확보
const zonesUrl = new URL('../js/zones.js', import.meta.url);
const { ZONES } = await import(zonesUrl.href);

const MARINE = {
  url: 'https://marine-api.open-meteo.com/v1/marine',
  vars: { wave_height: 'wh_sig', wave_direction: 'wvdr', wave_period: 'wvprd_max', sea_surface_temperature: 'tw' },
  extra: ''
};
const FORECAST = {
  url: 'https://api.open-meteo.com/v1/forecast',
  vars: { wind_speed_10m: 'ws', wind_direction_10m: 'wd', visibility: 'vs' },
  extra: '&wind_speed_unit=ms'
};

async function getJson(url, tries = 4) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'ocean-trench-forecast-ci' } });
      if (res.ok) return await res.json();
      lastErr = new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
    } catch (e) { lastErr = e; }
    // 호출 한도 초과(429)는 분 단위 한도가 풀리도록 길게 대기
    await new Promise(r => setTimeout(r, String(lastErr.message).startsWith('HTTP 429') ? 65000 : 2000 * (i + 1)));
  }
  throw lastErr;
}

// 해구 × 지점을 좌표 목록으로 펼친다
const POINTS = ZONES.flatMap(z => OFFSETS.map(([dLat, dLon], n) => ({ id: z.id, n, lat: z.lat + dLat, lon: z.lon + dLon })));

async function fetchGroup(group, points, out) {
  let times = null;
  for (let i = 0; i < points.length; i += CHUNK) {
    const part = points.slice(i, i + CHUNK);
    const url = `${group.url}?latitude=${part.map(p => p.lat).join(',')}&longitude=${part.map(p => p.lon).join(',')}` +
      `&hourly=${Object.keys(group.vars).join(',')}&start_hour=${isoHour(baseTime)}&end_hour=${isoHour(baseTime + (HOURS - 1) * 3600)}` +
      `&timeformat=unixtime${group.extra}`;
    let res = await getJson(url);
    if (!Array.isArray(res)) res = [res];       // 좌표 1개일 때는 객체로 옴
    if (res.length !== part.length) throw new Error(`응답 수 불일치: ${res.length} != ${part.length}`);
    res.forEach((r, k) => {
      const { id, n } = part[k];
      times = times || r.hourly.time;
      const rec = out[id] || (out[id] = {});
      for (const [apiKey, ourKey] of Object.entries(group.vars)) (rec[ourKey] || (rec[ourKey] = []))[n] = r.hourly[apiKey];
    });
    await new Promise(r => setTimeout(r, CHUNK_INTERVAL));
  }
  return times;
}

const zones = {};
const t1 = await fetchGroup(MARINE, POINTS, zones);
const t2 = await fetchGroup(FORECAST, POINTS, zones);
if (t1.length !== t2.length || t1[0] !== t2[0]) throw new Error('Marine/Forecast 시간축 불일치');
if (t1[0] !== baseTime) throw new Error(`시간축이 생산시간에서 시작하지 않음: ${t1[0]} != ${baseTime}`);

// 정상성 검사: 파고 값이 하나라도 있는 해구가 너무 적으면 실패 처리 (이전 배포 유지)
const withWave = Object.values(zones).filter(z => z.wh_sig && z.wh_sig.some(pt => pt.some(v => v != null))).length;
const withWind = Object.values(zones).filter(z => z.ws && z.ws.some(pt => pt.some(v => v != null))).length;
if (withWave < ZONES.length * 0.7 || withWind < ZONES.length * 0.9) {
  throw new Error(`유효 데이터 부족: wave ${withWave}/${ZONES.length}, wind ${withWind}/${ZONES.length}`);
}

// 소수점 정리로 용량 절감
const round = (v, d) => v == null ? null : Math.round(v * 10 ** d) / 10 ** d;
const digits = { wh_sig: 2, wvdr: 0, wvprd_max: 1, tw: 1, ws: 1, wd: 0, vs: 0 };
for (const rec of Object.values(zones)) for (const k of Object.keys(rec)) rec[k] = rec[k].map(pt => pt.map(v => round(v, digits[k])));

const payload = {
  source: 'Open-Meteo (Marine API, Forecast API) · CC BY 4.0',
  note: TZ_NOTE,
  generatedAt: Math.floor(Date.now() / 1000),
  baseTime,
  times: t1,
  zones
};
writeFileSync(OUT, JSON.stringify(payload));
console.log(`저장: ${OUT} · 생산 ${isoHour(baseTime)}Z · 해구 ${ZONES.length}개 × ${OFFSETS.length}지점 (파고 ${withWave}, 풍속 ${withWind}) · 시간 ${t1.length}개 · ${(JSON.stringify(payload).length / 1024).toFixed(0)}KB`);
