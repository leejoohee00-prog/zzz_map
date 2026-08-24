import { useEffect, useState } from 'react'
import { Loader2, MapPin, Search } from 'lucide-react'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { searchCity } from '@/lib/openMeteo'
import { searchKoreanCities } from '@/lib/koreanCities'
import type { GeocodingResult, Location } from '@/types/weather'

interface CitySearchProps {
  onSelect: (location: Location) => void
}

export function CitySearch({ onSelect }: CitySearchProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<GeocodingResult[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    const localResults = searchKoreanCities(query)
    setLoading(true)
    const timer = setTimeout(() => {
      searchCity(query)
        .then((apiResults) => {
          const localNames = new Set(localResults.map((r) => r.name))
          setResults([...localResults, ...apiResults.filter((r) => !localNames.has(r.name))])
        })
        .catch(() => setResults(localResults))
        .finally(() => setLoading(false))
    }, 300)
    return () => clearTimeout(timer)
  }, [query])

  function handleSelect(result: GeocodingResult) {
    onSelect({
      name: result.name,
      country: result.country,
      latitude: result.latitude,
      longitude: result.longitude,
    })
    setOpen(false)
    setQuery('')
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Search className="size-4" />
          <span className="hidden sm:inline">도시 검색</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-0" align="end">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="도시 이름을 입력하세요..."
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            {loading && (
              <div className="flex items-center justify-center py-6 text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
              </div>
            )}
            {!loading && query.trim() && results.length === 0 && (
              <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>
            )}
            <CommandGroup>
              {results.map((result) => (
                <CommandItem key={result.id} onSelect={() => handleSelect(result)}>
                  <MapPin className="size-4 text-muted-foreground" />
                  <span>{result.name}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {[result.admin1, result.country].filter(Boolean).join(', ')}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
