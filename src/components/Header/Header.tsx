import { Link } from 'react-router-dom'
import { Flame, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

interface HeaderProps {
  title?: string
}

/**
 * Header
 * Mobile-first sticky top bar with brand logo, streak badge, and theme toggle switch.
 */
export default function Header({ title = 'ABtalks' }: HeaderProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header
      role="banner"
      className="sticky top-0 z-50 bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-soft-gray-200)] px-4 h-14 flex items-center justify-between shadow-xs max-w-[390px] mx-auto w-full transition-colors duration-200"
    >
      {/* Brand Logo & Title */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 rounded-xl bg-[var(--color-primary-subtle)] border border-[var(--color-primary-border)] flex items-center justify-center text-[var(--color-primary)] shadow-xs group-hover:scale-105 transition-transform">
          <Flame className="w-4 h-4 text-[var(--color-primary)]" />
        </div>
        <div className="flex flex-col">
          <span className="text-heading-sm font-extrabold text-[var(--color-charcoal)] leading-none tracking-tight">
            {title}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
            60-Day Sprint
          </span>
        </div>
      </Link>

      {/* Quick Action Badges & Theme Switch */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--color-primary-subtle)] border border-[var(--color-primary-border)]">
          <Flame className="w-3.5 h-3.5 text-[var(--color-primary)] animate-pulse" />
          <span className="text-caption font-bold text-[var(--color-primary-hover)]">14d</span>
        </div>

        {/* Theme Toggle Button */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="w-8 h-8 rounded-xl bg-[var(--color-soft-gray-100)] hover:bg-[var(--color-soft-gray-200)] flex items-center justify-center text-[var(--color-charcoal)] cursor-pointer transition-colors"
        >
          {theme === 'light' ? (
            <Moon className="w-4 h-4 text-[var(--color-charcoal)]" />
          ) : (
            <Sun className="w-4 h-4 text-[var(--color-amber-text)]" />
          )}
        </button>
      </div>
    </header>
  )
}
