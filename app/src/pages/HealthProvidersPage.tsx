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
import { HealthcareProviderDetails } from '../components/custom/maps/details/HealthcareProviderDetails'

// Data & Store
import {
  useHealthcareProviderStore,
  HealthcareProvider,
} from '../stores/healthcareProvidersStore'
import { MapTableLayout } from '../components/custom/maps/MapTableLayout'
import { Combobox } from '../components/custom/Combobox'

export function HealthcarePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<HealthcareProvider | null>(
    null,
  )
  const isMobile = useIsMobile()

  // Get providers data from the store
  const providers = useHealthcareProviderStore((state) => state.providers)
  const loading = useHealthcareProviderStore((state) => state.loading)
  const error = useHealthcareProviderStore((state) => state.error)
  const fetchProviders = useHealthcareProviderStore(
    (state) => state.fetchProviders,
  )

  // Handlers for Combobox onChange events
  const handleCitiesChange = (value: string | string[]) => {
    setSelectedCities(Array.isArray(value) ? value : [value])
  }

  const handleSpecialtiesChange = (value: string | string[]) => {
    setSelectedSpecialties(Array.isArray(value) ? value : [value])
  }

  // Extract unique cities and convert to options format
  const cityOptions = useMemo(() => {
    return [...new Set(providers.map((item) => item.city))]
      .filter(Boolean)
      .sort()
      .map((city) => ({ value: city, label: city }))
  }, [providers])

  // Extract unique specialties and convert to options format
  const specialtyOptions = useMemo(() => {
    const specialtySet = new Set<string>()

    providers.forEach((provider) => {
      // Split specialties by commas and process each one
      const specialties = provider.specialty.split(',').map((s) => s.trim())
      specialties.forEach((specialty) => {
        if (specialty) specialtySet.add(specialty)
      })
    })

    return [...specialtySet]
      .sort()
      .map((specialty) => ({ value: specialty, label: specialty }))
  }, [providers])

  // Filter data based on search and filters
  const filteredData = useMemo(() => {
    return providers.filter((provider) => {
      // Search filter
      const searchTermLower = searchTerm.toLowerCase()
      const searchMatch =
        !searchTerm ||
        provider.title.toLowerCase().includes(searchTermLower) ||
        provider.specialty.toLowerCase().includes(searchTermLower) ||
        provider.address.toLowerCase().includes(searchTermLower) ||
        provider.city.toLowerCase().includes(searchTermLower) ||
        provider.phoneNumber.toLowerCase().includes(searchTermLower)

      // City filter
      const cityMatch =
        selectedCities.length === 0 ||
        (provider.city && selectedCities.includes(provider.city))

      // Specialty filter - check if any selected specialty is in the provider's specialties
      const specialtyMatch =
        selectedSpecialties.length === 0 ||
        selectedSpecialties.some((selected) =>
          provider.specialty.toLowerCase().includes(selected.toLowerCase()),
        )

      return searchMatch && cityMatch && specialtyMatch
    })
  }, [providers, searchTerm, selectedCities, selectedSpecialties])

  // Column definitions for the table
  const columnDefs = [
    { field: 'title', headerName: 'Name', flex: 1, minWidth: 200 },
    { field: 'specialty', headerName: 'Specialty', flex: 1, minWidth: 200 },
    { field: 'city', headerName: 'City', width: 120 },
  ]

  const handleItemClick = (item: HealthcareProvider) => {
    setSelectedItem(item)
    setDialogOpen(true)
  }

  // Function to get coordinates from a provider
  const getCoordinates = (provider: HealthcareProvider) => provider.coordinates

  // Render loading state if data is loading
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Skeleton className="mb-2 h-8 w-72" />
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
          <h1 className="mb-2 text-2xl font-bold">
            Muslim Healthcare Providers in the Triangle
          </h1>
          <p className="mb-4 text-muted-foreground">
            Find Muslim healthcare professionals in the Raleigh-Durham-Chapel
            Hill area.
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
              onClick={() => fetchProviders()}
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
      <MapTableLayout<HealthcareProvider>
        title="Muslim Healthcare Providers in the Triangle"
        description="Find Muslim healthcare professionals in the Raleigh-Durham-Chapel Hill area."
        contactText="Know of a provider that's not listed here? Please submit it through our"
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
                    placeholder="Search healthcare providers by name, specialty, address, or phone..."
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

                {/* Filter by Specialty */}
                <Combobox
                  options={specialtyOptions}
                  value={selectedSpecialties}
                  onChange={handleSpecialtiesChange}
                  placeholder="Specialty"
                  searchPlaceholder="Search specialties..."
                  emptyMessage="No specialties found"
                  multiple={true}
                  responsive={true}
                />
              </div>

              {/* Display selected filters as badges (optional) */}
              {(selectedCities.length > 0 ||
                selectedSpecialties.length > 0) && (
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
                  {selectedSpecialties.map((specialty) => (
                    <Badge
                      key={specialty}
                      variant="outline"
                      className="flex items-center gap-1 bg-primary/10 pr-1 hover:bg-primary/20"
                    >
                      <span>{specialty}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-5 w-5 rounded-full p-0 hover:bg-muted"
                        onClick={(e: { stopPropagation: () => void }) => {
                          e.stopPropagation()
                          setSelectedSpecialties(
                            selectedSpecialties.filter((s) => s !== specialty),
                          )
                        }}
                      >
                        <X className="h-3 w-3" />
                        <span className="sr-only">
                          Remove {specialty} filter
                        </span>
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
        {selectedItem && <HealthcareProviderDetails provider={selectedItem} />}
      </ResponsiveDialog>
    </>
  )
}
