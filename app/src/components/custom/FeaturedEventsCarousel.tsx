import { Card } from '../../components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../../components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import { CalendarEvent } from '../../stores/eventsStore'
import { useEventDetails } from '../../hooks/use-event-details'
import { EventDetailsView } from './EventDetails'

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

export function FeaturedEventsCarousel({
  events,
}: {
  events: CalendarEvent[]
}) {
  const { selectedEvent, open, setOpen, openEventDetails } = useEventDetails()

  return (
    <>
      <div className="flex w-full justify-center overflow-x-hidden">
        <Carousel
          className="relative w-full max-w-5xl"
          opts={{
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 2000,
              stopOnMouseEnter: true,
              stopOnInteraction: false,
            }),
          ]}
        >
          <CarouselContent className="-ml-4">
            {events.map((event) => (
              <CarouselItem
                key={event.rowId}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1">
                  <Card
                    className="cursor-pointer overflow-hidden py-0 transition-all hover:shadow-lg"
                    onClick={() => openEventDetails(event)}
                  >
                    <div className="relative aspect-square w-full bg-muted">
                      <div className="relative absolute inset-0 h-full w-full overflow-hidden">
                        {/* Blurred Background Layer */}
                        <img
                          src={event.flyerURL}
                          alt=""
                          className="absolute inset-0 h-full w-full object-cover blur-lg opacity-30 scale-110"
                          aria-hidden="true"
                        />

                        {/* Main Image with Hover Effect */}
                        <img
                          src={event.flyerURL}
                          alt={event.name}
                          className="relative h-full w-full object-contain transition-transform hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="absolute right-0 bottom-0 left-0 bg-background/80 p-4 dark:bg-background/90">
                        <h3 className="truncate text-lg font-bold text-foreground">
                          {event.name}
                        </h3>
                        <div className="mt-1 text-sm text-muted-foreground">
                          {formatDate(event._date)}
                          {event._start && (
                            <span className="ml-1">
                              at{' '}
                              {event._start.toLocaleTimeString('en-US', {
                                hour: 'numeric',
                                minute: '2-digit',
                                hour12: true,
                              })}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="absolute top-1/2 -left-4 hidden -translate-y-1/2 md:block">
            <CarouselPrevious className="h-12 w-12" />
          </div>
          <div className="absolute top-1/2 -right-4 hidden -translate-y-1/2 md:block">
            <CarouselNext className="h-12 w-12" />
          </div>
        </Carousel>
      </div>

      <EventDetailsView event={selectedEvent} open={open} setOpen={setOpen} />
    </>
  )
}
