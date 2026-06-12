"use client"

import { useState, useEffect, useMemo } from "react"
import { useApp } from "@/lib/app-context"
import { Topbar } from "@/components/topbar"
import { getSoldSeats, seatRows, seatCols, toFa, formatPrice } from "@/lib/cinema-data"
import { ArrowRight, Clock, Armchair, Trash2 } from "lucide-react"

const rowLabels = ["A", "B", "C", "D", "E", "F", "G", "H"]

export function SeatMapPage() {
  const { booking, setSeats, setPage } = useApp()
  const { showtime, movie } = booking
  const sold = useMemo(() => getSoldSeats(showtime?.id ?? "x"), [showtime?.id])
  const [selected, setSelected] = useState<string[]>(booking.seats)
  const [secondsLeft, setSecondsLeft] = useState(600)

  useEffect(() => {
    const t = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [])

  const price = showtime?.price ?? 0
  const total = selected.length * price

  const toggle = (key: string) => {
    if (sold.has(key)) return
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
  }

  const seatLabel = (r: number, c: number) => `${rowLabels[r]}${toFa(c + 1)}`

  const parseKey = (k: string) => {
    const [r, c] = k.split("-").map(Number)
    return { r, c }
  }

  const proceed = () => {
    setSeats(selected.map((k) => {
      const { r, c } = parseKey(k)
      return seatLabel(r, c)
    }))
    setPage("checkout")
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0")
  const ss = String(secondsLeft % 60).padStart(2, "0")

  return (
    <div className="min-h-screen">
      <Topbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <button
          onClick={() => setPage("movie")}
          className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowRight className="size-4" /> بازگشت به جزئیات فیلم
        </button>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Seat grid */}
          <section className="rounded-2xl border border-border bg-card p-5 sm:p-8">
            {/* Screen */}
            <div className="mx-auto mb-10 max-w-2xl">
              <div className="h-2 rounded-full bg-gradient-to-b from-primary to-transparent shadow-[0_0_40px_8px] shadow-primary/40" />
              <p className="mt-2 text-center text-xs tracking-widest text-muted-foreground">پرده نمایش</p>
            </div>

            <div className="flex flex-col items-center gap-2.5 overflow-x-auto pb-2">
              {Array.from({ length: seatRows }).map((_, r) => (
                <div key={r} className="flex items-center gap-2.5">
                  <span className="w-5 shrink-0 text-center text-xs text-muted-foreground">{rowLabels[r]}</span>
                  <div className="flex gap-2">
                    {Array.from({ length: seatCols }).map((_, c) => {
                      const key = `${r}-${c}`
                      const isSold = sold.has(key)
                      const isSel = selected.includes(key)
                      return (
                        <button
                          key={c}
                          onClick={() => toggle(key)}
                          disabled={isSold}
                          aria-label={`صندلی ${seatLabel(r, c)}`}
                          className={`flex size-7 items-center justify-center rounded-md text-[9px] font-medium transition sm:size-8 ${
                            isSold
                              ? "cursor-not-allowed bg-muted text-muted-foreground/40"
                              : isSel
                                ? "bg-primary text-primary-foreground shadow-md shadow-primary/40"
                                : "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/40"
                          }`}
                        >
                          {toFa(c + 1)}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-8 flex flex-wrap justify-center gap-5 border-t border-border pt-5 text-xs text-muted-foreground">
              <Legend className="bg-emerald-500/30" label="قابل رزرو" />
              <Legend className="bg-primary" label="انتخاب شما" />
              <Legend className="bg-muted" label="فروخته شده" />
            </div>
          </section>

          {/* Sidebar */}
          <aside className="flex h-fit flex-col gap-4 lg:sticky lg:top-24">
            <div className="flex items-center justify-between rounded-2xl border border-primary/40 bg-primary/10 p-4">
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Clock className="size-4 text-primary" />
                مهلت رزرو
              </div>
              <span className="font-mono text-lg font-bold text-primary" dir="ltr">
                {toFa(mm)}:{toFa(ss)}
              </span>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="mb-1 font-bold text-foreground">{movie?.title}</h3>
              <p className="mb-4 text-xs text-muted-foreground">
                {showtime?.hall} · {showtime?.time}
              </p>

              <div className="mb-4 flex items-center gap-2 text-sm text-foreground">
                <Armchair className="size-4 text-primary" />
                صندلی‌های انتخابی
              </div>

              {selected.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border py-6 text-center text-xs text-muted-foreground">
                  هنوز صندلی‌ای انتخاب نکرده‌اید
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {selected.map((k) => {
                    const { r, c } = parseKey(k)
                    return (
                      <span
                        key={k}
                        className="flex items-center gap-1 rounded-lg bg-primary/15 px-2.5 py-1 text-sm text-primary"
                      >
                        {seatLabel(r, c)}
                        <button onClick={() => toggle(k)} aria-label="حذف صندلی">
                          <Trash2 className="size-3" />
                        </button>
                      </span>
                    )
                  })}
                </div>
              )}

              <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                <Row label="تعداد صندلی" value={toFa(selected.length)} />
                <Row label="قیمت هر بلیت" value={formatPrice(price)} />
                <div className="flex items-center justify-between pt-2 text-base font-bold">
                  <span className="text-foreground">مبلغ قابل پرداخت</span>
                  <span className="text-primary">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                disabled={selected.length === 0}
                onClick={proceed}
                className="mt-5 w-full rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground"
              >
                ادامه و پرداخت
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`size-4 rounded ${className}`} />
      {label}
    </span>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-muted-foreground">
      <span>{label}</span>
      <span className="text-foreground">{value}</span>
    </div>
  )
}
