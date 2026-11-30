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
    'inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase transition-colors select-none max-w-full text-left'

  const variants = {
    primary: 'bg-[#222522] text-[#F4F0E8] border border-[#222522]',
    accent: 'bg-[#F4F0E8] text-[#A58C6A] border border-[#D9D0C3]',
    neutral: 'bg-white text-[#77766F] border border-[#D9D0C3]',
    outline: 'bg-transparent text-[#77766F] border border-[#D9D0C3]',
    success: 'bg-[#FAF7F2] text-[#222522] border border-[#D9D0C3]',
    pulse: 'bg-[#F4F0E8] text-[#A58C6A] border border-[#D9D0C3]',
    petrol: 'bg-[#222522] text-[#F4F0E8] border border-[#222522]',
    teal: 'bg-[#F4F0E8] text-[#A58C6A] border border-[#D9D0C3]',
    aqua: 'bg-[#F4F0E8] text-[#222522] border border-[#D9D0C3]',
    mist: 'bg-white text-[#222522] border border-[#D9D0C3]',
    corporate: 'bg-[#F4F0E8] text-[#222522] border border-[#D9D0C3]',
    gold: 'bg-[#F4F0E8] text-[#A58C6A] border border-[#A58C6A]/30',
    navy: 'bg-[#222522] text-[#F4F0E8] border border-[#222522]',
    ivory: 'bg-[#F4F0E8] text-[#222522] border border-[#D9D0C3]',
    'accent-teal': 'bg-[#A58C6A] text-white border border-[#A58C6A]',
  }

  return (
    <span className={clsx(base, variants[variant] || variants.accent, className)}>
      {pulse && (
        <span className="relative flex h-2 w-2 mr-0.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A58C6A] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A58C6A]"></span>
        </span>
      )}
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  )
}
