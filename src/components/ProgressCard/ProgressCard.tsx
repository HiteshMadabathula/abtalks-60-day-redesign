import { cn } from '@/utils'
import type { ProgressCardProps } from '@/types'

/**
 * ProgressCard
 * Reusable metric card with a labelled progress bar.
 * Uses design-system tokens for consistent colour and spacing.
 */
export default function ProgressCard({
  title,
  value,
  label,
  className,
}: ProgressCardProps) {
  // Clamp to [0, 100] to guard against bad data
  const pct = Math.min(100, Math.max(0, value))

  return (
    <div className={cn('p-4 rounded-2xl bg-white border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] space-y-3', className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-heading-sm font-bold text-[var(--color-charcoal)]">{title}</h3>
        <span className="text-heading-sm font-extrabold text-[var(--color-primary)]">{pct}%</span>
      </div>

      {/* Accessible progress bar */}
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? title}
        className="w-full bg-[var(--color-soft-gray-100)] rounded-full h-2 overflow-hidden"
      >
        <div
          className="bg-[var(--color-primary)] h-2 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      {label && (
        <p className="text-caption text-[var(--color-soft-gray-500)]">{label}</p>
      )}
    </div>
  )
}
