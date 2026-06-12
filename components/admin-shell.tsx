"use client"

import { useApp } from "@/lib/app-context"
import type { Page } from "@/lib/cinema-data"
import { Clapperboard, BarChart3, Store, Film, LogOut } from "lucide-react"

const items: { id: Page; label: string; icon: typeof Film }[] = [
  { id: "admin-movies", label: "مدیریت فیلم‌ها", icon: Clapperboard },
  { id: "admin-analytics", label: "داشبورد تحلیلی", icon: BarChart3 },
  { id: "box-office", label: "گیشه فروش", icon: Store },
]

export function AdminShell({
  title,
  subtitle,
  role,
  children,
}: {
  title: string
  subtitle: string
  role: string
  children: React.ReactNode
}) {
  const { page, setPage } = useApp()

  return (
    <div className="flex min-h-screen">
      {/* admin sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-l border-border bg-sidebar p-4 lg:flex">
        <div className="mb-6 flex items-center gap-2 px-2 pt-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Film className="size-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">سینما ایران</p>
            <p className="text-xs text-muted-foreground">پنل مدیریت</p>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => setPage(it.id)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-right text-sm transition ${
                page === it.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <it.icon className="size-4" /> {it.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => setPage("login")}
          className="mt-auto flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-secondary hover:text-foreground"
        >
          <LogOut className="size-4" /> خروج
        </button>
      </aside>

      <div className="flex-1">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-background/80 px-4 py-4 backdrop-blur-xl sm:px-8">
          <div>
            <h1 className="text-xl font-bold text-foreground">{title}</h1>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>
          <span className="rounded-xl bg-secondary px-3 py-2 text-xs text-muted-foreground">{role}</span>
        </header>
        <main className="px-4 py-6 sm:px-8">{children}</main>
      </div>
    </div>
  )
}
