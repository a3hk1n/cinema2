"use client"

import { useState } from "react"
import { AdminShell } from "@/components/admin-shell"
import { movies, halls, toFa, formatPrice, type Movie } from "@/lib/cinema-data"
import { Plus, Film, Clock, Calendar, Trash2, Pencil, Grid3x3 } from "lucide-react"

export function AdminMoviesPage() {
  const [list, setList] = useState<Movie[]>(movies)
  const [title, setTitle] = useState("")
  const [duration, setDuration] = useState("")
  const [poster, setPoster] = useState("")

  const addMovie = () => {
    if (!title) return
    setList((l) => [
      {
        id: "new-" + Date.now(),
        title,
        englishTitle: "New Film",
        poster: poster || "/posters/poster-1.png",
        duration: Number(duration) || 100,
        genre: "درام",
        ageRating: "+۱۲",
        imdb: 0,
        synopsis: "",
        director: "",
        cast: [],
        releaseDate: "—",
      },
      ...l,
    ])
    setTitle("")
    setDuration("")
    setPoster("")
  }

  return (
    <AdminShell title="مدیریت فیلم‌ها و سانس‌ها" subtitle="افزودن فیلم جدید و زمان‌بندی اکران" role="مدیر سینما">
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        {/* Add form */}
        <section className="h-fit rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
            <Plus className="size-4 text-primary" /> افزودن فیلم جدید
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">عنوان فیلم</label>
              <div className="relative">
                <Film className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثلاً: غروب در کویر" className="w-full rounded-xl border border-border bg-secondary/40 py-3 pr-10 pl-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">لینک پوستر</label>
              <input value={poster} onChange={(e) => setPoster(e.target.value)} dir="ltr" placeholder="/posters/poster.png" className="w-full rounded-xl border border-border bg-secondary/40 px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-muted-foreground">مدت زمان (دقیقه)</label>
              <div className="relative">
                <Clock className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input value={duration} onChange={(e) => setDuration(e.target.value)} inputMode="numeric" placeholder="۱۲۰" className="w-full rounded-xl border border-border bg-secondary/40 py-3 pr-10 pl-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
              </div>
            </div>
            <button onClick={addMovie} className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
              افزودن فیلم
            </button>
          </div>
        </section>

        <div className="flex flex-col gap-6">
          {/* Movies list */}
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-4 font-semibold text-foreground">فیلم‌های موجود ({toFa(list.length)})</h2>
            <div className="flex flex-col gap-3">
              {list.map((m) => (
                <div key={m.id} className="flex items-center gap-3 rounded-xl border border-border bg-secondary/30 p-3">
                  <img src={m.poster || "/placeholder.svg"} alt={m.title} className="h-16 w-12 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{m.title}</p>
                    <p className="text-xs text-muted-foreground">{m.genre} · {toFa(m.duration)} دقیقه</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex size-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition hover:text-foreground" aria-label="ویرایش"><Pencil className="size-4" /></button>
                    <button onClick={() => setList((l) => l.filter((x) => x.id !== m.id))} className="flex size-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20" aria-label="حذف"><Trash2 className="size-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Scheduling matrix */}
          <section className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
              <Grid3x3 className="size-4 text-primary" /> ماتریس زمان‌بندی سالن‌ها
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-right text-sm">
                <thead>
                  <tr className="text-muted-foreground">
                    <th className="p-2 font-medium">سالن</th>
                    {["۱۰:۳۰", "۱۴:۰۰", "۱۷:۳۰", "۲۱:۰۰"].map((t) => (
                      <th key={t} className="p-2 text-center font-medium" dir="ltr">{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {halls.map((h, hi) => (
                    <tr key={h} className="border-t border-border">
                      <td className="p-2 text-foreground">{h}</td>
                      {[0, 1, 2, 3].map((ti) => {
                        const movie = list[(hi + ti) % list.length]
                        const filled = (hi + ti) % 4 !== 3
                        return (
                          <td key={ti} className="p-2">
                            {filled ? (
                              <div className="rounded-lg bg-primary/15 px-2 py-2 text-center">
                                <p className="truncate text-xs text-primary">{movie.title}</p>
                                <p className="text-[10px] text-muted-foreground">{formatPrice(hi === 3 ? 1650000 : 900000).replace(" تومان", "")}</p>
                              </div>
                            ) : (
                              <button className="flex w-full items-center justify-center rounded-lg border border-dashed border-border py-3 text-muted-foreground transition hover:border-primary hover:text-primary">
                                <Plus className="size-4" />
                              </button>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </AdminShell>
  )
}
