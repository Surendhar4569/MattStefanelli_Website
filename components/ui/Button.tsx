import React from 'react'
import Link from 'next/link'
import { clsx } from 'clsx'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'petrol' | 'teal' | 'gold' | 'corporate'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  external?: boolean
  children: React.ReactNode
  icon?: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  external,
  children,
  icon,
  className,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-sm tracking-wide focus:outline-none focus:ring-1 focus:ring-offset-1 active:scale-[0.99] select-none'

  const sizeStyles = {
    sm: 'text-[11px] px-3.5 py-1.5 min-h-[36px] gap-1.5 font-semibold uppercase tracking-wider',
    md: 'text-xs sm:text-sm px-5 py-2.5 min-h-[44px] gap-2 font-medium tracking-wide',
    lg: 'text-sm sm:text-base px-7 py-3.5 min-h-[50px] gap-2.5 font-medium tracking-normal',
  }

  // Aesop & DrapesOS Inspired Luxury Editorial Palette:
  // Primary: Deep Charcoal (#222522) with Warm Ivory (#F4F0E8) text. Hover: Muted Bronze (#A58C6A).
  // Secondary: Pure White / Warm Ivory with Deep Charcoal text and Soft Stone (#D9D0C3) border.
  // Accent: Muted Bronze (#A58C6A) with White text. Hover: Deep Charcoal (#222522).
  const variantStyles = {
    primary:
      'bg-[#222522] text-[#F4F0E8] hover:bg-[#A58C6A] hover:text-white shadow-subtle border border-[#222522] focus:ring-[#A58C6A]',
    secondary:
      'bg-white text-[#222522] hover:text-[#A58C6A] hover:border-[#A58C6A] border border-[#D9D0C3] shadow-subtle focus:ring-[#A58C6A]',
    accent:
      'bg-[#A58C6A] text-white hover:bg-[#222522] shadow-subtle border border-[#A58C6A] focus:ring-[#222522]',
    outline:
      'border border-[#D9D0C3] text-[#222522] bg-transparent hover:border-[#A58C6A] hover:text-[#A58C6A] focus:ring-[#A58C6A]',
    ghost:
      'text-[#222522] hover:text-[#A58C6A] hover:bg-[#FAF7F2] focus:ring-[#A58C6A]',
    petrol:
      'bg-[#222522] text-[#F4F0E8] hover:bg-[#A58C6A] border border-[#222522] focus:ring-[#A58C6A]',
    teal:
      'bg-[#A58C6A] text-white hover:bg-[#222522] border border-[#A58C6A] focus:ring-[#222522]',
    gold:
      'bg-[#A58C6A] text-white hover:bg-[#222522] border border-[#A58C6A] focus:ring-[#222522]',
    corporate:
      'bg-white text-[#222522] hover:text-[#A58C6A] hover:border-[#A58C6A] border border-[#D9D0C3] shadow-subtle focus:ring-[#A58C6A]',
  }

  const classes = clsx(baseStyles, sizeStyles[size], variantStyles[variant], className)

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
          {icon && <span className="inline-flex items-center shrink-0">{icon}</span>}
        </a>
      )
    }
    return (
      <Link href={href} className={classes}>
        {children}
        {icon && <span className="inline-flex items-center shrink-0">{icon}</span>}
      </Link>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
      {icon && <span className="inline-flex items-center shrink-0">{icon}</span>}
    </button>
  )
}
