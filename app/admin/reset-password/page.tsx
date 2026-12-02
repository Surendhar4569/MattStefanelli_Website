'use client'

import React, { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { KeyRound, ShieldAlert, CheckCircle2, ArrowLeft } from 'lucide-react'
import { PasswordStrengthField, evaluatePasswordChecks } from '@/components/admin/PasswordStrengthField'

interface ResetCheck {
  valid: boolean
  isRecovery?: boolean
  emailHint?: string
  error?: string
}

function ResetPasswordInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const urlToken = searchParams?.get('token')?.trim() || ''

  const [token, setToken] = useState(urlToken)
  const [checking, setChecking] = useState(Boolean(urlToken))
  const [resetInfo, setResetInfo] = useState<ResetCheck | null>(null)

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    if (!urlToken) {
      setChecking(false)
      return
    }
    setToken(urlToken)
    setChecking(true)
    fetch(`/api/auth/reset-password?token=${encodeURIComponent(urlToken)}`)
      .then((r) => r.json())
      .then((d: ResetCheck) => {
        setResetInfo(d)
        if (!d.valid) setError(d.error || 'Reset link is invalid or has expired.')
      })
      .catch(() => setError('Unable to validate password reset link.'))
      .finally(() => setChecking(false))
  }, [urlToken])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!token || token.length < 16) {
      setError('A valid password reset token is required.')
      return
    }
    if (evaluatePasswordChecks(password).some((c) => !c.passed)) {
      setError('Please ensure your new password meets all strength requirements.')
      return
    }
    if (password !== confirmPassword) {
      setError('Password and Confirm Password must match.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password, confirmPassword }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Password reset failed.')
      }

      setSuccessMsg('Password updated cleanly. All prior sessions have been signed out.')
      setTimeout(() => router.replace('/admin/login?reset=completed'), 1400)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to reset password.')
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
            {resetInfo?.isRecovery ? 'Controlled Super Admin Recovery' : 'Credential Security'}
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522]">
            Set New Password
          </h1>
          <p className="text-xs text-[#77766F] font-light">
            Updating your password immediately revokes all active sessions across devices.
          </p>
        </div>

        <div className="bg-white border border-[#D9D0C3] rounded-sm p-8 shadow-subtle space-y-5">
          {checking ? (
            <div className="py-8 text-center text-xs font-mono uppercase tracking-widest text-[#77766F]">
              Verifying Reset Token...
            </div>
          ) : (
            <>
              {resetInfo?.valid && resetInfo.emailHint && (
                <div className="p-3 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522]">
                  Resetting password for <strong className="font-mono">{resetInfo.emailHint}</strong>
                </div>
              )}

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

              {(!urlToken || resetInfo?.valid) && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {!urlToken && (
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] block">
                        One-Time Reset Token
                      </label>
                      <input
                        type="text"
                        required
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                        placeholder="Paste reset token"
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs font-mono text-[#222522]"
                      />
                    </div>
                  )}

                  <PasswordStrengthField
                    id="reset-password"
                    label="New Strong Password"
                    value={password}
                    onChange={setPassword}
                  />

                  <div className="space-y-1.5">
                    <label
                      htmlFor="reset-confirm"
                      className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] block"
                    >
                      Confirm New Password
                    </label>
                    <input
                      id="reset-confirm"
                      type="password"
                      required
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat new password"
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || Boolean(successMsg)}
                    className="w-full flex items-center justify-center gap-2 bg-[#222522] hover:bg-[#A58C6A] disabled:opacity-60 text-[#F4F0E8] px-5 py-3 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
                  >
                    <KeyRound size={14} />
                    <span>{submitting ? 'Updating Password...' : 'Save New Password'}</span>
                  </button>
                </form>
              )}

              <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] text-[#77766F]">
                <span>Single-use encrypted token</span>
                <Link href="/admin/login" className="inline-flex items-center gap-1 hover:text-[#222522]">
                  <ArrowLeft size={12} />
                  <span>Back to Sign In</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F0E8]" />}>
      <ResetPasswordInner />
    </Suspense>
  )
}
