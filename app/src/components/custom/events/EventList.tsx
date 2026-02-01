import {
  format,
  isSameMonth,
  isToday,
  isBefore,
  parseISO,
  isSameDay,
} from 'date-fns'
import { Clock, MapPin } from 'lucide-react'
import { ScrollArea } from '../../../components/ui/scroll-area'
import { Separator } from '../../../components/ui/separator'
import { CalendarEvent } from '../../../stores/eventsStore'

interface EventListProps {
  /** Array of events to display */
  events: CalendarEvent[]
  /** Current date for filtering events */
  date: Date
  /** Function to open event details */
  openEventDetails: (event: CalendarEvent) => void
  /** Ref for the scroll area container */
  scrollAreaRef?: React.RefObject<HTMLDivElement | null>
  /** Ref for the target scroll element */
  scrollTargetRef?: React.RefObject<HTMLDivElement | null>
  /** Whether to filter events by the current month only. Default: true */
  filterByMonth?: boolean
}

/**
 * List view component that displays events in a chronological list format
 */
export function EventList({
  events,
  date,
  openEventDetails,
  scrollAreaRef,
  scrollTargetRef,
  filterByMonth = true,
}: EventListProps) {
  const today = new Date()
  const isCurrentMonth = isSameMonth(date, today)

  // Filter and sort events by date and time
  const filteredEvents = events
    .filter((event) => {
      if (!event._date) return false
      // Only filter by month if filterByMonth is true
      return filterByMonth ? isSameMonth(event._date, date) : true
    })
    .sort((a, b) => {
      const dateComparison =
        (a._date?.getTime() || 0) - (b._date?.getTime() || 0)
      if (dateComparison !== 0) return dateComparison
      return (a._start?.getTime() || 0) - (b._start?.getTime() || 0)
    })

  // Find the nearest upcoming event (only for current month when filtering by month)
  const nearestUpcomingEvent = (filterByMonth ? isCurrentMonth : true)
    ? filteredEvents.find((event) => {
        if (!event._date) return false
        return !isBefore(event._date, today) || isToday(event._date)
      })
    : null

  // Group events by date with events sorted by time within each date
  const eventsByDate = filteredEvents.reduce(
    (acc, event) => {
      if (!event._date) return acc

      const dateStr = format(event._date, 'yyyy-MM-dd')
      if (!acc[dateStr]) {
        acc[dateStr] = []
      }
      acc[dateStr].push(event)

      acc[dateStr].sort(
        (a, b) => (a._start?.getTime() || 0) - (b._start?.getTime() || 0),
      )

      return acc
    },
    {} as Record<string, CalendarEvent[]>,
  )

  /**
   * Determines if an event is in the past
   */
  const isPastEvent = (event: CalendarEvent) => {
    if (!event._date) return false
    const now = new Date()
    return isBefore(event._date, now) && !isToday(event._date)
  }

  return (
    <ScrollArea ref={scrollAreaRef} className="h-[300px] md:h-[600px]">
      <div className="space-y-6">
        {Object.entries(eventsByDate)
          .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
          .map(([dateStr, dayEvents], index, array) => {
            const day = parseISO(dateStr)
            const isCurrentDay = isToday(day)
            const isTargetScrollDay = nearestUpcomingEvent
              ? isSameDay(day, nearestUpcomingEvent._date!)
              : false
            const isLastItem = index === array.length - 1

            return (
              <div
                key={dateStr}
                ref={isTargetScrollDay ? scrollTargetRef : null}
                className={`rounded-lg ${
                  isCurrentDay ? '-ml-4 border-l-4 border-primary pl-3' : ''
                }`}
              >
                <h3 className="mb-3 text-lg font-semibold">
                  {format(day, 'EEEE, MMMM d, yyyy')}
                  {isCurrentDay && (
                    <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                      Today
                    </span>
                  )}
                </h3>
                <div className="space-y-4">
                  {dayEvents.map((event) => {
                    const isPast = isPastEvent(event)

                    return (
                      <div
                        key={event.rowId}
                        onClick={() => openEventDetails(event)}
                        className={`flex w-full cursor-pointer gap-4 rounded-lg border p-3 transition-all hover:shadow-sm ${
                          isPast ? 'opacity-60' : ''
                        }`}
                      >
                        {/* Event Thumbnail */}
                        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                          <img
                            src={event.flyerURL || '/placeholder.svg'}
                            alt={event.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>

                        {/* Event Details */}
                        <div className="flex min-w-0 flex-1 flex-col">
                          <h4
                            className={`font-medium text-ellipsis ${
                              isPast ? 'text-muted-foreground' : ''
                            }`}
                          >
                            {event.name}
                          </h4>

                          {event._start && event._end && (
                            <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Clock className="h-3.5 w-3.5 flex-shrink-0" />
                              <span className="text-ellipsis">
                                {format(event._start, 'h:mm a')} -{' '}
                                {format(event._end, 'h:mm a')}
                              </span>
                            </div>
                          )}

                          {event.location && (
                            <div className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                              <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                              <span className="text-ellipsis">
                                {event.location}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Only show separator if not the last item */}
                {!isLastItem && <Separator className="mt-6" />}
              </div>
            )
          })}
      </div>
    </ScrollArea>
  )
}
