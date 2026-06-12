"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Film, Smartphone, Lock, ArrowLeft } from "lucide-react"

export function LoginPage() {
  const { setLoggedIn, setPage } = useApp()
  const [mode, setMode] = useState<"otp" | "password">("otp")
  const [otpSent, setOtpSent] = useState(false)
  const [mobile, setMobile] = useState("")

  const enter = () => {
    setLoggedIn(true)
    setPage("home")
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      {/* backdrop */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url(/posters/poster-7.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/95 to-background/80" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
            <Film className="size-7" />
          </span>
          <h1 className="text-2xl font-bold text-foreground">
            سینما<span className="text-primary"> ایران</span>
          </h1>
          <p className="text-sm text-muted-foreground">
            برای خرید بلیت وارد حساب کاربری خود شوید
          </p>
        </div>

        <div className="glass-card rounded-2xl border border-border p-6 shadow-2xl">
          {/* tabs */}
          <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-secondary/60 p-1">
            <button
              onClick={() => setMode("otp")}
              className={`rounded-lg py-2.5 text-sm font-medium transition ${
                mode === "otp" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              ورود با کد یکبارمصرف
            </button>
            <button
              onClick={() => setMode("password")}
              className={`rounded-lg py-2.5 text-sm font-medium transition ${
                mode === "password" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              ورود با رمز عبور
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm text-foreground">شماره موبایل</label>
              <div className="relative">
                <Smartphone className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  type="tel"
                  inputMode="numeric"
                  placeholder="0912 345 6789"
                  className="w-full rounded-xl border border-border bg-secondary/40 py-3 pr-10 pl-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  dir="ltr"
                />
              </div>
            </div>

            {mode === "otp" && otpSent && (
              <div>
                <label className="mb-1.5 block text-sm text-foreground">کد تأیید</label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="- - - - -"
                  className="w-full rounded-xl border border-border bg-secondary/40 py-3 text-center text-lg tracking-[0.5em] text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  dir="ltr"
                />
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  کد تأیید به شماره شما ارسال شد · ۰۲:۰۰
                </p>
              </div>
            )}

            {mode === "password" && (
              <div>
                <label className="mb-1.5 block text-sm text-foreground">رمز عبور</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-border bg-secondary/40 py-3 pr-10 pl-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            )}

            {mode === "otp" && !otpSent ? (
              <button
                onClick={() => setOtpSent(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
              >
                ارسال کد تأیید
              </button>
            ) : (
              <button
                onClick={enter}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
              >
                ورود به حساب
                <ArrowLeft className="size-4" />
              </button>
            )}

            <p className="text-center text-xs text-muted-foreground">
              حساب کاربری ندارید؟{" "}
              <button onClick={() => setOtpSent(false)} className="text-primary hover:underline">
                ثبت‌نام کنید
              </button>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
          با ورود، شرایط و قوانین استفاده از سینما ایران را می‌پذیرید.
        </p>
      </div>
    </main>
  )
}
