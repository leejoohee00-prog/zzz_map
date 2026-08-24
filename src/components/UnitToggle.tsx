import { cn } from '@/lib/utils'
import type { TemperatureUnit } from '@/types/weather'

interface UnitToggleProps {
  unit: TemperatureUnit
  onChange: (unit: TemperatureUnit) => void
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <div className="inline-flex items-center rounded-md border p-0.5 text-sm">
      <button
        type="button"
        onClick={() => onChange('celsius')}
        className={cn(
          'rounded px-2 py-1 font-medium transition-colors',
          unit === 'celsius'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground',
        )}
      >
        °C
      </button>
      <button
        type="button"
        onClick={() => onChange('fahrenheit')}
        className={cn(
          'rounded px-2 py-1 font-medium transition-colors',
          unit === 'fahrenheit'
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:text-foreground',
        )}
      >
        °F
      </button>
    </div>
  )
}
