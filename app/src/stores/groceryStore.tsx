import React, { createContext, useContext, ReactNode, useEffect } from 'react'
import { create, StoreApi, UseBoundStore } from 'zustand'
import Papa from 'papaparse'

/**
 * Raw CSV row as parsed by Papa (all fields optional)
 */
interface RawGroceryStoreData {
  name?: unknown
  city?: unknown
  coordinates?: unknown
  address?: unknown
  [key: string]: unknown
}

/**
 * Fully typed grocery store with parsed values and fallbacks
 */
export type GroceryStore = {
  name: string
  city: string
  coordinates: [number, number]
  address: string
}

/**
 * Store state shape including helper selectors
 */
interface GroceryStoreState {
  stores: GroceryStore[]
  loading: boolean
  error: string | null
  fetchStores: () => Promise<void>
  getStoresByCity: (city: string) => GroceryStore[]
}

/**
 * Creates a new Zustand store to fetch, hold, and query grocery store data
 */
export function createGroceryStoreStore(
  url: string,
): UseBoundStore<StoreApi<GroceryStoreState>> {
  return create<GroceryStoreState>((set, get) => ({
    stores: [],
    loading: false,
    error: null,

    fetchStores: async () => {
      set({ loading: true, error: null })
      try {
        const resp = await fetch(url)
        if (!resp.ok)
          throw new Error(`Network response was not ok: ${resp.statusText}`)

        const csvText = await resp.text()
        const parsed = Papa.parse<RawGroceryStoreData>(csvText, {
          header: true,
          skipEmptyLines: true,
        })

        if (parsed.errors.length) {
          console.error('CSV parsing errors:', parsed.errors)
          set({ error: 'Error parsing grocery store data', loading: false })
          return
        }

        const mappedStores: GroceryStore[] = (parsed.data ?? []).map((raw) => {
          const toStr = (v: unknown): string =>
            typeof v === 'string' && v.trim() ? v : ''

          // Extract raw strings
          const name = toStr(raw.name)
          const city = toStr(raw.city)
          const address = toStr(raw.address)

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
              `Failed to parse coordinates for store "${name}":`,
              err,
            )
          }

          return {
            name,
            city,
            coordinates,
            address,
          }
        })

        set({ stores: mappedStores, loading: false })
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err)
        set({ error: msg, loading: false })
      }
    },

    getStoresByCity: (city: string) => {
      return get().stores.filter(
        (store) => store.city.toLowerCase() === city.toLowerCase(),
      )
    },
  }))
}

type TGroceryStoreStore = ReturnType<typeof createGroceryStoreStore>
export const GroceryStoreContext = createContext<TGroceryStoreStore | null>(
  null,
)

/**
 * Hook to consume grocery store slices
 */
export function useGroceryStoreStore<T>(
  selector: (state: GroceryStoreState) => T,
): T {
  const store = useContext(GroceryStoreContext)
  if (!store)
    throw new Error(
      'useGroceryStoreStore must be used within GroceryStoreProvider',
    )
  return store(selector)
}

/**
 * Provider that creates and initializes the grocery store
 */
export function GroceryStoreProvider({
  children,
  url,
}: {
  children: ReactNode
  url: string
}) {
  const storeRef = React.useRef<TGroceryStoreStore | null>(null)
  if (!storeRef.current) storeRef.current = createGroceryStoreStore(url)

  useEffect(() => {
    storeRef.current?.getState().fetchStores()
  }, [url])

  return (
    <GroceryStoreContext.Provider value={storeRef.current!}>
      {children}
    </GroceryStoreContext.Provider>
  )
}
