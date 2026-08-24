# 날씨 (WeatherApp)

Open-Meteo API 기반 반응형 날씨 웹앱입니다.

## 기능

- 브라우저 위치 자동 감지 + 도시 검색(한국 주요 도시 + 전 세계 도시)
- 오늘 날씨(현재 기온, 체감, 습도, 바람, 강수확률)
- 24시간 시간별 예보 (기온, 강수확률, 날씨 상태)
- 7일 예보 (최고/최저 기온, 강수확률, 날씨 상태)
- 섭씨/화씨 단위 전환
- 미세먼지(PM2.5/PM10) 및 대기질(유럽 AQI) 정보

## 기술 스택

- Vite + React + TypeScript
- Tailwind CSS + shadcn/ui
- lucide-react
- [Open-Meteo](https://open-meteo.com/) Forecast / Air Quality / Geocoding API (API 키 불필요)

## 개발

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```
