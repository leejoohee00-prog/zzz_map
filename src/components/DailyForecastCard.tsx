import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getWeatherInfo } from '@/lib/weatherCode'
import { formatTemperature } from '@/lib/units'
import type { ForecastResponse, TemperatureUnit } from '@/types/weather'

interface DailyForecastCardProps {
  forecast: ForecastResponse
  unit: TemperatureUnit
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export function DailyForecastCard({ forecast, unit }: DailyForecastCardProps) {
  const { daily } = forecast
  const days = daily.time.slice(0, 7)
  const weekMin = Math.min(...daily.temperature_2m_min.slice(0, 7))
  const weekMax = Math.max(...daily.temperature_2m_max.slice(0, 7))
  const range = weekMax - weekMin || 1

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-normal text-muted-foreground">7일 예보</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col divide-y">
        {days.map((date, i) => {
          const info = getWeatherInfo(daily.weather_code[i])
          const Icon = info.icon
          const min = daily.temperature_2m_min[i]
          const max = daily.temperature_2m_max[i]
          const leftPct = ((min - weekMin) / range) * 100
          const widthPct = ((max - min) / range) * 100
          const label = i === 0 ? '오늘' : WEEKDAYS[new Date(date).getDay()]

          return (
            <div
              key={date}
              className="grid grid-cols-[2.5rem_1fr_2.5rem_auto] items-center gap-3 py-2.5 sm:grid-cols-[3rem_1.5fr_2.5rem_8rem]"
            >
              <span className="text-sm font-medium">{label}</span>
              <div className="flex items-center gap-2">
                <Icon className="size-5 shrink-0 text-primary" strokeWidth={1.5} />
                <span className="hidden truncate text-sm text-muted-foreground sm:inline">
                  {info.label}
                </span>
              </div>
              <span className="text-xs text-sky-600 dark:text-sky-400">
                {daily.precipitation_probability_max[i]}%
              </span>
              <div className="flex items-center gap-2">
                <span className="w-8 text-right text-sm text-muted-foreground">
                  {formatTemperature(min, unit)}
                </span>
                <div className="relative h-1.5 w-16 rounded-full bg-muted sm:w-20">
                  <div
                    className="absolute h-1.5 rounded-full bg-primary"
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  />
                </div>
                <span className="w-8 text-sm font-medium">{formatTemperature(max, unit)}</span>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
