import { useEffect, useState } from 'react'
import { useGeolocation } from './useGeolocation'
import { fetchAirQuality, fetchForecast, reverseGeocode } from '@/lib/openMeteo'
import type { AirQualityResponse, ForecastResponse, Location } from '@/types/weather'

export function useWeatherData() {
  const geo = useGeolocation()
  const [location, setLocationState] = useState<Location | null>(null)
  const [forecast, setForecast] = useState<ForecastResponse | null>(null)
  const [airQuality, setAirQuality] = useState<AirQualityResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Seed location from geolocation once it resolves.
  useEffect(() => {
    if (geo.loading || location) return
    setLocationState({
      name: geo.isDefault ? '제주시' : '내 위치',
      latitude: geo.latitude,
      longitude: geo.longitude,
    })

    if (!geo.isDefault) {
      reverseGeocode(geo.latitude, geo.longitude).then((name) => {
        if (name) {
          setLocationState((prev) =>
            prev && prev.latitude === geo.latitude ? { ...prev, name } : prev,
          )
        }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geo.loading])

  useEffect(() => {
    if (!location) return
    let cancelled = false
    setLoading(true)
    setError(null)

    Promise.all([
      fetchForecast(location.latitude, location.longitude),
      fetchAirQuality(location.latitude, location.longitude),
    ])
      .then(([forecastData, airQualityData]) => {
        if (cancelled) return
        setForecast(forecastData)
        setAirQuality(airQualityData)
      })
      .catch((err: Error) => {
        if (cancelled) return
        setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [location])

  function setCity(next: Location) {
    setLocationState(next)
  }

  return { location, forecast, airQuality, loading, error, setCity }
}
