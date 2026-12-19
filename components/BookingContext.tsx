'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

type BookingContextType = {
  // Pass a service name (one of the booking form's options) to open the form with it already picked.
  // Click handlers pass an event here, so anything that isn't a string is ignored.
  openBooking: (service?: unknown) => void
  closeBooking: () => void
  isOpen: boolean
  presetService: string
}

const BookingContext = createContext<BookingContextType>({
  openBooking: () => {},
  closeBooking: () => {},
  isOpen: false,
  presetService: '',
})

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [presetService, setPresetService] = useState('')
  return (
    <BookingContext.Provider value={{
      openBooking: (service?: unknown) => {
        setPresetService(typeof service === 'string' ? service : '')
        setIsOpen(true)
      },
      closeBooking: () => setIsOpen(false),
      isOpen,
      presetService,
    }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  return useContext(BookingContext)
}
