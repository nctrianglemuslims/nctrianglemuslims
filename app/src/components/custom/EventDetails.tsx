import { Fragment } from 'react'
import { Calendar, Clock, MapPin, User, ExternalLink } from 'lucide-react'
import { CalendarEvent } from '../../stores/eventsStore'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '../../components/ui/drawer'
import { Button } from '../../components/ui/button'
import { useIsMobile } from '../../hooks/use-mobile'

// Helper function to format date
const formatDate = (dateString: Date | null): string => {
  if (!dateString) return 'Date TBA'
  return dateString.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

// Helper function to format time
const formatTime = (timeString: Date | null): string => {
  if (!timeString) return ''
  return timeString.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

// Function to create a Google Maps URL with the location
const getGoogleMapsUrl = (location: string): string => {
  const encodedLocation = encodeURIComponent(location)
  return `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`
}

function MultiLineText({ text }: { text: string }) {
  return (
    <div className="overflow-wrap-anywhere break-words">
      {text.split('\n').map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < text.split('\n').length - 1 && <br />}
        </Fragment>
      ))}
    </div>
  )
}

interface EventDetailsViewProps {
  event: CalendarEvent | null
  open: boolean
  setOpen: (open: boolean) => void
}

// Move EventDetails outside as a separate component
function EventDetails({ 
  event, 
  isDrawer = false,
  onImageClick,
  onLocationClick 
}: { 
  event: CalendarEvent
  isDrawer?: boolean
  onImageClick: (url: string, e: React.MouseEvent) => void
  onLocationClick: (location: string, e: React.MouseEvent) => void
}) {
  return (
    <div
      className={`${isDrawer ? 'flex flex-col' : 'grid grid-cols-1 md:grid-cols-2'} gap-6`}
    >
      <div
        className={`relative ${isDrawer ? 'h-[300px]' : 'h-[400px]'} w-full flex-shrink-0`}
      >
        <div className="relative aspect-square h-full w-full overflow-hidden rounded-lg bg-muted">
          {/* Blurred Background Layer */}
          {event.flyerURL && (
            <img
              src={event.flyerURL}
              alt=""
              className="absolute inset-0 h-full w-full object-cover blur-xl opacity-40 scale-110"
              aria-hidden="true"
            />
          )}
          
          {/* Sharp Foreground Image */}
          <img
            src={event.flyerURL}
            alt={event.name}
            className="relative inset-0 h-full w-full cursor-pointer object-contain"
            onClick={(e) => onImageClick(event.flyerURL, e)}
          />

          {event.flyerURL && (
            <div className="absolute right-2 bottom-2 rounded-md bg-background/80 p-1">
              <ExternalLink className="h-4 w-4 text-muted-foreground" />
            </div>
          )}
        </div>
      </div>
      <div className={`min-w-0 space-y-4 ${isDrawer ? '' : 'flex flex-col'}`}>
        <div className="flex-shrink-0 space-y-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
            <span className="text-foreground">{formatDate(event._date)}</span>
          </div>
          {event._start && event._end && (
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
              <span className="text-foreground">
                {formatTime(event._start)} - {formatTime(event._end)}
              </span>
            </div>
          )}
          {event.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
              <span
                className="min-w-0 cursor-pointer break-words text-foreground hover:underline"
                onClick={(e) => onLocationClick(event.location, e)}
              >
                {event.location}
              </span>
            </div>
          )}
          {event.host && (
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
              <span className="min-w-0 break-words text-foreground">
                Hosted by: {event.host}
              </span>
            </div>
          )}
        </div>

        {/* Description area - different behavior for dialog vs drawer */}
        {isDrawer ? (
          // Drawer: Simple layout, natural scrolling
          <div>
            {event.description ? (
              <div className="text-sm text-foreground">
                <MultiLineText text={event.description} />
              </div>
            ) : (
              <div className="text-sm text-muted-foreground italic">
                No additional details available.
              </div>
            )}
          </div>
        ) : (
          // Dialog: Constrained scrollable area
          <div className="min-h-0 flex-1">
            {event.description ? (
              <div className="h-full max-h-[300px] overflow-y-auto text-sm text-foreground">
                <MultiLineText text={event.description} />
              </div>
            ) : (
              <div className="text-sm text-muted-foreground italic">
                No additional details available.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export function EventDetailsView({
  event,
  open,
  setOpen,
}: EventDetailsViewProps) {
  const isMobile = useIsMobile()

  if (!event) return null

  // Handle opening image in new tab
  const handleImageClick = (url: string, e: React.MouseEvent): void => {
    if (!url) return
    e.stopPropagation() // Prevent closing the dialog/drawer
    window.open(url, '_blank')
  }

  // Handle opening location in Google Maps
  const handleLocationClick = (location: string, e: React.MouseEvent): void => {
    if (!location) return
    e.stopPropagation() // Prevent closing the dialog/drawer
    window.open(getGoogleMapsUrl(location), '_blank')
  }

  return (
    <>
      {!isMobile && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="flex max-h-[90vh] flex-col overflow-hidden sm:max-w-2xl">
            <DialogHeader className="flex-shrink-0">
              <DialogTitle className="pr-8 text-xl break-words text-foreground">
                {event.name}
              </DialogTitle>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto">
              <EventDetails 
                event={event}
                onImageClick={handleImageClick}
                onLocationClick={handleLocationClick}
              />
            </div>
          </DialogContent>
        </Dialog>
      )}

      {isMobile && (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent className="bg-background px-4">
            <div className="my-4 max-h-[85vh] overflow-y-auto">
              <DrawerHeader className="text-left">
                <DrawerTitle className="pr-8 text-xl break-words text-foreground">
                  {event.name}
                </DrawerTitle>
              </DrawerHeader>
              <div className="overflow-hidden px-4">
                <EventDetails 
                  event={event}
                  isDrawer={true}
                  onImageClick={handleImageClick}
                  onLocationClick={handleLocationClick}
                />
              </div>
              <DrawerFooter className="pt-2">
                <DrawerClose asChild>
                  <Button variant="outline" className="w-full">
                    Close
                  </Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      )}
    </>
  )
}