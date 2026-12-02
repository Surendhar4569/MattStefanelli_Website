'use client'

import React, { useState } from 'react'
import { Eye, EyeOff, Check, X } from 'lucide-react'

interface PasswordStrengthFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  autoComplete?: string
  showStrength?: boolean
  id?: string
}

export function evaluatePasswordChecks(pwd: string) {
  return [
    { label: 'At least 10 characters', passed: pwd.length >= 10 },
    { label: 'One uppercase letter (A-Z)', passed: /[A-Z]/.test(pwd) },
    { label: 'One lowercase letter (a-z)', passed: /[a-z]/.test(pwd) },
    { label: 'One number (0-9)', passed: /[0-9]/.test(pwd) },
    { label: 'One special symbol (!@#$...)', passed: /[^A-Za-z0-9]/.test(pwd) },
  ]
}

export function PasswordStrengthField({
  label,
  value,
  onChange,
  placeholder = '••••••••••••',
  autoComplete = 'new-password',
  showStrength = true,
  id,
}: PasswordStrengthFieldProps) {
  const [visible, setVisible] = useState(false)
  const checks = evaluatePasswordChecks(value)
  const score = checks.filter((c) => c.passed).length

  const barColors = [
    'bg-[#D9D0C3]',
    'bg-red-500',
    'bg-amber-500',
    'bg-amber-400',
    'bg-emerald-500',
    'bg-emerald-600',
  ]
  const strengthLabels = ['Empty', 'Very Weak', 'Weak', 'Fair', 'Almost Ready', 'Strong']

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] block"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          required
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pr-10 pl-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#77766F] hover:text-[#222522]"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>

      {showStrength && value.length > 0 && (
        <div className="pt-1.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 grid grid-cols-5 gap-1 h-1.5">
              {[1, 2, 3, 4, 5].map((step) => (
                <div
                  key={step}
                  className={`rounded-full transition-colors ${
                    score >= step ? barColors[score] : 'bg-[#D9D0C3]/60'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
              {strengthLabels[score]}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px]">
            {checks.map((c) => (
              <div
                key={c.label}
                className={`flex items-center gap-1.5 ${
                  c.passed ? 'text-emerald-700' : 'text-[#77766F]'
                }`}
              >
                {c.passed ? (
                  <Check size={11} className="shrink-0" />
                ) : (
                  <X size={11} className="shrink-0 opacity-60" />
                )}
                <span>{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
