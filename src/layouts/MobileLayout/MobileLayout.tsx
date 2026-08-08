import { Outlet } from 'react-router-dom'
import { BottomNavigation, Header } from '@/components'

interface MobileLayoutProps {
  title?: string
}

/**
 * MobileLayout
 * Shell layout targeting a 390px mobile viewport.
 * Features desktop preview shell centering, sticky top header,
 * scrollable main content, and fixed bottom navigation.
 */
export default function MobileLayout({ title = 'ABtalks' }: MobileLayoutProps) {
  return (
    <div className="flex flex-col h-[100dvh] w-full max-w-[390px] mx-auto bg-[var(--color-warm-white)] shadow-[var(--shadow-float)] sm:rounded-3xl sm:border sm:border-[var(--color-soft-gray-200)] sm:my-4 overflow-hidden relative">
      {/* Sticky Top Bar */}
      <Header title={title} />

      {/* Main Scrollable Viewport */}
      <main id="main-content" tabIndex={-1} className="flex-1 overflow-y-auto scroll-smooth focus:outline-none">
        <Outlet />
      </main>

      {/* Sticky Bottom Navigation Bar */}
      <BottomNavigation />
    </div>
  )
}
