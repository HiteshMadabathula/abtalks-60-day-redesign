import { cn } from '@/utils'
import type { CardProps } from '@/types'

/**
 * Card
 * Generic elevated surface container using design system tokens.
 * Accepts arbitrary children and an optional className for contextual overrides.
 */
export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-white border border-[var(--color-soft-gray-200)] shadow-[var(--shadow-card)]',
        className,
      )}
    >
      {children}
    </div>
  )
}
