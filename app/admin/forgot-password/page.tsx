'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Mail, ShieldAlert, CheckCircle2, ArrowLeft } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Unable to process request.')
      }
      setMessage(
        data.message ||
          'If an active clinic staff account matches that email address, password reset instructions have been issued.'
      )
      setEmail('')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to send reset request.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F0E8] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-sm bg-[#222522] text-[#F4F0E8] flex items-center justify-center mx-auto font-serif font-semibold text-lg shadow-subtle">
            MS
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#A58C6A] font-semibold block pt-1">
            Dr. Matt Stefanelli &bull; Clinic Security
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522]">
            Reset Portal Password
          </h1>
          <p className="text-xs text-[#77766F] font-light">
            Enter your active clinic staff email address to receive a single-use password reset link.
          </p>
        </div>

        <div className="bg-white border border-[#D9D0C3] rounded-sm p-8 shadow-subtle space-y-5">
          {message && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-sm text-xs text-emerald-800 flex items-start gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
          )}

          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800 flex items-center gap-2">
              <ShieldAlert size={16} className="text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="forgot-email" className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] block">
                Staff Email Address
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@clinic-domain.com"
                className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-[#222522] hover:bg-[#A58C6A] disabled:opacity-60 text-[#F4F0E8] px-5 py-3 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
            >
              <Mail size={14} />
              <span>{submitting ? 'Submitting...' : 'Send Reset Link'}</span>
            </button>
          </form>

          <div className="p-3 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-[11px] text-[#77766F] leading-relaxed">
            If your email service is not active yet or you lost Super Admin access completely, contact your Super Admin for a reset link or have an authorized engineer run the controlled Super Admin recovery procedure.
          </div>

          <div className="pt-2 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] text-[#77766F]">
            <Link href="/admin/login" className="inline-flex items-center gap-1 hover:text-[#222522]">
              <ArrowLeft size={12} />
              <span>Back to Sign In</span>
            </Link>
            <Link href="/admin/reset-password" className="hover:text-[#222522] font-mono">
              Have a token?
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
