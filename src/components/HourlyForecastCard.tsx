import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getWeatherInfo } from '@/lib/weatherCode'
import { formatTemperature } from '@/lib/units'
import type { ForecastResponse, TemperatureUnit } from '@/types/weather'

interface HourlyForecastCardProps {
  forecast: ForecastResponse
  unit: TemperatureUnit
}

export function HourlyForecastCard({ forecast, unit }: HourlyForecastCardProps) {
  const { hourly } = forecast
  const now = Date.now()
  let startIdx = hourly.time.findIndex((t) => new Date(t).getTime() >= now)
  if (startIdx === -1) startIdx = 0

  const items = hourly.time.slice(startIdx, startIdx + 24).map((time, i) => {
    const idx = startIdx + i
    return {
      time,
      temp: hourly.temperature_2m[idx],
      precipProb: hourly.precipitation_probability[idx],
      code: hourly.weather_code[idx],
    }
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-normal text-muted-foreground">24시간 예보</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {items.map((item, i) => {
            const info = getWeatherInfo(item.code)
            const Icon = info.icon
            const hour = new Date(item.time).getHours()
            return (
              <div
                key={item.time}
                className="flex min-w-16 shrink-0 flex-col items-center gap-1.5 rounded-lg bg-muted/50 px-2 py-3"
              >
                <span className="text-xs text-muted-foreground">
                  {i === 0 ? '지금' : `${hour}시`}
                </span>
                <Icon className="size-6 text-primary" strokeWidth={1.5} />
                <span className="text-xs text-sky-600 dark:text-sky-400">{item.precipProb}%</span>
                <span className="text-sm font-medium">{formatTemperature(item.temp, unit)}</span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
