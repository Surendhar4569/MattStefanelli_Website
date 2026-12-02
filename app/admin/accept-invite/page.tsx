'use client'

import React, { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { UserCheck, ShieldAlert, CheckCircle2, ArrowLeft } from 'lucide-react'
import { PasswordStrengthField, evaluatePasswordChecks } from '@/components/admin/PasswordStrengthField'

interface InviteDetails {
  valid: boolean
  name?: string
  email?: string
  role?: string
  expiresAt?: string
  error?: string
}

function AcceptInviteInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const urlToken = searchParams?.get('token')?.trim() || ''

  const [token, setToken] = useState(urlToken)
  const [checking, setChecking] = useState(Boolean(urlToken))
  const [inviteInfo, setInviteInfo] = useState<InviteDetails | null>(null)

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
    fetch(`/api/auth/accept-invite?token=${encodeURIComponent(urlToken)}`)
      .then((r) => r.json())
      .then((d: InviteDetails) => {
        setInviteInfo(d)
        if (!d.valid) setError(d.error || 'Invitation link is invalid or expired.')
      })
      .catch(() => setError('Unable to validate invitation link.'))
      .finally(() => setChecking(false))
  }, [urlToken])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!token || token.length < 16) {
      setError('A valid activation token is required.')
      return
    }
    if (evaluatePasswordChecks(password).some((c) => !c.passed)) {
      setError('Please ensure your password satisfies all five strength requirements.')
      return
    }
    if (password !== confirmPassword) {
      setError('Password and Confirm Password do not match.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/auth/accept-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password, confirmPassword }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Account activation failed.')
      }

      setSuccessMsg('Account activated cleanly. Redirecting to sign in...')
      setTimeout(() => router.replace('/admin/login?invited=activated'), 1400)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to complete activation.')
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
            Staff Account Onboarding
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522]">
            Activate Staff Account
          </h1>
          <p className="text-xs text-[#77766F] font-light">
            Establish your personal password to activate clinic portal access.
          </p>
        </div>

        <div className="bg-white border border-[#D9D0C3] rounded-sm p-8 shadow-subtle space-y-5">
          {checking ? (
            <div className="py-8 text-center text-xs font-mono uppercase tracking-widest text-[#77766F]">
              Validating Staff Invitation...
            </div>
          ) : (
            <>
              {inviteInfo?.valid && (
                <div className="p-3.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs space-y-1">
                  <div className="font-medium text-[#222522]">{inviteInfo.name}</div>
                  <div className="font-mono text-[11px] text-[#77766F]">{inviteInfo.email}</div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#A58C6A] font-semibold pt-0.5">
                    Assigned Role: {inviteInfo.role}
                  </div>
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

              {(!urlToken || inviteInfo?.valid) && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {!urlToken && (
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] block">
                        Activation Token
                      </label>
                      <input
                        type="text"
                        required
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                        placeholder="Paste staff activation token"
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs font-mono text-[#222522]"
                      />
                    </div>
                  )}

                  <PasswordStrengthField
                    id="invite-password"
                    label="Choose Your Password"
                    value={password}
                    onChange={setPassword}
                  />

                  <div className="space-y-1.5">
                    <label
                      htmlFor="invite-confirm"
                      className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522] block"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="invite-confirm"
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

                  <button
                    type="submit"
                    disabled={submitting || Boolean(successMsg)}
                    className="w-full flex items-center justify-center gap-2 bg-[#222522] hover:bg-[#A58C6A] disabled:opacity-60 text-[#F4F0E8] px-5 py-3 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
                  >
                    <UserCheck size={15} />
                    <span>{submitting ? 'Activating Account...' : 'Activate & Save Password'}</span>
                  </button>
                </form>
              )}

              <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] text-[#77766F]">
                <span>Single-use invitation link</span>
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

export default function AcceptInvitePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F0E8]" />}>
      <AcceptInviteInner />
    </Suspense>
  )
}
