"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Topbar } from "@/components/topbar"
import { getShowtimes, halls, toFa, formatPrice, type Showtime } from "@/lib/cinema-data"
import { Star, Clock, Calendar, ArrowRight, Armchair, Users } from "lucide-react"

export function MovieDetailsPage() {
  const { booking, selectShowtime, setPage } = useApp()
  const movie = booking.movie
  const [selected, setSelected] = useState<string | null>(null)

  if (!movie) return null
  const showtimes = getShowtimes(movie.id)
  const byHall = halls
    .map((h) => ({ hall: h, slots: showtimes.filter((s) => s.hall === h) }))
    .filter((g) => g.slots.length > 0)

  const proceed = (s: Showtime) => {
    selectShowtime(s)
    setPage("seats")
  }

  return (
    <div className="min-h-screen">
      <Topbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <button
          onClick={() => setPage("home")}
          className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowRight className="size-4" /> بازگشت به فهرست فیلم‌ها
        </button>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Right: poster & info */}
          <section className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-2xl border border-border">
              <div className="relative aspect-video sm:aspect-[16/10]">
                <img src={movie.poster || "/placeholder.svg"} alt={movie.title} className="size-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>
              <div className="flex flex-col gap-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">{movie.title}</h1>
                    <p className="text-sm text-muted-foreground">{movie.englishTitle}</p>
                  </div>
                  <span className="flex items-center gap-1 rounded-xl bg-amber-400/15 px-3 py-1.5 text-amber-400">
                    <Star className="size-4 fill-amber-400" />
                    <span className="font-semibold">{toFa(movie.imdb)}</span>
                    <span className="text-xs text-amber-400/70">IMDB</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 text-sm">
                  <Chip icon={<Clock className="size-3.5" />}>{toFa(movie.duration)} دقیقه</Chip>
                  <Chip>{movie.genre}</Chip>
                  <Chip>رده سنی {movie.ageRating}</Chip>
                  <Chip icon={<Calendar className="size-3.5" />}>{movie.releaseDate}</Chip>
                </div>

                <div>
                  <h3 className="mb-1.5 font-semibold text-foreground">خلاصه داستان</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{movie.synopsis}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-border pt-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">کارگردان</p>
                    <p className="text-foreground">{movie.director}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">بازیگران</p>
                    <p className="text-foreground">{movie.cast.join("، ")}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Left: showtimes */}
          <section className="flex flex-col gap-4">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="mb-1 text-lg font-bold text-foreground">سانس‌های اکران</h2>
              <p className="mb-4 text-sm text-muted-foreground">سالن و ساعت مورد نظر خود را انتخاب کنید</p>

              <div className="flex flex-col gap-4">
                {byHall.map((group) => (
                  <div key={group.hall} className="rounded-xl border border-border bg-secondary/30 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="flex items-center gap-2 font-semibold text-foreground">
                        <Armchair className="size-4 text-primary" />
                        {group.hall}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {group.slots[0].type === "VIP" ? "ویژه" : "معمولی"}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.slots.map((s) => (
                        <button
                          key={s.id}
                          onClick={() => setSelected(s.id)}
                          className={`flex min-w-24 flex-col items-center rounded-xl border px-3 py-2 transition ${
                            selected === s.id
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-card text-foreground hover:border-primary/60"
                          }`}
                        >
                          <span className="font-mono text-base font-semibold" dir="ltr">{s.time}</span>
                          <span className={`text-[11px] ${selected === s.id ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                            {formatPrice(s.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              disabled={!selected}
              onClick={() => {
                const s = showtimes.find((x) => x.id === selected)
                if (s) proceed(s)
              }}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary py-4 text-sm font-semibold text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground"
            >
              <Users className="size-4" />
              {selected ? "انتخاب صندلی" : "ابتدا یک سانس انتخاب کنید"}
            </button>
          </section>
        </div>
      </main>
    </div>
  )
}

function Chip({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1 rounded-lg border border-border bg-secondary/50 px-2.5 py-1 text-muted-foreground">
      {icon}
      {children}
    </span>
  )
}
