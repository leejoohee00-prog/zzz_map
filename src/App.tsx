import { useState } from 'react'
import { Header } from '@/components/Header'
import { CurrentWeatherCard } from '@/components/CurrentWeatherCard'
import { AirQualityCard } from '@/components/AirQualityCard'
import { HourlyForecastCard } from '@/components/HourlyForecastCard'
import { DailyForecastCard } from '@/components/DailyForecastCard'
import { Skeleton } from '@/components/ui/skeleton'
import { useWeatherData } from '@/hooks/useWeatherData'
import type { TemperatureUnit } from '@/types/weather'

function App() {
  const { location, forecast, airQuality, loading, error, setCity } = useWeatherData()
  const [unit, setUnit] = useState<TemperatureUnit>('celsius')

  const ready = !loading && !error && forecast && airQuality

  return (
    <div className="min-h-screen bg-background">
      <Header location={location} unit={unit} onUnitChange={setUnit} onCityChange={setCity} />

      <main className="mx-auto max-w-6xl px-4 py-6">
        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {!error && !ready && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <Skeleton className="h-72 lg:col-span-7" />
            <Skeleton className="h-72 lg:col-span-5" />
            <Skeleton className="h-40 lg:col-span-12" />
            <Skeleton className="h-96 lg:col-span-12" />
          </div>
        )}

        {ready && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CurrentWeatherCard location={location} forecast={forecast} unit={unit} />
            </div>
            <div className="lg:col-span-5">
              <AirQualityCard airQuality={airQuality} forecast={forecast} />
            </div>
            <div className="lg:col-span-12">
              <HourlyForecastCard forecast={forecast} unit={unit} />
            </div>
            <div className="lg:col-span-12">
              <DailyForecastCard forecast={forecast} unit={unit} />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
