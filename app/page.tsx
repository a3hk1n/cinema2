"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { PreviewNavigator } from "@/components/preview-navigator"
import { LoginPage } from "@/components/pages/login-page"
import { HomePage } from "@/components/pages/home-page"
import { MovieDetailsPage } from "@/components/pages/movie-details-page"
import { SeatMapPage } from "@/components/pages/seat-map-page"
import { CheckoutPage } from "@/components/pages/checkout-page"
import { ConfirmationPage } from "@/components/pages/confirmation-page"
import { ProfilePage } from "@/components/pages/profile-page"
import { AdminMoviesPage } from "@/components/pages/admin-movies-page"
import { AdminAnalyticsPage } from "@/components/pages/admin-analytics-page"
import { AdminSchedulePage } from "@/components/pages/admin-schedule-page"

function PageRouter() {
  const { page } = useApp()
  switch (page) {
    case "login":
      return <LoginPage />
    case "home":
      return <HomePage />
    case "movie":
      return <MovieDetailsPage />
    case "seats":
      return <SeatMapPage />
    case "checkout":
      return <CheckoutPage />
    case "confirmation":
      return <ConfirmationPage />
    case "profile":
      return <ProfilePage />
    case "admin-movies":
      return <AdminMoviesPage />
    case "admin-analytics":
      return <AdminAnalyticsPage />
    case "box-office":
      return <AdminSchedulePage />
    default:
      return <HomePage />
  }
}

export default function Page() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <PreviewNavigator />
        <PageRouter />
      </div>
    </AppProvider>
  )
}
