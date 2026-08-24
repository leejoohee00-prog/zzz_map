import { Wind } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { AirQualityResponse, ForecastResponse } from '@/types/weather'

interface AirQualityCardProps {
  airQuality: AirQualityResponse
  forecast: ForecastResponse
}

function getAqiCategory(aqi: number): { label: string; color: string } {
  if (aqi <= 20) return { label: '좋음', color: 'bg-sky-500' }
  if (aqi <= 40) return { label: '양호', color: 'bg-emerald-500' }
  if (aqi <= 60) return { label: '보통', color: 'bg-yellow-500' }
  if (aqi <= 80) return { label: '나쁨', color: 'bg-orange-500' }
  if (aqi <= 100) return { label: '매우 나쁨', color: 'bg-red-500' }
  return { label: '위험', color: 'bg-purple-700' }
}

function findClosestIndex(times: string[], target: string): number {
  const targetMs = new Date(target).getTime()
  let closest = 0
  let minDiff = Infinity
  times.forEach((t, i) => {
    const diff = Math.abs(new Date(t).getTime() - targetMs)
    if (diff < minDiff) {
      minDiff = diff
      closest = i
    }
  })
  return closest
}

export function AirQualityCard({ airQuality, forecast }: AirQualityCardProps) {
  const idx = findClosestIndex(airQuality.hourly.time, forecast.current.time)
  const aqi = airQuality.hourly.european_aqi[idx]
  const pm25 = airQuality.hourly.pm2_5[idx]
  const pm10 = airQuality.hourly.pm10[idx]
  const category = getAqiCategory(aqi)

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-normal text-muted-foreground">대기질</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wind className="size-8 text-primary" strokeWidth={1.5} />
            <div>
              <p className="text-3xl leading-none font-semibold">{Math.round(aqi)}</p>
              <p className="text-xs text-muted-foreground">유럽 AQI</p>
            </div>
          </div>
          <Badge className={`${category.color} text-white`}>{category.label}</Badge>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-muted/50 px-3 py-2">
            <p className="text-xs text-muted-foreground">PM2.5</p>
            <p className="text-sm font-medium">{Math.round(pm25)} µg/m³</p>
          </div>
          <div className="rounded-lg bg-muted/50 px-3 py-2">
            <p className="text-xs text-muted-foreground">PM10</p>
            <p className="text-sm font-medium">{Math.round(pm10)} µg/m³</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
