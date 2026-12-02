'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ShieldCheck, ShieldAlert, Lock, KeyRound, Eye, EyeOff, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { PasswordStrengthField, evaluatePasswordChecks } from '@/components/admin/PasswordStrengthField'

export default function AdminSetupPage() {
  const router = useRouter()
  const [checking, setChecking] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [setupToken, setSetupToken] = useState('')
  const [showToken, setShowToken] = useState(false)

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    fetch('/api/admin/setup')
      .then((r) => r.json())
      .then((d) => {
        setIsInitialized(Boolean(d.isInitialized))
      })
      .catch(() => {
        setError('Unable to verify system initialization status.')
      })
      .finally(() => setChecking(false))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const checks = evaluatePasswordChecks(password)
    if (checks.some((c) => !c.passed)) {
      setError('Please ensure your password meets all five strength criteria.')
      return
    }
    if (password !== confirmPassword) {
      setError('Password and Confirm Password must match.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
          setupToken,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (res.status === 409 || res.status === 403 && String(data.error).includes('already been completed')) {
          setIsInitialized(true)
        }
        throw new Error(data.error || 'Initial Super Admin setup failed.')
      }

      setSuccessMsg('First Super Admin account created cleanly. Initial setup is now permanently closed.')
      setTimeout(() => {
        router.replace('/admin/login?setup=completed')
      }, 1500)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to complete setup.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F0E8] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full mx-auto space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-sm bg-[#222522] text-[#F4F0E8] flex items-center justify-center mx-auto font-serif font-semibold text-lg shadow-subtle">
            MS
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#A58C6A] font-semibold block pt-1">
            Dr. Matt Stefanelli &bull; One-Time Initialization
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522]">
            First Super Admin Setup
          </h1>
          <p className="text-xs text-[#77766F] font-light max-w-md mx-auto">
            Configure the clinic&apos;s sole initial Super Admin account using the one-time setup token provided by your technical administrator.
          </p>
        </div>

        <div className="bg-white border border-[#D9D0C3] rounded-sm p-8 shadow-subtle space-y-6">
          {checking ? (
            <div className="py-10 text-center text-xs font-mono uppercase tracking-widest text-[#77766F]">
              Verifying System Initialization State...
            </div>
          ) : isInitialized ? (
            <div className="space-y-5 text-center py-4">
              <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto text-amber-700">
                <Lock size={20} />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-serif text-[#222522]">
                  Initial Setup Permanently Closed
                </h2>
                <p className="text-xs text-[#77766F] leading-relaxed">
                  A Super Admin account has already been initialized for this medical portal. Public registration and repeat initial setup are disabled for security.
                </p>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/admin/login"
                  className="px-5 py-2.5 bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] text-xs font-mono uppercase tracking-wider rounded-sm transition-colors"
                >
                  Proceed to Super Admin Sign In
                </Link>
                <Link
                  href="/"
                  className="px-5 py-2.5 border border-[#D9D0C3] hover:border-[#222522] text-[#222522] text-xs font-mono uppercase tracking-wider rounded-sm transition-colors"
                >
                  Return to Website
                </Link>
              </div>
            </div>
          ) : (
            <>
              {successMsg && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-sm text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  <span>{successMsg}</span>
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
                  <label htmlFor="setup-name" className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] block">
                    Full Name
                  </label>
                  <input
                    id="setup-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Dr. Matt Stefanelli / Clinic Director"
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="setup-email" className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] block">
                    Administrator Email Address
                  </label>
                  <input
                    id="setup-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@clinic-domain.com"
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
                  />
                </div>

                <PasswordStrengthField
                  id="setup-password"
                  label="Create Strong Password"
                  value={password}
                  onChange={setPassword}
                  autoComplete="new-password"
                />

                <div className="space-y-1.5">
                  <label htmlFor="setup-confirm" className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] block">
                    Confirm Password
                  </label>
                  <input
                    id="setup-confirm"
                    type="password"
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
                  />
                  {confirmPassword.length > 0 && password !== confirmPassword && (
                    <p className="text-[11px] text-red-600">Passwords do not match.</p>
                  )}
                </div>

                <div className="space-y-1.5 pt-1">
                  <label htmlFor="setup-token" className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] flex items-center gap-1.5">
                    <KeyRound size={12} className="text-[#A58C6A]" />
                    <span>One-Time Setup Authorization Token</span>
                  </label>
                  <div className="relative">
                    <input
                      id="setup-token"
                      type={showToken ? 'text' : 'password'}
                      required
                      autoComplete="off"
                      value={setupToken}
                      onChange={(e) => setSetupToken(e.target.value)}
                      placeholder="Paste 64-character one-time token"
                      className="w-full pr-10 pl-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs font-mono text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowToken((s) => !s)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#77766F] hover:text-[#222522]"
                      aria-label={showToken ? 'Hide token' : 'Show token'}
                    >
                      {showToken ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || Boolean(successMsg)}
                  className="w-full flex items-center justify-center gap-2 bg-[#222522] hover:bg-[#A58C6A] disabled:opacity-60 text-[#F4F0E8] px-5 py-3 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
                >
                  <ShieldCheck size={15} />
                  <span>{submitting ? 'Initializing Super Admin...' : 'Initialize First Super Admin'}</span>
                </button>
              </form>

              <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] text-[#77766F]">
                <span>Single-use cryptographic setup lock</span>
                <Link href="/admin/login" className="inline-flex items-center gap-1 hover:text-[#222522]">
                  <ArrowLeft size={12} />
                  <span>Sign In</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
