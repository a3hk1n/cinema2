"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Topbar } from "@/components/topbar"
import { movies, genres, toFa, type Movie } from "@/lib/cinema-data"
import { Star, Clock, ChevronRight, ChevronLeft, Play, Calendar } from "lucide-react"

export function HomePage() {
  const { selectMovie, setPage } = useApp()
  const [genre, setGenre] = useState("همه")
  const [hero, setHero] = useState(0)

  const featured = movies.slice(0, 4)
  const filtered = genre === "همه" ? movies : movies.filter((m) => m.genre === genre)

  const openMovie = (m: Movie) => {
    selectMovie(m)
    setPage("movie")
  }

  return (
    <div className="min-h-screen">
      <Topbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Hero carousel */}
        <section className="relative mb-8 overflow-hidden rounded-2xl border border-border">
          <div className="relative h-72 sm:h-96">
            {featured.map((m, i) => (
              <div
                key={m.id}
                className={`absolute inset-0 transition-opacity duration-700 ${i === hero ? "opacity-100" : "opacity-0"}`}
              >
                <img src={m.poster || "/placeholder.svg"} alt={m.title} className="size-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-l from-background/95 via-background/60 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end gap-3 p-6 sm:max-w-lg sm:p-10">
                  <span className="w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    اکران ویژه
                  </span>
                  <h2 className="text-2xl font-bold text-foreground sm:text-4xl">{m.title}</h2>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1 text-amber-400">
                      <Star className="size-4 fill-amber-400" /> {toFa(m.imdb)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-4" /> {toFa(m.duration)} دقیقه
                    </span>
                    <span className="rounded-md bg-secondary px-2 py-0.5">{m.genre}</span>
                  </div>
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{m.synopsis}</p>
                  <button
                    onClick={() => openMovie(m)}
                    className="mt-1 flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
                  >
                    <Play className="size-4 fill-primary-foreground" />
                    خرید بلیت
                  </button>
                </div>
              </div>
            ))}

            <button
              onClick={() => setHero((h) => (h + 1) % featured.length)}
              className="absolute right-4 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-background/70 text-foreground backdrop-blur transition hover:bg-primary hover:text-primary-foreground"
              aria-label="بعدی"
            >
              <ChevronRight className="size-5" />
            </button>
            <button
              onClick={() => setHero((h) => (h - 1 + featured.length) % featured.length)}
              className="absolute left-4 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-background/70 text-foreground backdrop-blur transition hover:bg-primary hover:text-primary-foreground"
              aria-label="قبلی"
            >
              <ChevronLeft className="size-5" />
            </button>

            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {featured.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setHero(i)}
                  className={`h-1.5 rounded-full transition-all ${i === hero ? "w-6 bg-primary" : "w-1.5 bg-foreground/40"}`}
                  aria-label={`اسلاید ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-foreground">در حال اکران</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <button className="flex items-center gap-1.5 rounded-lg border border-border bg-secondary/60 px-3 py-2 transition hover:border-primary">
                <Calendar className="size-4 text-primary" /> امروز
              </button>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                  genre === g
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </section>

        {/* Grid */}
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((m) => (
            <MovieCard key={m.id} movie={m} onClick={() => openMovie(m)} />
          ))}
        </section>
      </main>
    </div>
  )
}

function MovieCard({ movie, onClick }: { movie: Movie; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-right transition hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movie.poster || "/placeholder.svg"}
          alt={movie.title}
          className="size-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent opacity-0 transition group-hover:opacity-100" />
        <span className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-background/80 px-2 py-1 text-xs font-medium text-amber-400 backdrop-blur">
          <Star className="size-3 fill-amber-400" /> {toFa(movie.imdb)}
        </span>
        <span className="absolute left-2 top-2 rounded-lg bg-primary/90 px-2 py-1 text-[11px] font-medium text-primary-foreground">
          {movie.ageRating}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h4 className="truncate font-semibold text-foreground">{movie.title}</h4>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{movie.genre}</span>
          <span className="flex items-center gap-1">
            <Clock className="size-3" /> {toFa(movie.duration)}′
          </span>
        </div>
      </div>
    </button>
  )
}
