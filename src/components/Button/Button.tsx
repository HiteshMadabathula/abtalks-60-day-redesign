import { cn } from '@/utils'
import type { ButtonProps } from '@/types'

const SIZE_CLASSES: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'py-2 px-3 text-[12px] rounded-lg gap-1.5',
  md: 'py-3 px-4 text-[14px] rounded-xl gap-2',
  lg: 'py-4 px-5 text-[16px] rounded-2xl gap-2',
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: [
    'bg-[var(--color-primary)] text-white font-bold',
    'hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)]',
    'shadow-[var(--shadow-primary-glow)]',
    'focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2',
  ].join(' '),
  secondary: [
    'bg-[var(--color-soft-gray-100)] text-[var(--color-charcoal)] font-semibold',
    'hover:bg-[var(--color-soft-gray-200)] active:bg-[var(--color-soft-gray-300)]',
    'border border-[var(--color-soft-gray-200)]',
    'focus-visible:ring-2 focus-visible:ring-[var(--color-charcoal)] focus-visible:ring-offset-2',
  ].join(' '),
  ghost: [
    'bg-transparent text-[var(--color-charcoal-subtle)] font-medium',
    'hover:bg-[var(--color-soft-gray-100)] active:bg-[var(--color-soft-gray-200)]',
    'focus-visible:ring-2 focus-visible:ring-[var(--color-soft-gray-400)] focus-visible:ring-offset-2',
  ].join(' '),
  danger: [
    'bg-[var(--color-red)] text-white font-bold',
    'hover:bg-[var(--color-red-text)] active:opacity-90',
    'focus-visible:ring-2 focus-visible:ring-[var(--color-red)] focus-visible:ring-offset-2',
  ].join(' '),
}

/**
 * Button
 * Fully accessible, design-system–aware button component.
 * Supports primary | secondary | ghost | danger variants and sm | md | lg sizes.
 * Meets WCAG 2.1 AA: 44px min touch target, focus-visible ring, disabled state.
 */
export default function Button({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center min-h-[44px] font-sans transition-all duration-150 cursor-pointer select-none outline-none',
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        fullWidth && 'w-full',
        disabled && 'opacity-40 cursor-not-allowed pointer-events-none',
      )}
    >
      {label}
    </button>
  )
}
