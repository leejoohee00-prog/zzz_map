import { Droplets, Gauge, Wind, type LucideIcon } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getWeatherInfo } from '@/lib/weatherCode'
import { formatTemperature } from '@/lib/units'
import type { ForecastResponse, Location, TemperatureUnit } from '@/types/weather'

interface CurrentWeatherCardProps {
  location: Location | null
  forecast: ForecastResponse
  unit: TemperatureUnit
}

export function CurrentWeatherCard({ location, forecast, unit }: CurrentWeatherCardProps) {
  const { current, daily } = forecast
  const info = getWeatherInfo(current.weather_code, current.is_day === 1)
  const Icon = info.icon
  const high = daily.temperature_2m_max[0]
  const low = daily.temperature_2m_min[0]
  const precipProb = daily.precipitation_probability_max[0]

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-normal text-muted-foreground">
          {location?.name ?? '내 위치'} · 오늘
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-6xl font-semibold tracking-tight">
              {formatTemperature(current.temperature_2m, unit)}
            </div>
            <p className="mt-1 text-muted-foreground">{info.label}</p>
            <p className="text-sm text-muted-foreground">
              최고 {formatTemperature(high, unit)} / 최저 {formatTemperature(low, unit)}
            </p>
          </div>
          <Icon className="size-20 text-primary" strokeWidth={1.5} />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat icon={Gauge} label="체감" value={formatTemperature(current.apparent_temperature, unit)} />
          <Stat icon={Droplets} label="습도" value={`${current.relative_humidity_2m}%`} />
          <Stat icon={Wind} label="바람" value={`${Math.round(current.wind_speed_10m)}km/h`} />
          <Stat icon={Droplets} label="강수확률" value={`${precipProb}%`} />
        </div>
      </CardContent>
    </Card>
  )
}

function Stat({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2">
      <Icon className="size-4 shrink-0 text-muted-foreground" />
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  )
}
