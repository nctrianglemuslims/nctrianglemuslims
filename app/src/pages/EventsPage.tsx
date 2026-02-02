import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { format, addMonths, subMonths, isSameMonth } from 'date-fns'
import { Button } from '../components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Skeleton } from '../components/ui/skeleton'
import { PlusCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEventsStore } from '../stores/eventsStore'
import { useEventDetails } from '../hooks/use-event-details'
import { EventDetailsView } from '../components/custom/EventDetails'
import { EventCalendar } from '../components/custom/events/EventCalendar'
import { EventList } from '../components/custom/events/EventList'
import { useIsMobile } from '../hooks/use-mobile'
import {ROUTES} from '../constants/routes.ts';

export function EventsPage() {
  const [date, setDate] = useState<Date>(new Date())
  const isMobile = useIsMobile()
  
  // On desktop, allow toggling between calendar and list
  // On mobile, always use list view
  const [desktopView, setDesktopView] = useState<'calendar' | 'list'>('calendar')
  
  // Derive the actual view from isMobile
  const view = isMobile ? 'list' : desktopView
  
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const scrollTargetRef = useRef<HTMLDivElement>(null)

  const events = useEventsStore((state) => state.events)
  const loading = useEventsStore((state) => state.loading)
  const error = useEventsStore((state) => state.error)
  const fetchEvents = useEventsStore((state) => state.fetchEvents)

  const { selectedEvent, open, setOpen, openEventDetails } = useEventDetails()

  // Filter events for the current month
  const currentMonthEvents = events.filter(
    (event) => event._date && isSameMonth(event._date, date),
  )

  // Refetch events when the page loads
  useEffect(() => {
    fetchEvents()
  }, [fetchEvents])

  // Auto-scroll logic for list view
  useEffect(() => {
    if (view === 'list' && scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        '[data-radix-scroll-area-viewport]',
      )
      if (!scrollContainer) return

      const today = new Date()
      const isCurrentMonth =
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()

      if (isCurrentMonth && scrollTargetRef.current) {
        // Scroll to nearest upcoming event in current month
        const targetElement = scrollTargetRef.current
        const containerRect = scrollContainer.getBoundingClientRect()
        const targetRect = targetElement.getBoundingClientRect()

        const scrollTop =
          targetRect.top - containerRect.top + scrollContainer.scrollTop - 20 // 20px offset

        scrollContainer.scrollTo({
          top: scrollTop,
          behavior: 'auto',
        })
      } else if (!isCurrentMonth) {
        // Scroll to top for other months
        scrollContainer.scrollTo({
          top: 0,
          behavior: 'auto',
        })
      }
    }
  }, [view, events, currentMonthEvents.length, date])

  /**
   * Navigate to previous month
   */
  const previousMonth = () => {
    setDate(subMonths(date, 1))
  }

  /**
   * Navigate to next month
   */
  const nextMonth = () => {
    setDate(addMonths(date, 1))
  }

  /**
   * Navigate to current month
   */
  const currentMonth = () => {
    setDate(new Date())
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Events Calendar</h1>
        <p className="mb-4 text-muted-foreground">
          Browse upcoming events in the Triangle Muslim community
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link to={ROUTES.ADD_EVENT} target="_blank">
            <Button className="inline-flex gap-2">
              <PlusCircle className="h-4 w-4" />
              Submit an Event
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground">
            Have an event you'd like to add to our calendar? Submit it for
            review.
          </p>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            onClick={previousMonth}
            variant="outline"
            size="icon"
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Previous month</span>
          </Button>
          <h2 className="text-xl font-semibold">{format(date, 'MMMM yyyy')}</h2>
          <Button
            onClick={nextMonth}
            variant="outline"
            size="icon"
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Next month</span>
          </Button>
          <Button
            onClick={currentMonth}
            variant="ghost"
            size="sm"
            className="ml-2 text-xs"
          >
            Today
          </Button>
        </div>

        {/* View Toggle (Desktop only) */}
        {!isMobile && (
          <Tabs
            value={desktopView}
            onValueChange={(v: string) => setDesktopView(v as 'calendar' | 'list')}
          >
            <TabsList>
              <TabsTrigger value="calendar">Calendar View</TabsTrigger>
              <TabsTrigger value="list">List View</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="space-y-4">
          <Skeleton className="h-[400px] w-full rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="rounded-md bg-destructive/10 p-4 text-destructive">
          <p>Could not load events: {error}</p>
          <Button onClick={fetchEvents} variant="outline" className="mt-2">
            Try Again
          </Button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && events.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12">
          <h3 className="text-lg font-medium">No events found</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            There are no events scheduled at this time.
          </p>
          <Link to={ROUTES.ADD_EVENT} target="_blank" className="mt-4">
            <Button size="sm">Submit an Event</Button>
          </Link>
        </div>
      )}

      {/* No Events This Month */}
      {!loading &&
        !error &&
        events.length > 0 &&
        currentMonthEvents.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12">
            <h3 className="text-lg font-medium">No events this month</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              There are no events scheduled for {format(date, 'MMMM yyyy')}.
            </p>
            <div className="mt-4 flex gap-2">
              <Button size="sm" onClick={previousMonth}>
                <ChevronLeft className="mr-1 h-4 w-4" />
                Previous Month
              </Button>
              <Button size="sm" onClick={nextMonth}>
                Next Month
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

      {/* Content */}
      {!loading &&
        !error &&
        events.length > 0 &&
        currentMonthEvents.length > 0 && (
          <>
            {/* Calendar View (Desktop only) */}
            {view === 'calendar' && !isMobile && (
              <div className="mb-8">
                <EventCalendar
                  events={events}
                  date={date}
                  openEventDetails={openEventDetails}
                />
              </div>
            )}

            {/* List View */}
            {(view === 'list' || isMobile) && (
              <EventList
                events={events}
                date={date}
                openEventDetails={openEventDetails}
                scrollAreaRef={scrollAreaRef}
                scrollTargetRef={scrollTargetRef}
                filterByMonth={true}
              />
            )}
          </>
        )}

      {/* Event Details Dialog */}
      <EventDetailsView event={selectedEvent} open={open} setOpen={setOpen} />
    </div>
  )
}

export default EventsPage