import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, BarChart2, Flame, Sparkles } from 'lucide-react'
import { NAV_ITEMS } from '@/data/navigation'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  home: Home,
  'bar-chart': BarChart2,
  flame: Flame,
}

/**
 * BottomNavigation
 * Mobile-first tab bar featuring 48px+ touch targets, active indicators,
 * Lucide icons, dark mode surface theme adaptation, and full accessibility.
 */
export default function BottomNavigation() {
  return (
    <nav
      aria-label="Bottom navigation"
      className="sticky bottom-0 left-0 right-0 z-50 bg-[var(--color-surface)]/95 backdrop-blur-md border-t border-[var(--color-soft-gray-200)] shadow-[0_-4px_16px_rgba(0,0,0,0.03)] transition-colors duration-200"
    >
      <ul role="list" className="flex items-center justify-around h-16 max-w-[390px] mx-auto px-1">
        {NAV_ITEMS.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Home

          return (
            <li key={item.path} className="flex-1">
              <NavLink
                to={item.path}
                end
                className={({ isActive }) =>
                  `relative flex flex-col items-center justify-center min-h-[48px] py-1.5 px-1 rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? 'text-[var(--color-primary)] font-bold'
                      : 'text-[var(--color-soft-gray-500)] font-medium hover:text-[var(--color-charcoal)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <motion.div
                      whileTap={{ scale: 0.9 }}
                      className="flex flex-col items-center gap-0.5"
                    >
                      <IconComponent className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : ''}`} />
                      <span className="text-[10px] font-semibold leading-none">{item.label}</span>
                    </motion.div>

                    {/* Active State Indicator Dot */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] shadow-xs"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
