"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Topbar } from "@/components/topbar"
import { ticketHistory, toFa, formatPrice } from "@/lib/cinema-data"
import { Ticket, History, UserCog, XCircle, Clock, MapPin, Armchair, CheckCircle2, Ban } from "lucide-react"

type Tab = "active" | "history" | "edit"

export function ProfilePage() {
  const { setPage } = useApp()
  const [tab, setTab] = useState<Tab>("active")
  const [cancelled, setCancelled] = useState<string[]>([])

  const active = ticketHistory.filter((t) => t.status === "active" && !cancelled.includes(t.id))
  const tabs: { id: Tab; label: string; icon: typeof Ticket }[] = [
    { id: "active", label: "بلیت‌های فعال", icon: Ticket },
    { id: "history", label: "تاریخچه خرید", icon: History },
    { id: "edit", label: "ویرایش پروفایل", icon: UserCog },
  ]

  return (
    <div className="min-h-screen">
      <Topbar />
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        {/* header */}
        <div className="mb-6 flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/15 text-xl font-bold text-primary">
            ع.م
          </span>
          <div>
            <h1 className="text-xl font-bold text-foreground">اشکان کیانی</h1>
            <p className="text-sm text-muted-foreground" dir="ltr">09370509408</p>
          </div>
          <div className="mr-auto hidden text-center sm:block">
            <p className="text-2xl font-bold text-primary">{toFa(active.length)}</p>
            <p className="text-xs text-muted-foreground">بلیت فعال</p>
          </div>
        </div>

        {/* tabs */}
        <div className="mb-6 flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                tab === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <t.icon className="size-4" /> {t.label}
            </button>
          ))}
        </div>

        {tab === "active" && (
          <div className="flex flex-col gap-4">
            {active.length === 0 && (
              <p className="rounded-2xl border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
                بلیت فعالی ندارید
              </p>
            )}
            {active.map((t) => (
              <div key={t.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <h3 className="font-bold text-foreground">{t.movie}</h3>
                    <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-400">فعال</span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="size-3.5" /> {t.hall}</span>
                    <span className="flex items-center gap-1"><Clock className="size-3.5" /> {t.date} · {t.time}</span>
                    <span className="flex items-center gap-1"><Armchair className="size-3.5" /> {t.seats.join("، ")}</span>
                  </div>
                  <p className="mt-2 font-mono text-xs text-primary" dir="ltr">{t.id}</p>
                </div>
                <button
                  onClick={() => setCancelled((c) => [...c, t.id])}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-2.5 text-sm text-destructive transition hover:bg-destructive/20"
                >
                  <XCircle className="size-4" /> لغو بلیت
                </button>
              </div>
            ))}
            <p className="rounded-xl bg-secondary/40 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              امکان لغو بلیت تا ۲ ساعت قبل از شروع سانس وجود دارد. مبلغ پس از کسر کارمزد به کیف پول شما بازگردانده می‌شود.
            </p>
          </div>
        )}

        {tab === "history" && (
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <table className="w-full text-right text-sm">
              <thead className="border-b border-border bg-secondary/40 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">فیلم</th>
                  <th className="hidden px-4 py-3 font-medium sm:table-cell">تاریخ</th>
                  <th className="px-4 py-3 font-medium">مبلغ</th>
                  <th className="px-4 py-3 font-medium">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {ticketHistory.map((t) => (
                  <tr key={t.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">{t.movie}</p>
                      <p className="font-mono text-xs text-muted-foreground" dir="ltr">{t.id}</p>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{t.date}</td>
                    <td className="px-4 py-3 text-foreground">{formatPrice(t.price)}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={t.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "edit" && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="نام و نام خانوادگی" value="اشکان کیانی" />
              <Field label="شماره موبایل" value="0912 345 6789" ltr />
              <Field label="ایمیل" value="ali@example.com" ltr />
              <Field label="کد ملی" value="0012345678" ltr />
            </div>
            <button className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
              ذخیره تغییرات
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

function StatusBadge({ status }: { status: "active" | "used" | "cancelled" }) {
  if (status === "active")
    return <span className="flex w-fit items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-400"><CheckCircle2 className="size-3" /> فعال</span>
  if (status === "used")
    return <span className="flex w-fit items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground"><Clock className="size-3" /> استفاده شده</span>
  return <span className="flex w-fit items-center gap-1 rounded-md bg-destructive/15 px-2 py-0.5 text-xs text-destructive"><Ban className="size-3" /> لغو شده</span>
}

function Field({ label, value, ltr }: { label: string; value: string; ltr?: boolean }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-muted-foreground">{label}</label>
      <input
        defaultValue={value}
        dir={ltr ? "ltr" : "rtl"}
        className="w-full rounded-xl border border-border bg-secondary/40 px-3 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
      />
    </div>
  )
}
