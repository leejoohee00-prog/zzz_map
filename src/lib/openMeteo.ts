import type { AirQualityResponse, ForecastResponse, GeocodingResult } from '@/types/weather'

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality'
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const REVERSE_GEOCODE_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client'

export async function fetchForecast(latitude: number, longitude: number): Promise<ForecastResponse> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,is_day',
    hourly: 'temperature_2m,precipitation_probability,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
    timezone: 'auto',
    forecast_days: '10',
  })

  const res = await fetch(`${FORECAST_URL}?${params}`)
  if (!res.ok) throw new Error('날씨 정보를 가져오지 못했습니다.')
  return res.json()
}

export async function fetchAirQuality(latitude: number, longitude: number): Promise<AirQualityResponse> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    hourly: 'pm2_5,pm10,european_aqi',
    timezone: 'auto',
  })

  const res = await fetch(`${AIR_QUALITY_URL}?${params}`)
  if (!res.ok) throw new Error('대기질 정보를 가져오지 못했습니다.')
  return res.json()
}

export async function searchCity(query: string): Promise<GeocodingResult[]> {
  if (!query.trim()) return []
  const params = new URLSearchParams({
    name: query,
    count: '8',
    language: 'ko',
    format: 'json',
  })

  const res = await fetch(`${GEOCODING_URL}?${params}`)
  if (!res.ok) throw new Error('도시를 검색하지 못했습니다.')
  const data = await res.json()
  return data.results ?? []
}

export async function reverseGeocode(latitude: number, longitude: number): Promise<string | null> {
  try {
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      localityLanguage: 'ko',
    })
    const res = await fetch(`${REVERSE_GEOCODE_URL}?${params}`)
    if (!res.ok) return null
    const data = await res.json()
    return data.city || data.locality || data.principalSubdivision || null
  } catch {
    return null
  }
}
