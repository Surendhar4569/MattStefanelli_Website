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
    'inline-flex items-center justify-center font-medium transition-colors duration-200 rounded tracking-wide focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.99] select-none'

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 min-h-[38px] gap-1.5 font-semibold uppercase tracking-wider',
    md: 'text-xs sm:text-sm px-5 py-2.5 min-h-[44px] gap-2 font-semibold tracking-wide',
    lg: 'text-sm sm:text-base px-6 sm:px-7 py-3 min-h-[48px] gap-2.5 font-semibold tracking-normal',
  }

  // Inspired by Drapesos.com:
  // Primary: Deep Petrol (#153C46) with white text. Hover: Muted Teal (#347F7C).
  // Secondary: Pure White background with Deep Petrol border and text. Hover: Muted Teal border and text.
  // Accent: Muted Teal (#347F7C) with white text.
  const variantStyles = {
    primary:
      'bg-primary text-white hover:bg-accent shadow-subtle border border-primary focus:ring-primary',
    secondary:
      'bg-white text-primary hover:text-accent hover:border-accent border border-primary shadow-subtle focus:ring-accent',
    accent:
      'bg-accent text-white hover:bg-primary shadow-subtle border border-accent focus:ring-accent',
    outline:
      'border border-line text-primary bg-white hover:border-accent hover:text-accent transition-colors focus:ring-accent',
    ghost:
      'text-ink hover:text-accent hover:bg-surface-alt focus:ring-accent',
    petrol:
      'bg-primary text-white hover:bg-accent border border-primary focus:ring-primary',
    teal:
      'bg-accent text-white hover:bg-primary border border-accent focus:ring-accent',
    gold:
      'bg-primary text-white hover:bg-accent shadow-subtle border border-primary focus:ring-primary',
    corporate:
      'bg-white text-primary hover:text-accent hover:border-accent border border-primary shadow-subtle focus:ring-accent',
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
