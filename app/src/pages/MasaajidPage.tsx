import { useState, useMemo } from 'react'
import { useIsMobile } from '../hooks/use-mobile'
import { Search, X } from 'lucide-react'

// UI Components
import { Input } from '../components/ui/input'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { Skeleton } from '../components/ui/skeleton'

// Map-related Components
import { ResponsiveDialog } from '../components/custom/ResponsiveDialog'
import { MasjidDetails } from '../components/custom/maps/details/MasjidDetails'

// Data & Store
import { useMasaajidStore, Masjid } from '../stores/masaajidStore'
import { MapTableLayout } from '../components/custom/maps/MapTableLayout'
import { Combobox } from '../components/custom/Combobox'

interface ValueFormatterParams {
  value: string[] | string | number
  data?: Record<string, unknown>
  [key: string]: unknown
}

export function MasaajidPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [selectedPrayerTimes, setSelectedPrayerTimes] = useState<string[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<Masjid | null>(null)
  const isMobile = useIsMobile()

  // Get masaajid data from the store
  const masaajid = useMasaajidStore((state) => state.masaajid)
  const loading = useMasaajidStore((state) => state.loading)
  const error = useMasaajidStore((state) => state.error)
  const fetchMasaajid = useMasaajidStore((state) => state.fetchMasaajid)
  // Handlers for Combobox onChange events
  const handleCitiesChange = (value: string | string[]) => {
    setSelectedCities(Array.isArray(value) ? value : [value])
  }

  const handlePrayerTimesChange = (value: string | string[]) => {
    setSelectedPrayerTimes(Array.isArray(value) ? value : [value])
  }

  // Extract unique cities and convert to options format
  const cityOptions = useMemo(() => {
    return [...new Set(masaajid.map((item) => item.city))]
      .filter(Boolean)
      .sort()
      .map((city) => ({ value: city, label: city }))
  }, [masaajid])

  // Extract prayer time options (simplified for UI)
  const prayerTimeOptions = useMemo(() => {
    const timeSet = new Set<string>()

    masaajid.forEach((masjid) => {
      masjid.prayerTimes.forEach((time) => {
        const matches = time.match(/(\d+:\d+\s*(?:AM|PM))/i)
        if (matches) {
          timeSet.add(matches[0].trim())
        } else if (time.includes('PM')) {
          timeSet.add(time.trim())
        }
      })
    })

    return [...timeSet].sort().map((time) => ({ value: time, label: time }))
  }, [masaajid])

  // Filter data based on search and filters
  const filteredData = useMemo(() => {
    return masaajid.filter((masjid) => {
      // Search filter - case insensitive
      const searchTermLower = searchTerm.toLowerCase()
      const searchMatch =
        !searchTerm ||
        masjid.title.toLowerCase().includes(searchTermLower) ||
        masjid.address.toLowerCase().includes(searchTermLower) ||
        masjid.city.toLowerCase().includes(searchTermLower)

      // City filter
      const cityMatch =
        selectedCities.length === 0 || selectedCities.includes(masjid.city)

      // Prayer time filter - check if any prayer time contains the selected time
      const prayerMatch =
        selectedPrayerTimes.length === 0 ||
        masjid.prayerTimes.some((time) =>
          selectedPrayerTimes.some((selectedTime) =>
            time.includes(selectedTime),
          ),
        )

      return searchMatch && cityMatch && prayerMatch
    })
  }, [masaajid, searchTerm, selectedCities, selectedPrayerTimes])

  // Column definitions for the table
  const columnDefs = [
    { field: 'title', headerName: 'Name', flex: 1, minWidth: 200 },
    { field: 'city', headerName: 'City', width: 120 },
    {
      field: 'prayerTimes',
      headerName: 'Jumah Times',
      width: 180,
      valueFormatter: (params: ValueFormatterParams) => {
        const value = params.value as string[]
        return value.join(', ')
      },
    },
  ]

  const handleItemClick = (item: Masjid) => {
    setSelectedItem(item)
    setDialogOpen(true)
  }

  // Function to get coordinates from a masjid
  const getCoordinates = (masjid: Masjid) => masjid.coordinates

  // Render loading state if data is loading
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Skeleton className="mb-2 h-8 w-64" />
          <Skeleton className="h-4 w-full max-w-lg" />
        </div>
        <Card>
          <CardContent className="p-4">
            <Skeleton className="h-36 w-full" />
          </CardContent>
        </Card>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Skeleton className="h-[600px] w-full rounded-lg" />
          <Skeleton className="h-[600px] w-full rounded-lg" />
        </div>
      </div>
    )
  }

  // Render error state if there's an error
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="mb-2 text-2xl font-bold">Masaajid in the Triangle</h1>
          <p className="mb-4 text-muted-foreground">
            Find mosques and prayer spaces in the Raleigh-Durham-Chapel Hill
            area.
          </p>
        </div>
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="p-6">
            <h2 className="mb-2 text-lg font-semibold text-destructive">
              Error loading data
            </h2>
            <p className="mb-4 text-destructive/90">{error}</p>
            <Button
              variant="outline"
              onClick={() => fetchMasaajid()}
              className="border-destructive/50 text-destructive hover:bg-destructive/10"
            >
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Render the page
  return (
    <>
      <MapTableLayout<Masjid>
        title="Masaajid in the Triangle"
        description="Find mosques and prayer spaces in the Raleigh-Durham-Chapel Hill area."
        contactText="Know of a masjid that's not listed here? Please submit it through our"
        data={filteredData}
        coordinatesFn={getCoordinates}
        columnDefs={columnDefs}
        onItemClick={handleItemClick}
        banner={undefined}
      >
        <Card className="py-0">
          <CardContent className="p-4">
            <div className="space-y-4">
              {/* Search and filters area */}
              <div
                className={`${isMobile ? 'space-y-2 space-x-2' : 'flex items-center gap-2'}`}
              >
                {/* Search bar */}
                <div className={`relative ${isMobile ? 'w-full' : 'flex-1'}`}>
                  <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search masjids by name, address, or city..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                  {searchTerm && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-1 right-1 h-7 w-7 p-0"
                      onClick={() => setSearchTerm('')}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                {/* Filter by City */}
                <Combobox
                  options={cityOptions}
                  value={selectedCities}
                  onChange={handleCitiesChange}
                  placeholder="City"
                  searchPlaceholder="Search cities..."
                  emptyMessage="No cities found"
                  multiple={true}
                  responsive={true}
                />

                {/* Filter by Prayer Time */}
                <Combobox
                  options={prayerTimeOptions}
                  value={selectedPrayerTimes}
                  onChange={handlePrayerTimesChange}
                  placeholder="Jumuah Time"
                  searchPlaceholder="Search times..."
                  emptyMessage="No times found"
                  multiple={true}
                  responsive={true}
                />
              </div>

              {/* Display selected filters as badges (optional) */}
              {(selectedCities.length > 0 ||
                selectedPrayerTimes.length > 0) && (
                <div className="flex flex-wrap gap-2">
                  {selectedCities.map((city) => (
                    <Badge
                      key={city}
                      variant="outline"
                      className="flex items-center gap-1 bg-primary/10 pr-1 hover:bg-primary/20"
                    >
                      <span>{city}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-5 w-5 rounded-full p-0 hover:bg-muted"
                        onClick={(e: { stopPropagation: () => void }) => {
                          e.stopPropagation()
                          setSelectedCities(
                            selectedCities.filter((c) => c !== city),
                          )
                        }}
                      >
                        <X className="h-3 w-3" />
                        <span className="sr-only">Remove {city} filter</span>
                      </Button>
                    </Badge>
                  ))}
                  {selectedPrayerTimes.map((time) => (
                    <Badge
                      key={time}
                      variant="outline"
                      className="flex items-center gap-1 bg-primary/10 pr-1 hover:bg-primary/20"
                    >
                      <span>{time}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-5 w-5 rounded-full p-0 hover:bg-muted"
                        onClick={(e: { stopPropagation: () => void }) => {
                          e.stopPropagation()
                          setSelectedPrayerTimes(
                            selectedPrayerTimes.filter((t) => t !== time),
                          )
                        }}
                      >
                        <X className="h-3 w-3" />
                        <span className="sr-only">Remove {time} filter</span>
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </MapTableLayout>

      <ResponsiveDialog
        open={dialogOpen}
        setOpen={setDialogOpen}
        title={selectedItem?.title || ''}
      >
        {selectedItem && <MasjidDetails masjid={selectedItem} />}
      </ResponsiveDialog>
    </>
  )
}
