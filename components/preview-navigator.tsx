"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import type { Page } from "@/lib/cinema-data"
import {
  LogIn,
  Home,
  Film,
  Armchair,
  CreditCard,
  Ticket,
  User,
  Clapperboard,
  BarChart3,
  Store,
  PanelRightClose,
  PanelRightOpen,
  Layers,
} from "lucide-react"

const customerPages: { id: Page; label: string; icon: typeof Home }[] = [
  { id: "login", label: "۱. ورود / ثبت‌نام", icon: LogIn },
  { id: "home", label: "۲. داشبورد اصلی", icon: Home },
  { id: "movie", label: "۳. جزئیات فیلم", icon: Film },
  { id: "seats", label: "۴. انتخاب صندلی", icon: Armchair },
  { id: "checkout", label: "۵. پرداخت", icon: CreditCard },
  { id: "confirmation", label: "۶. تأیید بلیت", icon: Ticket },
  { id: "profile", label: "۷. پروفایل کاربر", icon: User },
]

const adminPages: { id: Page; label: string; icon: typeof Home }[] = [
  { id: "admin-movies", label: "۸. مدیریت فیلم‌ها", icon: Clapperboard },
  { id: "admin-analytics", label: "۹. داشبورد تحلیلی", icon: BarChart3 },
  { id: "box-office", label: "۱۰. گیشه فروش", icon: Store },
]

export function PreviewNavigator() {
  const { page, setPage } = useApp()
  const [open, setOpen] = useState(true)

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/30 transition hover:brightness-110"
        aria-label="نمایش پیمایش پیش‌نمایش"
      >
        {open ? <PanelRightClose className="size-4" /> : <PanelRightOpen className="size-4" />}
        <span className="hidden sm:inline">صفحات</span>
      </button>

      <aside
        className={`fixed left-0 top-0 z-40 flex h-full w-72 flex-col gap-1 overflow-y-auto border-r border-border bg-sidebar/95 p-4 backdrop-blur-md transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-4 flex items-center gap-2 px-2 pt-2">
          <Layers className="size-5 text-primary" />
          <div>
            <p className="text-sm font-semibold text-foreground">کنترلر پیش‌نمایش</p>
          </div>
        </div>

        <p className="px-3 pb-1 pt-2 text-xs font-medium text-muted-foreground">مشتری</p>
        {customerPages.map((p) => (
          <NavItem key={p.id} active={page === p.id} onClick={() => setPage(p.id)} icon={p.icon} label={p.label} />
        ))}

        <p className="px-3 pb-1 pt-4 text-xs font-medium text-muted-foreground">مدیر و کارمند</p>
        {adminPages.map((p) => (
          <NavItem key={p.id} active={page === p.id} onClick={() => setPage(p.id)} icon={p.icon} label={p.label} />
        ))}

      </aside>
    </>
  )
}

function NavItem({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: typeof Home
  label: string
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-right text-sm transition ${
        active
          ? "bg-primary text-primary-foreground shadow-sm shadow-primary/30"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
      }`}
    >
      <Icon className="size-4 shrink-0" />
      <span>{label}</span>
    </button>
  )
}
