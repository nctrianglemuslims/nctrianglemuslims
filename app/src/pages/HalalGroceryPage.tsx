import { useState, useMemo } from 'react'
import { useIsMobile } from '../hooks/use-mobile'
import { InfoIcon, ExternalLinkIcon, Search, X } from 'lucide-react'

// UI Components
import { Input } from '../components/ui/input'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Alert, AlertTitle, AlertDescription } from '../components/ui/alert'
import { Card, CardContent } from '../components/ui/card'
import { Skeleton } from '../components/ui/skeleton'

// Map-related Components
import { ResponsiveDialog } from '../components/custom/ResponsiveDialog'
import { GroceryStoreDetails } from '../components/custom/maps/details/GroceryStoreDetails'

// Data & Store
import { useGroceryStoreStore, GroceryStore } from '../stores/groceryStore'
import { MapTableLayout } from '../components/custom/maps/MapTableLayout'
import { Combobox } from '../components/custom/Combobox'
import { Link } from 'react-router-dom'

export function HalalGroceryPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<GroceryStore | null>(null)
  const isMobile = useIsMobile()

  // Get stores data from the store
  const stores = useGroceryStoreStore((state) => state.stores)
  const loading = useGroceryStoreStore((state) => state.loading)
  const error = useGroceryStoreStore((state) => state.error)
  const fetchStores = useGroceryStoreStore((state) => state.fetchStores)

  // Handler for Combobox onChange
  const handleCitiesChange = (value: string | string[]) => {
    setSelectedCities(Array.isArray(value) ? value : [value])
  }

  // Extract unique cities and convert to options format
  const cityOptions = useMemo(() => {
    return [...new Set(stores.map((item) => item.city))]
      .filter(Boolean)
      .sort()
      .map((city) => ({ value: city, label: city }))
  }, [stores])

  // Filter data based on search and filters
  const filteredData = useMemo(() => {
    return stores.filter((store) => {
      // Search filter
      const searchTermLower = searchTerm.toLowerCase()
      const searchMatch =
        !searchTerm ||
        store.name.toLowerCase().includes(searchTermLower) ||
        store.address.toLowerCase().includes(searchTermLower) ||
        store.city.toLowerCase().includes(searchTermLower)

      // City filter
      const cityMatch =
        selectedCities.length === 0 || selectedCities.includes(store.city)

      return searchMatch && cityMatch
    })
  }, [stores, searchTerm, selectedCities])

  // Column definitions for the table
  const columnDefs = [
    { field: 'name', headerName: 'Name', flex: 1, minWidth: 200 },
    { field: 'city', headerName: 'City', width: 120 },
  ]

  const handleItemClick = (item: GroceryStore) => {
    setSelectedItem(item)
    setDialogOpen(true)
  }

  // Banner for HalalEatsNC
  const banner = (
    <Alert className="border bg-muted/50 shadow-sm">
      <InfoIcon className="h-4 w-4" />
      <AlertTitle>Looking for halal restaurants?</AlertTitle>
      <AlertDescription className="mt-1.5">
        <span className="text-sm text-muted-foreground">
          Visit{' '}
          <Link
            to="https://halaleatsnc.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
          >
            HalalEatsNC.com <ExternalLinkIcon className="h-3.5 w-3.5" />
          </Link>{' '}
          for a comprehensive list of halal restaurants in North Carolina.
        </span>
      </AlertDescription>
    </Alert>
  )

  // Function to get coordinates from a store
  const getCoordinates = (store: GroceryStore) => store.coordinates

  // Render loading state if data is loading
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Skeleton className="mb-2 h-8 w-72" />
          <Skeleton className="h-4 w-full max-w-lg" />
        </div>
        {banner}
        <div className="my-6">
          <Card>
            <CardContent className="p-4">
              <Skeleton className="h-36 w-full" />
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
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
            Halal Grocery Stores in the Triangle
          </h1>
          <p className="mb-4 text-muted-foreground">
            Find halal grocery stores and markets in the Raleigh-Durham-Chapel
            Hill area.
          </p>
          {banner}
        </div>
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="p-6">
            <h2 className="mb-2 text-lg font-semibold text-destructive">
              Error loading data
            </h2>
            <p className="mb-4 text-destructive/90">{error}</p>
            <Button
              variant="outline"
              onClick={() => fetchStores()}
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
      <MapTableLayout<GroceryStore>
        title="Halal Grocery Stores in the Triangle"
        description="Find halal grocery stores and markets in the Raleigh-Durham-Chapel Hill area."
        contactText="Know of a store that's not listed here? Please submit it through our"
        banner={banner}
        data={filteredData}
        coordinatesFn={getCoordinates}
        columnDefs={columnDefs}
        onItemClick={handleItemClick}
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
                    placeholder="Search grocery stores by name, address, or city..."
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
              </div>

              {/* Display selected filters as badges (optional) */}
              {selectedCities.length > 0 && (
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
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </MapTableLayout>

      <ResponsiveDialog
        open={dialogOpen}
        setOpen={setDialogOpen}
        title={selectedItem?.name || ''}
      >
        {selectedItem && <GroceryStoreDetails store={selectedItem} />}
      </ResponsiveDialog>
    </>
  )
}
