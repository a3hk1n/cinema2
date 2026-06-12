"use client"

import { useApp } from "@/lib/app-context"
import { cities, formatPrice } from "@/lib/cinema-data"
import { Search, MapPin, Wallet, ChevronDown, Film } from "lucide-react"
import { useState } from "react"

export function Topbar() {
  const { city, setCity, setPage } = useApp()
  const [cityOpen, setCityOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <button
          onClick={() => setPage("home")}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Film className="size-5" />
          </span>
          <span className="hidden text-lg font-bold text-foreground sm:block">
            سینما<span className="text-primary"> ایران</span>
          </span>
        </button>

        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="جستجوی فیلم، سینما یا بازیگر..."
            className="w-full rounded-xl border border-border bg-secondary/60 py-2.5 pr-10 pl-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* City selector */}
          <div className="relative">
            <button
              onClick={() => setCityOpen((o) => !o)}
              className="flex items-center gap-1.5 rounded-xl border border-border bg-secondary/60 px-3 py-2.5 text-sm text-foreground transition hover:border-primary"
            >
              <MapPin className="size-4 text-primary" />
              <span className="hidden sm:inline">{city}</span>
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
            {cityOpen && (
              <div className="absolute left-0 top-full z-40 mt-2 w-36 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
                {cities.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setCity(c)
                      setCityOpen(false)
                    }}
                    className={`block w-full px-4 py-2.5 text-right text-sm transition hover:bg-secondary ${
                      c === city ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Wallet */}
          <div className="hidden items-center gap-1.5 rounded-xl border border-border bg-secondary/60 px-3 py-2.5 text-sm md:flex">
            <Wallet className="size-4 text-primary" />
            <span className="text-foreground">{formatPrice(2450000)}</span>
          </div>

          {/* Profile */}
          <button
            onClick={() => setPage("profile")}
            className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-sm font-semibold text-primary transition hover:bg-primary/25"
            aria-label="پروفایل کاربری"
          >
            ا.ک
          </button>
        </div>
      </div>
    </header>
  )
}
