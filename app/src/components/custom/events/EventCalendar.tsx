import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isBefore,
  getDay,
} from 'date-fns'
import { ScrollArea } from '../../ui/scroll-area'
import { CalendarEvent } from '../../../stores/eventsStore'

interface EventCalendarProps {
  /** Array of events for the current month */
  events: CalendarEvent[]
  /** Current date for the calendar */
  date: Date
  /** Function to open event details */
  openEventDetails: (event: CalendarEvent) => void
}

/**
 * Calendar view component that displays events in a monthly grid format
 */
export function EventCalendar({
  events,
  date,
  openEventDetails,
}: EventCalendarProps) {
  // Filter and sort events by date and time within the selected month
  const currentMonthEvents = events
    .filter((event) => event._date && isSameMonth(event._date, date))
    .sort((a, b) => {
      const dateComparison =
        (a._date?.getTime() || 0) - (b._date?.getTime() || 0)
      if (dateComparison !== 0) return dateComparison
      return (a._start?.getTime() || 0) - (b._start?.getTime() || 0)
    })

  // Group events by date with events sorted by time within each date
  const eventsByDate = currentMonthEvents.reduce(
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

  // Generate calendar days for the month
  const monthStart = startOfMonth(date)
  const monthEnd = endOfMonth(date)
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Get day of week for the first day (0 = Sunday, 6 = Saturday)
  const startDay = getDay(monthStart)

  // Calendar day names
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="overflow-hidden rounded-lg border">
      {/* Calendar Header */}
      <div className="grid grid-cols-7 bg-muted/50">
        {dayNames.map((day) => (
          <div key={day} className="p-2 text-center text-sm font-medium">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid auto-rows-fr grid-cols-7">
        {/* Empty cells before start of month */}
        {Array.from({ length: startDay }).map((_, index) => (
          <div
            key={`empty-start-${index}`}
            className="min-h-24 border-t border-r p-1"
          />
        ))}

        {/* Days of the month */}
        {calendarDays.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd')
          const dayEvents = eventsByDate[dateStr] || []
          const isPast = isBefore(day, new Date()) && !isToday(day)

          return (
            <div
              key={dateStr}
              className={`min-h-24 border-t border-r p-1 ${
                isToday(day) ? 'bg-muted/20' : ''
              }`}
            >
              <div className="mb-1 flex items-center justify-between">
                <span
                  className={`text-sm font-medium ${
                    isToday(day)
                      ? 'text-primary'
                      : isPast
                        ? 'text-muted-foreground'
                        : ''
                  }`}
                >
                  {format(day, 'd')}
                </span>
                {isToday(day) && (
                  <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] text-primary-foreground">
                    Today
                  </span>
                )}
              </div>

              <ScrollArea className="h-20">
                <div className="space-y-1 p-0.5">
                  {dayEvents.map((event) => (
                    <button
                      key={event.rowId}
                      onClick={() => openEventDetails(event)}
                      className={`w-full rounded px-1 py-0.5 text-left text-xs ${
                        isPastEvent(event)
                          ? 'bg-muted/40 text-muted-foreground'
                          : 'bg-accent text-accent-foreground hover:bg-accent/80'
                      }`}
                    >
                      <span className="block truncate">
                        {event._start ? format(event._start, 'h:mm a') : ''}{' '}
                        {event.name}
                      </span>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )
        })}

        {/* Empty cells after end of month */}
        {Array.from({ length: 6 - getDay(monthEnd) }).map((_, index) => (
          <div
            key={`empty-end-${index}`}
            className="min-h-24 border-t border-r p-1"
          />
        ))}
      </div>
    </div>
  )
}
