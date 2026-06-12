"use client"

import { useEffect, useState } from "react"
import { useApp } from "@/lib/app-context"
import { toFa, formatPrice } from "@/lib/cinema-data"
import { CheckCircle2, Download, Printer, Share2, Home, Ticket } from "lucide-react"

// deterministic pseudo-random QR matrix
function buildMatrix(seed: string, size = 21) {
  let s = 0
  for (let i = 0; i < seed.length; i++) s += seed.charCodeAt(i) * (i + 1)
  const cells: boolean[] = []
  for (let i = 0; i < size * size; i++) {
    s = (s * 9301 + 49297) % 233280
    cells.push(s / 233280 > 0.5)
  }
  return cells
}

export function ConfirmationPage() {
  const { booking, setPage, resetBooking } = useApp()
  const { movie, showtime, seats, trackingId } = booking
  const [show, setShow] = useState(false)
  const matrix = buildMatrix(trackingId || "CINEMA")
  const size = 21

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />

      <div className={`relative w-full max-w-md transition-all duration-700 ${show ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
        {/* success */}
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <span className="relative flex size-20 items-center justify-center rounded-full bg-emerald-500/15">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/20" />
            <CheckCircle2 className="size-11 text-emerald-400" />
          </span>
          <h1 className="text-2xl font-bold text-foreground">پرداخت موفق بود!</h1>
          <p className="text-sm text-muted-foreground">بلیت شما با موفقیت صادر شد. سینمای خوبی داشته باشید.</p>
        </div>

        {/* Ticket card */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-primary px-5 py-3 text-primary-foreground">
            <span className="flex items-center gap-2 font-semibold">
              <Ticket className="size-4" /> بلیت الکترونیکی
            </span>
            <span className="text-xs">سینما ایران</span>
          </div>

          <div className="flex flex-col items-center gap-4 p-6">
            {/* QR */}
            <div className="rounded-xl bg-white p-3">
              <div
                className="grid"
                style={{ gridTemplateColumns: `repeat(${size}, 1fr)`, width: 168, height: 168 }}
              >
                {matrix.map((on, i) => (
                  <div key={i} style={{ background: on ? "#0B0B0C" : "#fff" }} />
                ))}
              </div>
            </div>

            <div className="text-center">
              <p className="text-xs text-muted-foreground">کد رهگیری</p>
              <p className="font-mono text-lg font-bold tracking-wider text-foreground" dir="ltr">
                {trackingId || "TRK-000000"}
              </p>
            </div>

            {/* barcode */}
            <div className="flex h-10 w-full items-end justify-center gap-px overflow-hidden">
              {Array.from({ length: 60 }).map((_, i) => (
                <span
                  key={i}
                  className="bg-foreground"
                  style={{ width: 2, height: `${30 + ((i * 37) % 70)}%` }}
                />
              ))}
            </div>

            <div className="w-full space-y-2 border-t border-dashed border-border pt-4 text-sm">
              <Row label="فیلم" value={movie?.title ?? ""} />
              <Row label="سالن" value={showtime?.hall ?? ""} />
              <Row label="سانس" value={showtime?.time ?? ""} />
              <Row label="صندلی" value={seats.join("، ") || "—"} />
              <Row label="مبلغ پرداختی" value={formatPrice((showtime?.price ?? 0) * Math.max(seats.length, 1))} />
            </div>
          </div>
        </div>

        {/* actions */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          <Action icon={<Printer className="size-4" />} label="چاپ" />
          <Action icon={<Download className="size-4" />} label="دانلود" />
          <Action icon={<Share2 className="size-4" />} label="اشتراک" />
        </div>

        <button
          onClick={() => {
            resetBooking()
            setPage("home")
          }}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
        >
          <Home className="size-4" /> بازگشت به صفحه اصلی
        </button>
      </div>
    </main>
  )
}

function Action({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-card py-3 text-xs text-foreground transition hover:border-primary hover:text-primary">
      {icon}
      {label}
    </button>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  )
}
