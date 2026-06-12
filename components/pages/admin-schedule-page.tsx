"use client"

import { useState } from "react"
import { AdminShell } from "@/components/admin-shell"
import { movies, halls, getShowtimes, toFa, formatPrice } from "@/lib/cinema-data"
import { Plus, Clock, Film, Trash2, Calendar, Search } from "lucide-react"

const days = ["امروز", "فردا", "پس‌فردا", "چهارشنبه", "پنجشنبه", "جمعه"]

export function AdminSchedulePage() {
  const [activeDay, setActiveDay] = useState("امروز")
  const [query, setQuery] = useState("")
  const [showForm, setShowForm] = useState(false)

  const filtered = movies.filter((m) => m.title.includes(query) || m.englishTitle.toLowerCase().includes(query.toLowerCase()))

  return (
    <AdminShell title="گیشه و برنامه اکران" subtitle="مدیریت سانس‌ها و برنامه نمایش فیلم‌ها" role="مسئول گیشه">
      {/* toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {days.map((d) => (
            <button
              key={d}
              onClick={() => setActiveDay(d)}
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm transition ${
                activeDay === d
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <Calendar className="size-3.5" />
              {d}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          <Plus className="size-4" />
          افزودن سانس جدید
        </button>
      </div>

      {/* new showtime form */}
      {showForm && (
        <div className="mb-6 rounded-2xl border border-border bg-card p-5">
          <h3 className="mb-4 font-semibold text-foreground">ثبت سانس جدید</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="فیلم">
              <select className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary">
                {movies.map((m) => (
                  <option key={m.id}>{m.title}</option>
                ))}
              </select>
            </Field>
            <Field label="سالن">
              <select className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary">
                {halls.map((h) => (
                  <option key={h}>{h}</option>
                ))}
              </select>
            </Field>
            <Field label="ساعت شروع">
              <input
                type="text"
                placeholder="۱۸:۳۰"
                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              />
            </Field>
            <Field label="قیمت (تومان)">
              <input
                type="text"
                placeholder="۹۵۰۰۰۰"
                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              />
            </Field>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setShowForm(false)}
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              ثبت سانس
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-border px-5 py-2.5 text-sm text-muted-foreground transition hover:text-foreground"
            >
              انصراف
            </button>
          </div>
        </div>
      )}

      {/* search */}
      <div className="mb-5 flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5">
        <Search className="size-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجوی فیلم..."
          className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
      </div>

      {/* schedule grid */}
      <div className="flex flex-col gap-4">
        {filtered.map((m) => {
          const shows = getShowtimes(m.id)
          return (
            <div key={m.id} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-4 border-b border-border p-4">
                <img src={m.poster || "/placeholder.svg"} alt={m.title} className="h-20 w-14 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground">{m.title}</h3>
                  <p className="truncate text-sm text-muted-foreground">{m.englishTitle}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Film className="size-3" />
                      {m.genre}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {toFa(m.duration)} دقیقه
                    </span>
                    <span className="rounded-md bg-secondary px-2 py-0.5">{toFa(shows.length)} سانس</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 p-4">
                {shows.map((s) => (
                  <div
                    key={s.id}
                    className="group flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2"
                  >
                    <div className="flex flex-col">
                      <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                        <Clock className="size-3 text-primary" />
                        {s.time}
                      </span>
                      <span className="text-[11px] text-muted-foreground">{s.hall.split(" - ")[1] ?? s.hall}</span>
                    </div>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] ${
                        s.type === "VIP" ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {s.type}
                    </span>
                    <span className="text-xs text-foreground">{formatPrice(s.price)}</span>
                    <button
                      className="text-muted-foreground opacity-0 transition group-hover:opacity-100 hover:text-destructive"
                      aria-label="حذف سانس"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </AdminShell>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm text-muted-foreground">{label}</label>
      {children}
    </div>
  )
}
