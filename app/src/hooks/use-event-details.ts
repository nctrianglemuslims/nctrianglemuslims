import { CalendarEvent } from '../stores/eventsStore'
import { useState } from 'react'

export function useEventDetails() {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [open, setOpen] = useState<boolean>(false)

  // Handle opening the event details
  const openEventDetails = (event: CalendarEvent): void => {
    setSelectedEvent(event)
    setOpen(true)
  }

  // Handle closing the event details
  const closeEventDetails = (): void => {
    setOpen(false)
  }

  return {
    selectedEvent,
    open,
    setOpen,
    openEventDetails,
    closeEventDetails,
  }
}
