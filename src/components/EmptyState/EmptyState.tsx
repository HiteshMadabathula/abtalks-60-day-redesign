import { motion } from 'framer-motion'
import {
  Rocket,
  Trophy,
  Target,
  Sparkles,
  Code2,
  Inbox,
  Search,
  ArrowRight,
} from 'lucide-react'
import type { EmptyStateProps, EmptyStateVariant } from '@/types'

const VARIANT_ICONS: Record<EmptyStateVariant, React.ComponentType<{ className?: string }>> = {
  rocket: Rocket,
  trophy: Trophy,
  target: Target,
  sparkles: Sparkles,
  code: Code2,
  inbox: Inbox,
  search: Search,
}

/**
 * EmptyState
 * Reusable minimal empty state container featuring crisp SVG illustrations,
 * motivational messages, and clear call-to-actions.
 */
export default function EmptyState({
  title,
  description,
  badge,
  variant = 'rocket',
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className = '',
}: EmptyStateProps) {
  const IconComponent = VARIANT_ICONS[variant] || Rocket

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`p-6 rounded-2xl bg-white border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-subtle)] text-center flex flex-col items-center justify-center space-y-4 ${className}`}
    >
      {/* Illustration Ring */}
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-[var(--color-primary-subtle)] border border-[var(--color-primary-border)] flex items-center justify-center text-[var(--color-primary)] shadow-xs">
          <IconComponent className="w-8 h-8 animate-pulse" />
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
          ✨
        </div>
      </div>

      {/* Motivational Badge */}
      {badge && (
        <span className="text-micro font-extrabold uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-3 py-1 rounded-full border border-[var(--color-primary-border)]">
          {badge}
        </span>
      )}

      {/* Title & Description */}
      <div className="space-y-1.5 max-w-[290px]">
        <h3 className="text-heading-md font-bold text-[var(--color-charcoal)] leading-snug">{title}</h3>
        {description && (
          <p className="text-caption text-[var(--color-charcoal-subtle)] leading-relaxed">{description}</p>
        )}
      </div>

      {/* Actions */}
      {(actionLabel || secondaryActionLabel) && (
        <div className="w-full max-w-[260px] pt-1 flex flex-col gap-2">
          {actionLabel && onAction && (
            <button
              onClick={onAction}
              className="w-full py-3 px-4 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-white font-bold text-caption shadow-[var(--shadow-primary-glow)] flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {secondaryActionLabel && onSecondaryAction && (
            <button
              onClick={onSecondaryAction}
              className="w-full py-2.5 px-4 rounded-xl bg-[var(--color-soft-gray-100)] hover:bg-[var(--color-soft-gray-200)] text-[var(--color-charcoal-subtle)] font-semibold text-caption cursor-pointer transition-colors"
            >
              {secondaryActionLabel}
            </button>
          )}
        </div>
      )}
    </motion.div>
  )
}
