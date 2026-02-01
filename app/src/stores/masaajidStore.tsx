import React, { createContext, useContext, ReactNode, useEffect } from 'react'
import { create, StoreApi, UseBoundStore } from 'zustand'
import Papa from 'papaparse'

/**
 * Raw CSV row as parsed by Papa (all fields optional)
 */
interface RawMasjidData {
  title?: unknown
  address?: unknown
  link?: unknown
  coordinates?: unknown
  prayerTimes?: unknown
  city?: unknown
  [key: string]: unknown
}

/**
 * Fully typed masjid with parsed values and fallbacks
 */
export type Masjid = {
  title: string
  address: string
  link: string
  coordinates: [number, number]
  prayerTimes: string[]
  city: string
}

/**
 * Store state shape including helper selectors
 */
interface MasaajidState {
  masaajid: Masjid[]
  loading: boolean
  error: string | null
  fetchMasaajid: () => Promise<void>
  getMasjidsByCity: (city: string) => Masjid[]
  getMasjidsByPrayerTime: (time: string) => Masjid[]
}

/**
 * Creates a new Zustand store to fetch, hold, and query masaajid data
 */
export function createMasaajidStore(
  url: string,
): UseBoundStore<StoreApi<MasaajidState>> {
  return create<MasaajidState>((set, get) => ({
    masaajid: [],
    loading: false,
    error: null,

    fetchMasaajid: async () => {
      set({ loading: true, error: null })
      try {
        const resp = await fetch(url)
        if (!resp.ok)
          throw new Error(`Network response was not ok: ${resp.statusText}`)

        const csvText = await resp.text()
        const parsed = Papa.parse<RawMasjidData>(csvText, {
          header: true,
          skipEmptyLines: true,
        })

        if (parsed.errors.length) {
          console.error('CSV parsing errors:', parsed.errors)
          set({ error: 'Error parsing masjid data', loading: false })
          return
        }

        const mappedMasaajid: Masjid[] = (parsed.data ?? []).map((raw) => {
          const toStr = (v: unknown): string =>
            typeof v === 'string' && v.trim() ? v : ''

          // Extract raw strings
          const title = toStr(raw.title)
          const address = toStr(raw.address)
          const link = toStr(raw.link)
          const city = toStr(raw.city)

          // Parse coordinates from a string like "[35.7898309, -78.69123647937957]"
          let coordinates: [number, number] = [0, 0]
          try {
            const coordStr = toStr(raw.coordinates)
            if (coordStr) {
              // Try to parse as JSON if it looks like an array
              if (coordStr.startsWith('[') && coordStr.endsWith(']')) {
                const parsed = JSON.parse(coordStr) as number[]
                if (Array.isArray(parsed) && parsed.length >= 2) {
                  coordinates = [parsed[0], parsed[1]]
                }
              } else {
                // Try to extract numbers using regex
                const matches = coordStr.match(/-?\d+\.\d+/g)
                if (matches && matches.length >= 2) {
                  coordinates = [parseFloat(matches[0]), parseFloat(matches[1])]
                }
              }
            }
          } catch (err) {
            console.error(
              `Failed to parse coordinates for masjid "${title}":`,
              err,
            )
          }

          // Parse prayer times from a string like '["11:30 AM", "1:00 PM", "3:00 PM"]'
          let prayerTimes: string[] = []
          try {
            const prayerStr = toStr(raw.prayerTimes)
            if (prayerStr) {
              // Try to parse as JSON if it looks like an array
              if (prayerStr.startsWith('[') && prayerStr.endsWith(']')) {
                const parsed = JSON.parse(prayerStr)
                if (Array.isArray(parsed)) {
                  prayerTimes = parsed.map(String)
                }
              } else {
                // Fallback to comma-separated list
                prayerTimes = prayerStr.split(',').map((s) => s.trim())
              }
            }
          } catch (err) {
            console.error(
              `Failed to parse prayer times for masjid "${title}":`,
              err,
            )
          }

          return {
            title,
            address,
            link,
            coordinates,
            prayerTimes,
            city,
          }
        })

        set({ masaajid: mappedMasaajid, loading: false })
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err)
        set({ error: msg, loading: false })
      }
    },

    getMasjidsByCity: (city: string) => {
      return get().masaajid.filter(
        (masjid) => masjid.city.toLowerCase() === city.toLowerCase(),
      )
    },

    getMasjidsByPrayerTime: (time: string) => {
      const timePattern = time.toLowerCase()
      return get().masaajid.filter((masjid) =>
        masjid.prayerTimes.some((t) => t.toLowerCase().includes(timePattern)),
      )
    },
  }))
}

type TMasaajidStore = ReturnType<typeof createMasaajidStore>
export const MasaajidStoreContext = createContext<TMasaajidStore | null>(null)

/**
 * Hook to consume masaajid store slices
 */
export function useMasaajidStore<T>(selector: (state: MasaajidState) => T): T {
  const store = useContext(MasaajidStoreContext)
  if (!store)
    throw new Error(
      'useMasaajidStore must be used within MasaajidStoreProvider',
    )
  return store(selector)
}

/**
 * Provider that creates and initializes the masaajid store
 */
export function MasaajidStoreProvider({
  children,
  url,
}: {
  children: ReactNode
  url: string
}) {
  const storeRef = React.useRef<TMasaajidStore | null>(null)
  if (!storeRef.current) storeRef.current = createMasaajidStore(url)

  useEffect(() => {
    storeRef.current?.getState().fetchMasaajid()
  }, [url])

  return (
    <MasaajidStoreContext.Provider value={storeRef.current!}>
      {children}
    </MasaajidStoreContext.Provider>
  )
}
