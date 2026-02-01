import { useState, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useIsMobile } from '../../../hooks/use-mobile'
import { ChevronDown, ChevronUp } from 'lucide-react'

// UI Components
import { Tabs, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Button } from '../../../components/ui/button'

// Map-related Components
import Map from '../../../components/custom/maps/Map'
import MapDataTable from '../../../components/custom/maps/MapDataTable'

interface LocationData {
  coordinates: [number, number]
  [key: string]: unknown
}

interface MapTableLayoutProps<T extends LocationData> {
  title: string
  description: string
  contactText: string
  children: ReactNode
  data: T[]
  coordinatesFn: (item: T) => [number, number]
  columnDefs: Record<string, unknown>[]
  onItemClick: (item: T) => void
  banner?: ReactNode
}

export function MapTableLayout<T extends LocationData>({
  title,
  description,
  contactText,
  children,
  data,
  coordinatesFn,
  columnDefs,
  onItemClick,
  banner,
}: MapTableLayoutProps<T>) {
  const isMobile = useIsMobile()
  
  // Only track user's manual selection on mobile
  const [mobileViewSelection, setMobileViewSelection] = useState('map')
  
  // Derive the actual active view - on mobile use selection, on desktop show both
  const activeView = isMobile ? mobileViewSelection : 'both'
  
  // Derive filter expansion state from isMobile
  const [userToggledFilters, setUserToggledFilters] = useState(false)
  const filtersExpanded = isMobile ? userToggledFilters : true

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="mb-2 text-2xl font-bold">{title}</h1>
        <p className="mb-4 text-muted-foreground">{description}</p>

        {/* Mobile Toggle For Filters */}
        {isMobile && (
          <Button
            variant="outline"
            size="sm"
            className="mb-2 flex w-full items-center justify-between"
            onClick={() => setUserToggledFilters(!userToggledFilters)}
          >
            <span>Search & Filters</span>
            {filtersExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        )}
      </div>
      {/* Collapsible filters section */}
      {filtersExpanded && (
        <>
          <div className={`${isMobile ? 'mb-2' : 'mb-6'}`}>{children}</div>

          {/* Banner only when filters expanded */}
          {banner && <div className="mb-4">{banner}</div>}
        </>
      )}
      {/* Mobile View Toggle */}
      {isMobile && (
        <div className="mb-2 pt-1">
          <Tabs
            value={mobileViewSelection}
            onValueChange={setMobileViewSelection}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="map">Map View</TabsTrigger>
              <TabsTrigger value="table">Table View</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      )}

      {/* Map and Table Views */}
      <div className={`grid gap-6 ${isMobile ? '' : 'md:grid-cols-2'}`}>
        <div
          className={
            isMobile ? (activeView === 'map' ? 'block' : 'hidden') : ''
          }
        >
          <div className="h-[400px] overflow-hidden rounded-lg border md:h-[600px]">
            <Map
              data={data}
              getCoordinates={coordinatesFn}
              onMarkerClick={onItemClick}
              zoom={10}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>
        <div
          className={
            isMobile ? (activeView === 'table' ? 'block' : 'hidden') : ''
          }
        >
          <div className="rounded-lg border">
            <MapDataTable
              rowData={data}
              columnDefs={columnDefs}
              onRowClicked={onItemClick}
              style={{
                width: '100%',
                height: isMobile ? '400px' : '600px',
              }}
            />
          </div>
        </div>
      </div>
      <div className="mt-4 text-sm text-muted-foreground">
        <p>
          Showing {data.length} {data.length === 1 ? 'result' : 'results'}
        </p>
      </div>
      {
        <div className="mt-4 text-sm text-muted-foreground">
          <p>
            {contactText}{' '}
            <Link to="/contact" className="text-primary hover:underline">
              contact page
            </Link>
            .
          </p>
        </div>
      }
    </div>
  )
}