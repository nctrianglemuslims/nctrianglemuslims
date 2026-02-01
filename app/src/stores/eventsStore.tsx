import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react'
import { create, StoreApi, UseBoundStore } from 'zustand'
import Papa from 'papaparse'
import { parseISO, isValid, parse } from 'date-fns'

/**
 * Raw CSV row as parsed by Papa (all fields optional)
 */
interface RawEventData {
  name?: unknown
  host?: unknown
  date?: unknown
  startTime?: unknown
  endTime?: unknown
  description?: unknown
  location?: unknown
  flyerURL?: unknown
  status?: unknown
  isFeatured?: unknown
  rowId?: unknown
  [key: string]: unknown
}

/**
 * Fully typed event with parsed dates and fallback values
 */
export interface CalendarEvent {
  name: string
  host: string
  date: string
  startTime: string
  endTime: string
  description: string
  location: string
  flyerURL: string
  status: string
  isFeatured: boolean
  rowId: string

  _date: Date | null
  _start: Date | null
  _end: Date | null
}

/**
 * Store state shape including helper selectors
 */
interface EventsState {
  events: CalendarEvent[]
  loading: boolean
  error: string | null
  fetchEvents: () => Promise<void>
  getFeaturedEvents: () => CalendarEvent[]
  getUpcomingFeaturedEvents: () => CalendarEvent[]
  getEventsByMonth: (month: number, year: number) => CalendarEvent[]
  getNextUpcomingEvents: (count?: number) => CalendarEvent[]
  getUpcomingEventsWeek: () => CalendarEvent[]
  getUpcomingEventsMonth: () => CalendarEvent[]
}

/**
 * Creates a new Zustand store to fetch, hold, and query calendar events
 */
export function createEventsStore(
  url: string,
): UseBoundStore<StoreApi<EventsState>> {
  // Helper to check if a date is today or in the future
  const isAfterOrToday = (d: Date | null) => {
    if (!d) return false
    const now = new Date()
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    return d.getTime() >= todayMid.getTime()
  }

  // Helper for sorting events by date and then by start time
  const sortEventsByDateAndTime = (
    a: CalendarEvent,
    b: CalendarEvent,
  ): number => {
    // First compare by date
    const dateComparison = (a._date?.getTime() || 0) - (b._date?.getTime() || 0)
    if (dateComparison !== 0) return dateComparison

    // If dates are the same, compare by start time
    return (a._start?.getTime() || 0) - (b._start?.getTime() || 0)
  }

  return create<EventsState>((set, get) => ({
    events: [],
    loading: false,
    error: null,

    fetchEvents: async () => {
      set({ loading: true, error: null })
      try {
        const resp = await fetch(url)
        if (!resp.ok)
          throw new Error(`Network response was not ok: ${resp.statusText}`)

        const csvText = await resp.text()
        const parsed = Papa.parse<RawEventData>(csvText, {
          header: true,
          skipEmptyLines: true,
        })

        if (parsed.errors.length) {
          console.error('CSV parsing errors:', parsed.errors)
          set({ error: 'Error parsing event data', loading: false })
          return
        }

        const mappedEvents: CalendarEvent[] = (parsed.data ?? []).map((raw) => {
          const toStr = (v: unknown): string =>
            typeof v === 'string' && v.trim() ? v : ''

          // Extract raw strings
          const name = toStr(raw.name)
          const host = toStr(raw.host)
          const description = toStr(raw.description)
          const location = toStr(raw.location)

          // Default
          // const flyerURL = toStr(raw.flyerURL)

          // Extract the ID and turn it into a thumbnail to circumvent CORS
          const fileId = toStr(raw.flyerURL).split('id=')[1];
          const flyerURL = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
          
          const status = toStr(raw.status)
          const rowId = toStr(raw.rowId)
          const dateStr = toStr(raw.date)
          const startStr = toStr(raw.startTime)
          const endStr = toStr(raw.endTime)

          // Parse date/time with date-fns
          const parsedDate = parseISO(dateStr)
          const _date = isValid(parsedDate) ? parsedDate : null

          const parsedStart = _date
            ? parse(startStr, 'HH:mm:ss', parsedDate)
            : new Date('')
          const _start = isValid(parsedStart) ? parsedStart : null

          const parsedEnd = _date
            ? parse(endStr, 'HH:mm:ss', parsedDate)
            : new Date('')
          const _end = isValid(parsedEnd) ? parsedEnd : null

          // Parse boolean flag
          let isFeatured = false
          if (typeof raw.isFeatured === 'boolean') isFeatured = raw.isFeatured
          else if (typeof raw.isFeatured === 'string') {
            isFeatured = raw.isFeatured.toLowerCase() === 'true'
          }

          return {
            name,
            host,
            date: dateStr,
            startTime: startStr,
            endTime: endStr,
            description,
            location,
            flyerURL,
            status,
            isFeatured,
            rowId,
            _date,
            _start,
            _end,
          }
        })

        set({ events: mappedEvents, loading: false })
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err)
        set({ error: msg, loading: false })
      }
    },

    getFeaturedEvents: () => {
      return get()
        .events.slice()
        .filter((event) => event.isFeatured)
        .sort(sortEventsByDateAndTime)
    },

    getUpcomingFeaturedEvents: () => {
      return get()
        .events.slice()
        .filter((event) => event.isFeatured && isAfterOrToday(event._date))
        .sort(sortEventsByDateAndTime)
    },

    getEventsByMonth: (month: number, year: number) => {
      return get()
        .events.filter((event) => {
          if (!event._date) return false
          return (
            event._date.getMonth() === month &&
            event._date.getFullYear() === year
          )
        })
        .sort(sortEventsByDateAndTime)
    },

    getNextUpcomingEvents: (count = 10) => {
      return get()
        .events.slice()
        .filter((event) => isAfterOrToday(event._date))
        .sort(sortEventsByDateAndTime)
        .slice(0, count)
    },

    // Get all upcoming events for the next 7 days
    getUpcomingEventsWeek: () => {
      const today = new Date()
      const oneWeekFromNow = new Date(today)
      oneWeekFromNow.setDate(today.getDate() + 7)

      return get()
        .events.slice()
        .filter((event) => {
          if (!event._date) return false
          return event._date <= oneWeekFromNow && isAfterOrToday(event._date)
        })
        .sort(sortEventsByDateAndTime)
    },

    // Get all upcoming events for the next month
    getUpcomingEventsMonth: () => {
      const today = new Date()
      const oneMonthFromNow = new Date(today)
      oneMonthFromNow.setMonth(today.getMonth() + 1)

      return get()
        .events.slice()
        .filter((event) => {
          if (!event._date) return false
          return event._date <= oneMonthFromNow && isAfterOrToday(event._date)
        })
        .sort(sortEventsByDateAndTime)
    },
  }))
}

type TEventsStore = ReturnType<typeof createEventsStore>
export const EventsStoreContext = createContext<TEventsStore | null>(null)

/**
 * Hook to consume events store slices
 */
export function useEventsStore<T>(selector: (state: EventsState) => T): T {
  const store = useContext(EventsStoreContext)
  if (!store)
    throw new Error('useEventsStore must be used within EventsStoreProvider')
  return store(selector)
}

/**
 * Provider that creates and initializes the events store
 */
export function EventsStoreProvider({
  children,
  url,
}: {
  children: ReactNode
  url: string
}) {
  // Use useState with lazy initialization instead of useRef
  const [store] = useState(() => createEventsStore(url))

  useEffect(() => {
    store.getState().fetchEvents()
  }, [store, url])

  return (
    <EventsStoreContext.Provider value={store}>
      {children}
    </EventsStoreContext.Provider>
  )
}