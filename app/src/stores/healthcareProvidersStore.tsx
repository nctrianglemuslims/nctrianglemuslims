import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react'
import { create, StoreApi, UseBoundStore } from 'zustand'
import Papa from 'papaparse'

/**
 * Raw CSV row as parsed by Papa (all fields optional)
 */
interface RawHealthcareProviderData {
  title?: unknown
  address?: unknown
  coordinates?: unknown
  specialty?: unknown
  city?: unknown
  phoneNumber?: unknown
  link?: unknown
  [key: string]: unknown
}

/**
 * Fully typed healthcare provider with parsed values and fallbacks
 */
export type HealthcareProvider = {
  title: string
  address: string
  coordinates: [number, number]
  specialty: string
  city: string
  phoneNumber: string
  link?: string
}

/**
 * Store state shape including helper selectors
 */
interface HealthcareProviderState {
  providers: HealthcareProvider[]
  loading: boolean
  error: string | null
  fetchProviders: () => Promise<void>
  getProvidersByCity: (city: string) => HealthcareProvider[]
  getProvidersBySpecialty: (specialty: string) => HealthcareProvider[]
  getUniqueSpecialties: () => string[]
}

/**
 * Creates a new Zustand store to fetch, hold, and query healthcare provider data
 */
export function createHealthcareProviderStore(
  url: string,
): UseBoundStore<StoreApi<HealthcareProviderState>> {
  return create<HealthcareProviderState>((set, get) => ({
    providers: [],
    loading: false,
    error: null,

    fetchProviders: async () => {
      set({ loading: true, error: null })
      try {
        const resp = await fetch(url)
        if (!resp.ok)
          throw new Error(`Network response was not ok: ${resp.statusText}`)

        const csvText = await resp.text()
        const parsed = Papa.parse<RawHealthcareProviderData>(csvText, {
          header: true,
          skipEmptyLines: true,
        })

        if (parsed.errors.length) {
          console.error('CSV parsing errors:', parsed.errors)
          set({
            error: 'Error parsing healthcare provider data',
            loading: false,
          })
          return
        }

        const mappedProviders: HealthcareProvider[] = (parsed.data ?? []).map(
          (raw) => {
            const toStr = (v: unknown): string =>
              typeof v === 'string' && v.trim() ? v : ''

            // Extract raw strings
            const title = toStr(raw.title)
            const address = toStr(raw.address)
            const specialty = toStr(raw.specialty)
            const city = toStr(raw.city)
            const phoneNumber = toStr(raw.phoneNumber)
            const link = toStr(raw.link)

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
                    coordinates = [
                      parseFloat(matches[0]),
                      parseFloat(matches[1]),
                    ]
                  }
                }
              }
            } catch (err) {
              console.error(
                `Failed to parse coordinates for provider "${title}":`,
                err,
              )
            }

            return {
              title,
              address,
              coordinates,
              specialty,
              city,
              phoneNumber,
              link: link || undefined,
            }
          },
        )

        set({ providers: mappedProviders, loading: false })
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err)
        set({ error: msg, loading: false })
      }
    },

    getProvidersByCity: (city: string) => {
      return get().providers.filter(
        (provider) => provider.city.toLowerCase() === city.toLowerCase(),
      )
    },

    getProvidersBySpecialty: (specialty: string) => {
      const specialtyPattern = specialty.toLowerCase()
      return get().providers.filter((provider) =>
        provider.specialty.toLowerCase().includes(specialtyPattern),
      )
    },

    getUniqueSpecialties: () => {
      const specialties = new Set<string>()

      get().providers.forEach((provider) => {
        // Split by comma and add each specialty
        provider.specialty.split(',').forEach((spec) => {
          const trimmed = spec.trim()
          if (trimmed) specialties.add(trimmed)
        })
      })

      return Array.from(specialties).sort()
    },
  }))
}

type THealthcareProviderStore = ReturnType<typeof createHealthcareProviderStore>
export const HealthcareProviderContext =
  createContext<THealthcareProviderStore | null>(null)

/**
 * Hook to consume healthcare provider store slices
 */
export function useHealthcareProviderStore<T>(
  selector: (state: HealthcareProviderState) => T,
): T {
  const store = useContext(HealthcareProviderContext)
  if (!store)
    throw new Error(
      'useHealthcareProviderStore must be used within HealthcareProviderProvider',
    )
  return store(selector)
}

/**
 * Provider that creates and initializes the healthcare provider store
 */
export function HealthcareProviderProvider({
  children,
  url,
}: {
  children: ReactNode
  url: string
}) {
  // Use useState with lazy initialization instead of useRef
  const [store] = useState(() => createHealthcareProviderStore(url))

  useEffect(() => {
    store.getState().fetchProviders()
  }, [store, url])

  return (
    <HealthcareProviderContext.Provider value={store}>
      {children}
    </HealthcareProviderContext.Provider>
  )
}