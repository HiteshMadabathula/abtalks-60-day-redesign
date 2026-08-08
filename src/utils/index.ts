// ---------------------------------------------------------------------------
// Utility functions — single-file barrel
// ---------------------------------------------------------------------------

/**
 * cn
 * Lightweight class-name concatenation utility.
 * Filters falsy values (undefined, null, false, empty string).
 *
 * Usage: cn('base', condition && 'conditional', className)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

/**
 * clampNumber
 * Ensures a value stays within [min, max] inclusive.
 */
export function clampNumber(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/**
 * formatDayLabel
 * Formats a sprint day number for consistent display.
 * e.g. 3 → "Day 03", 12 → "Day 12"
 */
export function formatDayLabel(day: number): string {
  return `Day ${String(day).padStart(2, '0')}`
}

/**
 * getCompletionPercent
 * Returns a rounded integer percentage from completed / total.
 */
export function getCompletionPercent(completed: number, total: number): number {
  if (total === 0) return 0
  return Math.round(clampNumber((completed / total) * 100, 0, 100))
}
