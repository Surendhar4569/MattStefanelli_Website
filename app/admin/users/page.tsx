'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  UserPlus,
  KeyRound,
  ShieldAlert,
  CheckCircle2,
  Search,
  Mail,
  Unlock,
  Copy,
  X,
} from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'

interface StaffRecord {
  id: string
  email: string
  name: string
  role: 'SUPER_ADMIN' | 'COORDINATOR' | 'DOCTOR'
  isActive: boolean
  invitedAt: string | null
  activatedAt: string | null
  lastLoginAt: string | null
  failedLoginAttempts: number
  lockedUntil: string | null
  createdAt: string
  _count: {
    assignedEnquiries: number
    assignedContacts: number
    auditLogs: number
  }
}

interface PendingConfirm {
  title: string
  description: string
  confirmLabel: string
  danger?: boolean
  onConfirm: () => Promise<void>
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<StaffRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')

  // Search & filter
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'SUPER_ADMIN' | 'COORDINATOR' | 'DOCTOR'>('ALL')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'PENDING' | 'DEACTIVATED' | 'LOCKED'>('ALL')

  // Invite form (no permanent plaintext password set by Super Admin)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<'SUPER_ADMIN' | 'COORDINATOR' | 'DOCTOR'>('COORDINATOR')
  const [creating, setCreating] = useState(false)

  // Controlled fallback link banner when EMAIL_API_KEY is not configured
  const [ephemeralLinkInfo, setEphemeralLinkInfo] = useState<{
    label: string
    url: string
    expiresAt: string
  } | null>(null)

  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm | null>(null)
  const [confirmBusy, setConfirmBusy] = useState(false)

  const loadUsers = useCallback(async () => {
    setLoading(true)
    const res = await fetch('/api/admin/users')
    const json = await res.json().catch(() => ({}))
    if (!res.ok) {
      setErr(json.error || 'Restricted to Super Admin accounts.')
    } else {
      setUsers(json.data || [])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    loadUsers()
  }, [loadUsers])

  const handleInviteCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr('')
    setMsg('')
    setEphemeralLinkInfo(null)
    setCreating(true)

    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, role }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErr(json.error || 'Unable to provision staff invitation.')
        return
      }

      setName('')
      setEmail('')
      if (json.emailDelivered) {
        setMsg(`Invitation email dispatched cleanly to ${json.data.email} (${role}).`)
      } else if (json.fallbackActivationPath) {
        const origin = typeof window !== 'undefined' ? window.location.origin : ''
        setMsg(`Created pending invitation for ${json.data.email}. Email delivery is unavailable; share the single-use activation link below privately.`)
        setEphemeralLinkInfo({
          label: `One-Time Activation Link for ${json.data.email}`,
          url: `${origin}${json.fallbackActivationPath}`,
          expiresAt: json.invitationExpiresAt,
        })
      } else {
        setMsg(`Provisioned pending staff invitation for ${json.data.email}.`)
      }
      await loadUsers()
    } finally {
      setCreating(false)
    }
  }

  const updateUser = async (id: string, patch: Record<string, unknown>, feedback: string) => {
    setErr('')
    setMsg('')
    const res = await fetch(`/api/admin/users/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) {
      setErr(json.error || 'Update failed.')
      return
    }
    setMsg(feedback)
    await loadUsers()
  }

  const triggerResetLink = async (user: StaffRecord) => {
    setErr('')
    setMsg('')
    setEphemeralLinkInfo(null)
    const res = await fetch(`/api/admin/users/${user.id}/reset-link`, { method: 'POST' })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) {
      setErr(json.error || 'Unable to generate password reset link.')
      return
    }
    if (json.emailDelivered) {
      setMsg(`Password reset email sent to ${user.email} (valid 1 hour).`)
    } else if (json.fallbackResetPath) {
      const origin = typeof window !== 'undefined' ? window.location.origin : ''
      setMsg(`Generated single-use password reset link for ${user.email}. Email delivery unavailable; share privately below.`)
      setEphemeralLinkInfo({
        label: `Single-Use Password Reset Link for ${user.email}`,
        url: `${origin}${json.fallbackResetPath}`,
        expiresAt: json.expiresAt,
      })
    }
  }

  const triggerResendInvite = async (user: StaffRecord) => {
    setErr('')
    setMsg('')
    setEphemeralLinkInfo(null)
    const res = await fetch(`/api/admin/users/${user.id}/resend-invite`, { method: 'POST' })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) {
      setErr(json.error || 'Unable to resend invitation.')
      return
    }
    if (json.emailDelivered) {
      setMsg(`Fresh 48h invitation email dispatched to ${user.email}.`)
    } else if (json.fallbackActivationPath) {
      const origin = typeof window !== 'undefined' ? window.location.origin : ''
      setMsg(`Regenerated 48h invitation link for ${user.email}.`)
      setEphemeralLinkInfo({
        label: `Renewed Activation Link for ${user.email}`,
        url: `${origin}${json.fallbackActivationPath}`,
        expiresAt: json.expiresAt,
      })
    }
  }

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const nowMs = Date.now()
    return users.filter((u) => {
      if (roleFilter !== 'ALL' && u.role !== roleFilter) return false
      const isPending = !u.isActive && Boolean(u.invitedAt) && !u.activatedAt
      const isLocked = Boolean(u.lockedUntil && new Date(u.lockedUntil).getTime() > nowMs)
      if (statusFilter === 'ACTIVE' && !u.isActive) return false
      if (statusFilter === 'PENDING' && !isPending) return false
      if (statusFilter === 'DEACTIVATED' && (u.isActive || isPending)) return false
      if (statusFilter === 'LOCKED' && !isLocked) return false
      if (q && !u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) return false
      return true
    })
  }, [users, searchQuery, roleFilter, statusFilter])

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setMsg('Temporary one-time link copied cleanly to clipboard.')
    } catch {
      setErr('Clipboard copy blocked by browser; please select and copy the link manually.')
    }
  }

  return (
    <div className="space-y-7">
      <div className="border-b border-[#D9D0C3] pb-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
          Super Admin Governance &bull; Invitation Onboarding
        </span>
        <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">
          Staff Users &amp; Account Security
        </h1>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-sm text-xs flex items-center gap-2">
          <CheckCircle2 size={14} className="shrink-0" /> <span>{msg}</span>
        </div>
      )}
      {err && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-sm text-xs flex items-center gap-2">
          <ShieldAlert size={14} className="shrink-0" /> <span>{err}</span>
        </div>
      )}

      {ephemeralLinkInfo && (
        <div className="p-4 bg-[#FAF8F5] border-l-4 border-[#A58C6A] border border-[#D9D0C3] rounded-sm space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-wider font-semibold text-[#222522]">
              {ephemeralLinkInfo.label}
            </span>
            <button
              onClick={() => setEphemeralLinkInfo(null)}
              className="text-[#77766F] hover:text-[#222522]"
              aria-label="Close fallback link notice"
            >
              <X size={14} />
            </button>
          </div>
          <p className="text-[11px] text-[#77766F]">
            Because outbound email is currently unconfigured, share this single-use link directly with the staff member over an encrypted channel. It is shown only once and expires on{' '}
            <span className="font-mono text-[#222522]">
              {new Date(ephemeralLinkInfo.expiresAt).toLocaleString()}
            </span>
            .
          </p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={ephemeralLinkInfo.url}
              className="flex-1 px-3 py-1.5 bg-white border border-[#D9D0C3] rounded-sm text-[11px] font-mono text-[#222522]"
            />
            <button
              type="button"
              onClick={() => copyToClipboard(ephemeralLinkInfo.url)}
              className="px-3 py-1.5 bg-[#222522] text-white text-[11px] font-mono uppercase rounded-sm inline-flex items-center gap-1"
            >
              <Copy size={12} /> Copy
            </button>
          </div>
        </div>
      )}

      {/* Invite Staff Member Form */}
      <form
        onSubmit={handleInviteCreate}
        className="bg-white border border-[#D9D0C3] rounded-sm p-6 space-y-4 shadow-subtle"
      >
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-[#222522]">
            <UserPlus size={14} className="text-[#A58C6A]" />
            <span>Invite Authorized Staff Member</span>
          </div>
          <span className="text-[11px] text-[#77766F]">
            Staff create their own strong password via a single-use activation link (48h expiry).
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Staff Full Name"
            className="px-3 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Staff Email Address"
            className="px-3 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522]"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as 'SUPER_ADMIN' | 'COORDINATOR' | 'DOCTOR')}
            className="px-3 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522]"
          >
            <option value="COORDINATOR">Coordinator (Reception &amp; Triage)</option>
            <option value="DOCTOR">Doctor (Assigned Clinical Care)</option>
            <option value="SUPER_ADMIN">Super Admin (Full Governance)</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={creating}
          className="px-5 py-2.5 bg-[#222522] hover:bg-[#A58C6A] disabled:opacity-60 text-white text-xs font-mono uppercase tracking-wider rounded-sm transition-colors inline-flex items-center gap-2"
        >
          <Mail size={13} />
          <span>{creating ? 'Sending Invitation...' : 'Send Staff Invitation'}</span>
        </button>
      </form>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-white border border-[#D9D0C3] p-4 rounded-sm shadow-subtle">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77766F]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search staff by name or email..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as typeof roleFilter)}
            className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          >
            <option value="ALL">All Roles</option>
            <option value="SUPER_ADMIN">Super Admin</option>
            <option value="COORDINATOR">Coordinator</option>
            <option value="DOCTOR">Doctor</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="PENDING">Pending Activation</option>
            <option value="DEACTIVATED">Deactivated</option>
            <option value="LOCKED">Temporarily Locked</option>
          </select>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Created</th>
                <th className="py-3 px-4">Last Login</th>
                <th className="py-3 px-4">Assigned / Logs</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center font-mono text-[#77766F]">
                    Loading staff directory...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#77766F]">
                    No staff accounts match your current filters.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const isPendingInvite = !u.isActive && Boolean(u.invitedAt) && !u.activatedAt
                  const isLocked = Boolean(u.lockedUntil && new Date(u.lockedUntil).getTime() > Date.now())

                  return (
                    <tr key={u.id} className="hover:bg-[#FAF8F5]">
                      <td className="py-3 px-4">
                        <div className="font-medium text-[#222522]">{u.name}</div>
                        <div className="text-[11px] font-mono text-[#77766F]">{u.email}</div>
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={u.role}
                          onChange={(e) => {
                            const nextRole = e.target.value
                            setPendingConfirm({
                              title: 'Change Staff Role',
                              description: `Change role for ${u.email} to ${nextRole}? Active sessions for this staff member will be revoked immediately.`,
                              confirmLabel: 'Update Role',
                              onConfirm: () =>
                                updateUser(u.id, { role: nextRole }, `Updated role for ${u.email} to ${nextRole}`),
                            })
                          }}
                          className="px-2.5 py-1 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                        >
                          <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                          <option value="COORDINATOR">COORDINATOR</option>
                          <option value="DOCTOR">DOCTOR</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 space-y-1">
                        {isPendingInvite ? (
                          <span className="inline-block px-2 py-0.5 rounded-sm bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-mono uppercase">
                            Pending Invite
                          </span>
                        ) : (
                          <StatusBadge value={u.isActive ? 'CONFIRMED' : 'CANCELLED'} />
                        )}
                        {isLocked && (
                          <span className="block text-[10px] font-mono text-red-700">
                            Locked ({u.failedLoginAttempts} fails)
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-[#77766F] whitespace-nowrap">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-[#77766F] whitespace-nowrap">
                        {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : 'Never'}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-[#77766F]">
                        {u._count.assignedEnquiries + u._count.assignedContacts} assigned &bull;{' '}
                        {u._count.auditLogs} logs
                      </td>
                      <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                        {isLocked && (
                          <button
                            onClick={() => updateUser(u.id, { unlockAccount: true }, `Unlocked ${u.email}`)}
                            className="px-2.5 py-1 border border-amber-300 text-amber-800 rounded-sm text-[10px] font-mono uppercase inline-flex items-center gap-1"
                          >
                            <Unlock size={11} /> Unlock
                          </button>
                        )}
                        {isPendingInvite ? (
                          <button
                            onClick={() => triggerResendInvite(u)}
                            className="px-2.5 py-1 border border-[#D9D0C3] hover:border-[#222522] rounded-sm text-[10px] font-mono uppercase inline-flex items-center gap-1"
                          >
                            <Mail size={11} /> Resend Invite
                          </button>
                        ) : (
                          u.isActive && (
                            <button
                              onClick={() =>
                                setPendingConfirm({
                                  title: 'Send Password Reset Link',
                                  description: `Generate a single-use 1-hour password reset token for ${u.email}?`,
                                  confirmLabel: 'Issue Reset Link',
                                  onConfirm: () => triggerResetLink(u),
                                })
                              }
                              className="px-2.5 py-1 border border-[#D9D0C3] hover:border-[#222522] rounded-sm text-[10px] font-mono uppercase inline-flex items-center gap-1"
                            >
                              <KeyRound size={11} /> Reset Link
                            </button>
                          )
                        )}
                        {!isPendingInvite && (
                          <button
                            onClick={() => {
                              const nextActive = !u.isActive
                              setPendingConfirm({
                                title: nextActive ? 'Activate Staff Account' : 'Deactivate Staff Account',
                                description: nextActive
                                  ? `Restore clinic portal login access for ${u.email}?`
                                  : `Deactivate ${u.email}? This immediately blocks login and revokes all active sessions.`,
                                confirmLabel: nextActive ? 'Activate' : 'Deactivate',
                                danger: !nextActive,
                                onConfirm: () =>
                                  updateUser(
                                    u.id,
                                    { isActive: nextActive },
                                    nextActive ? `Activated ${u.email}` : `Deactivated ${u.email}`
                                  ),
                              })
                            }}
                            className={`px-2.5 py-1 rounded-sm text-[10px] font-mono uppercase border ${
                              u.isActive
                                ? 'border-red-200 text-red-700 hover:bg-red-50'
                                : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                            }`}
                          >
                            {u.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      {pendingConfirm && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#D9D0C3] rounded-sm max-w-md w-full p-6 shadow-elevated space-y-4">
            <h3 className="font-serif text-xl text-[#222522]">{pendingConfirm.title}</h3>
            <p className="text-xs text-[#77766F] leading-relaxed">{pendingConfirm.description}</p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={confirmBusy}
                onClick={() => setPendingConfirm(null)}
                className="px-4 py-2 border border-[#D9D0C3] rounded-sm text-xs font-mono uppercase text-[#222522]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={confirmBusy}
                onClick={async () => {
                  setConfirmBusy(true)
                  try {
                    await pendingConfirm.onConfirm()
                  } finally {
                    setConfirmBusy(false)
                    setPendingConfirm(null)
                  }
                }}
                className={`px-4 py-2 rounded-sm text-xs font-mono uppercase text-white ${
                  pendingConfirm.danger ? 'bg-red-700 hover:bg-red-800' : 'bg-[#222522] hover:bg-[#A58C6A]'
                }`}
              >
                {confirmBusy ? 'Processing...' : pendingConfirm.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
