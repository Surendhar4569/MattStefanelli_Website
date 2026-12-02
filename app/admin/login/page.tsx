'use client'

import React, { Suspense, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Lock, ShieldCheck, ShieldAlert, ArrowLeft } from 'lucide-react'

function LoginFormInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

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
          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800 flex items-center gap-2">
              <ShieldAlert size={15} className="text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522]">
                Staff Email Address
              </label>
              <input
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
              <label className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#222522]">
                Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white"
              />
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
              <span>HTTP-Only Session &bull; Audit Logged</span>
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
