import { CloudSun } from 'lucide-react'
import { CitySearch } from '@/components/CitySearch'
import { UnitToggle } from '@/components/UnitToggle'
import type { Location, TemperatureUnit } from '@/types/weather'

interface HeaderProps {
  location: Location | null
  unit: TemperatureUnit
  onUnitChange: (unit: TemperatureUnit) => void
  onCityChange: (location: Location) => void
}

export function Header({ location, unit, onUnitChange, onCityChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <CloudSun className="size-6 text-primary" strokeWidth={1.5} />
          <div>
            <h1 className="text-base leading-tight font-semibold">날씨</h1>
            {location && (
              <p className="text-xs leading-tight text-muted-foreground">
                {location.name}
                {location.country ? `, ${location.country}` : ''}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CitySearch onSelect={onCityChange} />
          <UnitToggle unit={unit} onChange={onUnitChange} />
        </div>
      </div>
    </header>
  )
}
