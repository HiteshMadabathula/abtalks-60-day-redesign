import type { NavItem } from '@/types'

/**
 * Bottom navigation items.
 * Single source of truth for bottom tab bar.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Welcome', path: '/', icon: 'sparkles' },
  { label: 'Landing', path: '/landing', icon: 'home' },
  { label: 'Dashboard', path: '/dashboard', icon: 'bar-chart' },
  { label: 'Sprint #12', path: '/day/12', icon: 'flame' },
]
