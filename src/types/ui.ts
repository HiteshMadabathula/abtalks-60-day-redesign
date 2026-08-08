// ---------------------------------------------------------------------------
// Common UI component prop shapes
// ---------------------------------------------------------------------------

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  label: string
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  fullWidth?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

export interface CardProps {
  children: React.ReactNode
  className?: string
}

export interface ProgressCardProps {
  title: string
  value: number   // 0–100
  label?: string
  className?: string
}

export type EmptyStateVariant = 'rocket' | 'trophy' | 'target' | 'sparkles' | 'code' | 'inbox' | 'search'

export interface EmptyStateProps {
  title: string
  description?: string
  badge?: string
  variant?: EmptyStateVariant
  actionLabel?: string
  onAction?: () => void
  secondaryActionLabel?: string
  onSecondaryAction?: () => void
  className?: string
}
