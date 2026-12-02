'use client'

import React, { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Lock, ShieldCheck, ShieldAlert, ArrowLeft, Eye, EyeOff, CheckCircle2 } from 'lucide-react'

function LoginFormInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [needsInitialSetup, setNeedsInitialSetup] = useState(false)

  useEffect(() => {
    fetch('/api/admin/setup')
      .then((r) => r.json())
      .then((d) => {
        if (d && d.isInitialized === false) {
          setNeedsInitialSetup(true)
        }
      })
      .catch(() => {})
  }, [])

  const setupStatus = searchParams?.get('setup')
  const invitedStatus = searchParams?.get('invited')
  const resetStatus = searchParams?.get('reset')

  const statusNotice =
    setupStatus === 'completed'
      ? 'Initial Super Admin created cleanly. Sign in with your new credentials.'
      : invitedStatus === 'activated'
        ? 'Your staff account is activated. Sign in with your email and chosen password.'
        : resetStatus === 'completed'
          ? 'Your password was updated and prior sessions were signed out. Please sign in.'
          : ''

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed.')
      }

      const nextTarget = searchParams?.get('next')
      const destination =
        nextTarget && nextTarget.startsWith('/admin') && nextTarget !== '/admin/login'
          ? nextTarget
          : '/admin/dashboard'

      router.replace(destination)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.')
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
            Dr. Matt Stefanelli &bull; Dubai Practice
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522]">
            Clinic Staff Portal
          </h1>
          <p className="text-xs text-[#77766F] font-light">
            Authorized clinicians &amp; coordinators only. Protected patient enquiry records.
          </p>
        </div>

        <div className="bg-white border border-[#D9D0C3] rounded-sm p-8 shadow-subtle space-y-6">
          {statusNotice && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-sm text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
              <span>{statusNotice}</span>
            </div>
          )}

          {needsInitialSetup && (
            <div className="p-3.5 bg-[#FAF8F5] border border-[#A58C6A]/50 rounded-sm text-xs text-[#222522] space-y-1.5">
              <p className="font-semibold">Initial Super Admin Setup Required</p>
              <p className="text-[#77766F] font-light">
                No Super Admin exists yet. If you hold the one-time setup token, initialize the system at{' '}
                <Link href="/admin/setup" className="text-[#A58C6A] underline font-medium">
                  /admin/setup
                </Link>
                .
              </p>
            </div>
          )}

          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800 flex items-center gap-2">
              <ShieldAlert size={15} className="text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522]">
                Staff Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@clinic-domain.com"
                className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522]">
                  Password
                </label>
                <Link
                  href="/admin/forgot-password"
                  className="text-[11px] font-mono text-[#A58C6A] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pr-10 pl-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#77766F] hover:text-[#222522]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-[#222522] hover:bg-[#A58C6A] disabled:opacity-60 text-[#F4F0E8] px-5 py-3 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
            >
              <Lock size={14} />
              <span>{submitting ? 'Authenticating...' : 'Sign In to Portal'}</span>
            </button>
          </form>

          <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] text-[#77766F]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-[#A58C6A]" />
              <span>HttpOnly Session &bull; Audit Logged</span>
            </span>
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[#222522]">
              <ArrowLeft size={12} />
              <span>Public Site</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F0E8]" />}>
      <LoginFormInner />
    </Suspense>
  )
}
