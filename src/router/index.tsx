import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { MobileLayout } from '@/layouts'

// ---------------------------------------------------------------------------
// Lazy-loaded page components — enables per-route code splitting
// ---------------------------------------------------------------------------
const WelcomePage = lazy(() => import('@/pages/WelcomePage'))
const OnboardingPage = lazy(() => import('@/pages/OnboardingPage'))
const HomePage = lazy(() => import('@/pages/HomePage'))
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const DayPage = lazy(() => import('@/pages/DayPage'))

/**
 * PageSuspense
 * Inline skeleton shimmer fallback while lazy page chunk is being fetched.
 */
function PageSuspense() {
  return (
    <div className="flex flex-col gap-4 p-4 animate-pulse" aria-busy="true" aria-label="Loading page">
      <div className="h-10 rounded-2xl bg-[var(--color-soft-gray-100)]" />
      <div className="h-28 rounded-2xl bg-[var(--color-soft-gray-100)]" />
      <div className="h-20 rounded-2xl bg-[var(--color-soft-gray-100)]" />
      <div className="h-36 rounded-2xl bg-[var(--color-soft-gray-100)]" />
    </div>
  )
}

/**
 * router
 * Route tree:
 *   /           → MobileLayout → WelcomePage (App Launch First Screen)
 *   /welcome    → MobileLayout → WelcomePage
 *   /landing    → MobileLayout → HomePage
 *   /onboarding → MobileLayout → OnboardingPage (Multi-step Profile Setup)
 *   /dashboard  → MobileLayout → DashboardPage
 *   /day/:day   → MobileLayout → DayPage
 */
const router = createBrowserRouter([
  {
    element: <MobileLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageSuspense />}>
            <WelcomePage />
          </Suspense>
        ),
      },
      {
        path: 'welcome',
        element: (
          <Suspense fallback={<PageSuspense />}>
            <WelcomePage />
          </Suspense>
        ),
      },
      {
        path: 'landing',
        element: (
          <Suspense fallback={<PageSuspense />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: 'onboarding',
        element: (
          <Suspense fallback={<PageSuspense />}>
            <OnboardingPage />
          </Suspense>
        ),
      },
      {
        path: 'dashboard',
        element: (
          <Suspense fallback={<PageSuspense />}>
            <DashboardPage />
          </Suspense>
        ),
      },
      {
        path: 'day/:day',
        element: (
          <Suspense fallback={<PageSuspense />}>
            <DayPage />
          </Suspense>
        ),
      },
    ],
  },
])

export default router
