import React from 'react'
import { clsx } from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'primary' | 'accent' | 'neutral' | 'outline' | 'success' | 'petrol' | 'teal' | 'aqua' | 'mist' | 'gold' | 'navy' | 'ivory' | 'accent-teal' | 'corporate' | 'pulse'
  className?: string
  icon?: React.ReactNode
  pulse?: boolean
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'accent',
  className,
  icon,
  pulse = false,
}) => {
  const base =
    'inline-flex items-center gap-1.5 px-3 py-1 rounded text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase transition-colors select-none max-w-full text-left'

  const variants = {
    primary: 'bg-primary text-white border border-primary',
    accent: 'bg-surface-ice text-accent border border-accent/25',
    neutral: 'bg-surface-alt text-ink border border-line',
    outline: 'bg-white text-ink-muted border border-line',
    success: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
    pulse: 'bg-surface-ice text-accent border border-accent/25',
    // Fallbacks
    petrol: 'bg-primary text-white border border-primary',
    teal: 'bg-surface-ice text-accent border border-accent/25',
    aqua: 'bg-surface-ice text-primary border border-accent/25',
    mist: 'bg-surface-alt text-ink border border-line',
    corporate: 'bg-surface-ice text-primary border border-accent/20',
    gold: 'bg-surface-ice text-primary border border-accent/25',
    navy: 'bg-primary text-white border border-primary',
    ivory: 'bg-surface-alt text-ink border border-line',
    'accent-teal': 'bg-accent text-white border border-accent',
  }

  return (
    <span className={clsx(base, variants[variant] || variants.accent, className)}>
      {pulse && (
        <span className="relative flex h-2 w-2 mr-0.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
        </span>
      )}
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  )
}
