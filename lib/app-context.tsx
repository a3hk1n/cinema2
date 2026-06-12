"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { Page, Movie, Showtime } from "@/lib/cinema-data"
import { movies } from "@/lib/cinema-data"

type Booking = {
  movie: Movie | null
  showtime: Showtime | null
  seats: string[]
  coupon: string
  trackingId: string
}

type AppState = {
  page: Page
  setPage: (p: Page) => void
  loggedIn: boolean
  setLoggedIn: (v: boolean) => void
  city: string
  setCity: (c: string) => void
  booking: Booking
  selectMovie: (m: Movie) => void
  selectShowtime: (s: Showtime) => void
  setSeats: (s: string[]) => void
  setCoupon: (c: string) => void
  confirmBooking: () => void
  resetBooking: () => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>("login")
  const [loggedIn, setLoggedIn] = useState(false)
  const [city, setCity] = useState("زاهدان")
  const [booking, setBooking] = useState<Booking>({
    movie: movies[0],
    showtime: null,
    seats: [],
    coupon: "",
    trackingId: "",
  })

  const selectMovie = (m: Movie) =>
    setBooking((b) => ({ ...b, movie: m, showtime: null, seats: [] }))
  const selectShowtime = (s: Showtime) =>
    setBooking((b) => ({ ...b, showtime: s, seats: [] }))
  const setSeats = (s: string[]) => setBooking((b) => ({ ...b, seats: s }))
  const setCoupon = (c: string) => setBooking((b) => ({ ...b, coupon: c }))
  const confirmBooking = () =>
    setBooking((b) => ({
      ...b,
      trackingId: "TRK-" + Math.floor(100000 + Math.random() * 899999),
    }))
  const resetBooking = () =>
    setBooking({ movie: movies[0], showtime: null, seats: [], coupon: "", trackingId: "" })

  return (
    <AppContext.Provider
      value={{
        page,
        setPage,
        loggedIn,
        setLoggedIn,
        city,
        setCity,
        booking,
        selectMovie,
        selectShowtime,
        setSeats,
        setCoupon,
        confirmBooking,
        resetBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
