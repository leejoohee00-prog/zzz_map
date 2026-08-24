import { useEffect, useState } from 'react'

const DEFAULT_COORDS = { latitude: 33.4996, longitude: 126.5312 } // 제주시 (fallback)

interface GeolocationState {
  latitude: number
  longitude: number
  loading: boolean
  isDefault: boolean
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    ...DEFAULT_COORDS,
    loading: true,
    isDefault: true,
  })

  useEffect(() => {
    if (!navigator.geolocation) {
      setState((s) => ({ ...s, loading: false }))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          loading: false,
          isDefault: false,
        })
      },
      () => {
        setState((s) => ({ ...s, loading: false }))
      },
      { timeout: 8000 },
    )
  }, [])

  return state
}
