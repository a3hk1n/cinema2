"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Topbar } from "@/components/topbar"
import { toFa, formatPrice } from "@/lib/cinema-data"
import { ArrowRight, Ticket, Tag, CheckCircle2, CreditCard, ShieldCheck } from "lucide-react"

export function CheckoutPage() {
  const { booking, setCoupon, confirmBooking, setPage } = useApp()
  const { movie, showtime, seats } = booking
  const [code, setCode] = useState(booking.coupon)
  const [applied, setApplied] = useState(false)

  const base = (showtime?.price ?? 0) * Math.max(seats.length, 1)
  const discount = applied ? Math.round(base * 0.15) : 0
  const tax = Math.round((base - discount) * 0.09)
  const total = base - discount + tax

  const pay = () => {
    confirmBooking()
    setPage("confirmation")
  }

  return (
    <div className="min-h-screen">
      <Topbar />
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <button
          onClick={() => setPage("seats")}
          className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowRight className="size-4" /> بازگشت به انتخاب صندلی
        </button>

        <h1 className="mb-6 text-2xl font-bold text-foreground">تکمیل خرید و پرداخت</h1>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Left: payment */}
          <section className="flex flex-col gap-5">
            {/* Coupon */}
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="mb-3 flex items-center gap-2 font-semibold text-foreground">
                <Tag className="size-4 text-primary" /> کد تخفیف
              </h3>
              <div className="flex gap-2">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="کد تخفیف را وارد کنید"
                  className="flex-1 rounded-xl border border-border bg-secondary/40 px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
                <button
                  onClick={() => {
                    setCoupon(code)
                    setApplied(code.trim().length > 0)
                  }}
                  className="rounded-xl bg-secondary px-5 text-sm font-medium text-foreground transition hover:bg-secondary/70"
                >
                  اعمال
                </button>
              </div>
              {applied && (
                <p className="mt-2 flex items-center gap-1 text-xs text-emerald-400">
                  <CheckCircle2 className="size-3.5" /> کد تخفیف ۱۵٪ با موفقیت اعمال شد
                </p>
              )}
            </div>

            {/* Bank gateway */}
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
                <CreditCard className="size-4 text-primary" /> درگاه پرداخت بانکی
              </h3>
              <div className="mb-4 flex gap-3">
                {["بانک ملت", "بانک سامان", "زرین‌پال"].map((g, i) => (
                  <label
                    key={g}
                    className="flex flex-1 cursor-pointer items-center gap-2 rounded-xl border border-border bg-secondary/40 px-3 py-3 text-sm text-foreground has-[:checked]:border-primary has-[:checked]:bg-primary/10"
                  >
                    <input type="radio" name="gateway" defaultChecked={i === 0} className="accent-primary" />
                    {g}
                  </label>
                ))}
              </div>
              <div className="space-y-3">
                <div>
                  <label className="mb-1.5 block text-xs text-muted-foreground">شماره کارت</label>
                  <input
                    dir="ltr"
                    placeholder="6037 - 9911 - 2345 - 6789"
                    className="w-full rounded-xl border border-border bg-secondary/40 px-3 py-3 text-center font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs text-muted-foreground">تاریخ انقضا</label>
                    <input dir="ltr" placeholder="06/08" className="w-full rounded-xl border border-border bg-secondary/40 px-3 py-3 text-center font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs text-muted-foreground">CVV2</label>
                    <input dir="ltr" placeholder="•••" className="w-full rounded-xl border border-border bg-secondary/40 px-3 py-3 text-center font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs text-muted-foreground">رمز پویا</label>
                    <input dir="ltr" placeholder="••••" className="w-full rounded-xl border border-border bg-secondary/40 px-3 py-3 text-center font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none" />
                  </div>
                </div>
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-emerald-400" />
                پرداخت شما از طریق درگاه امن بانکی انجام می‌شود
              </p>
            </div>
          </section>

          {/* Right: order summary */}
          <aside className="h-fit lg:sticky lg:top-24">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
                <Ticket className="size-4 text-primary" /> خلاصه سفارش
              </h3>

              <div className="mb-4 flex gap-3 border-b border-border pb-4">
                <img src={movie?.poster || "/placeholder.svg"} alt={movie?.title} className="h-24 w-16 rounded-lg object-cover" />
                <div className="text-sm">
                  <p className="font-semibold text-foreground">{movie?.title}</p>
                  <p className="text-muted-foreground">{showtime?.hall}</p>
                  <p className="text-muted-foreground">سانس {showtime?.time}</p>
                  <p className="mt-1 text-primary">صندلی: {seats.join("، ") || "—"}</p>
                </div>
              </div>

              <div className="space-y-2.5 text-sm">
                <Row label={`قیمت پایه (${toFa(seats.length || 1)} بلیت)`} value={formatPrice(base)} />
                {discount > 0 && <Row label="تخفیف" value={"- " + formatPrice(discount)} accent />}
                <Row label="مالیات بر ارزش افزوده (۹٪)" value={formatPrice(tax)} />
                <div className="flex items-center justify-between border-t border-border pt-3 text-base font-bold">
                  <span className="text-foreground">مبلغ نهایی</span>
                  <span className="text-primary">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                onClick={pay}
                className="mt-5 w-full rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
              >
                تأیید و پرداخت
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={accent ? "text-emerald-400" : "text-foreground"}>{value}</span>
    </div>
  )
}
