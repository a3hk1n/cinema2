"use client"

import { useState } from "react"
import { AdminShell } from "@/components/admin-shell"
import { topMovies, revenueByDay, toFa, formatPrice } from "@/lib/cinema-data"
import { TrendingUp, DollarSign, Ticket, Users, ArrowUpRight, ArrowDownRight } from "lucide-react"

export function AdminAnalyticsPage() {
  const [range, setRange] = useState("هفتگی")
  const maxRev = Math.max(...revenueByDay.map((d) => d.revenue))
  const maxTickets = topMovies[0].tickets

  return (
    <AdminShell title="داشبورد تحلیلی اجرایی" subtitle="گزارش درآمد و عملکرد فروش" role="مدیر اجرایی">
      {/* range filter */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-xl border border-border bg-card p-1">
          {["روزانه", "هفتگی", "ماهانه"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                range === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <span className="text-sm text-muted-foreground">بازه: ۱ تا ۷ آبان ۱۴۰۳</span>
      </div>

      {/* metrics */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Metric icon={<DollarSign className="size-5" />} label="درآمد کل" value="۳.۵ میلیارد" unit="تومان" trend="+۱۲٪" up />
        <Metric icon={<Ticket className="size-5" />} label="بلیت فروخته‌شده" value={toFa(42180)} unit="عدد" trend="+۸٪" up />
        <Metric icon={<Users className="size-5" />} label="بازدیدکننده" value={toFa(38940)} unit="نفر" trend="+۱۵٪" up />
        <Metric icon={<TrendingUp className="size-5" />} label="میانگین اشغال سالن" value="۷۸٪" unit="" trend="-۳٪" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        {/* Revenue chart */}
        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-1 font-semibold text-foreground">روند درآمد روزانه</h2>
          <p className="mb-6 text-sm text-muted-foreground">میلیون تومان</p>
          <div className="flex h-64 items-end justify-between gap-2 sm:gap-4">
            {revenueByDay.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs text-muted-foreground">{toFa(d.revenue)}</span>
                <div className="flex w-full items-end justify-center" style={{ height: 180 }}>
                  <div
                    className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-primary to-primary/50 transition-all"
                    style={{ height: `${(d.revenue / maxRev) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Top movies */}
        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-4 font-semibold text-foreground">پرفروش‌ترین فیلم‌ها</h2>
          <div className="flex flex-col gap-4">
            {topMovies.map((m, i) => (
              <div key={m.title}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-foreground">
                    <span className="flex size-5 items-center justify-center rounded-md bg-primary/15 text-xs text-primary">{toFa(i + 1)}</span>
                    {m.title}
                  </span>
                  <span className="text-xs text-muted-foreground">{toFa(m.tickets)} بلیت</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(m.tickets / maxTickets) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Top grossing table */}
      <section className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="border-b border-border p-5">
          <h2 className="font-semibold text-foreground">جدول درآمد فیلم‌ها</h2>
        </div>
        <table className="w-full text-right text-sm">
          <thead className="bg-secondary/40 text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">رتبه</th>
              <th className="px-5 py-3 font-medium">فیلم</th>
              <th className="px-5 py-3 font-medium">تعداد بلیت</th>
              <th className="px-5 py-3 font-medium">درآمد کل</th>
            </tr>
          </thead>
          <tbody>
            {topMovies.map((m, i) => (
              <tr key={m.title} className="border-b border-border last:border-0">
                <td className="px-5 py-3 text-muted-foreground">{toFa(i + 1)}</td>
                <td className="px-5 py-3 font-medium text-foreground">{m.title}</td>
                <td className="px-5 py-3 text-foreground">{toFa(m.tickets)}</td>
                <td className="px-5 py-3 text-primary">{formatPrice(m.revenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </AdminShell>
  )
}

function Metric({
  icon,
  label,
  value,
  unit,
  trend,
  up,
}: {
  icon: React.ReactNode
  label: string
  value: string
  unit: string
  trend: string
  up?: boolean
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">{icon}</span>
        <span className={`flex items-center gap-0.5 text-xs ${up ? "text-emerald-400" : "text-destructive"}`}>
          {up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
          {trend}
        </span>
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label} {unit && `(${unit})`}</p>
    </div>
  )
}
