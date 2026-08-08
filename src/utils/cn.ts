/**
 * cn
 * Lightweight class-name concatenation utility.
 * Filters falsy values (undefined, null, false, empty string).
 *
 * Usage: cn('base', condition && 'conditional', className)
 *
 * Swap for `clsx` + `tailwind-merge` in the design phase if needed.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
