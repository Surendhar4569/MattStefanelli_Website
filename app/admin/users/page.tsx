'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { UserPlus, KeyRound, ShieldAlert, CheckCircle2 } from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'

interface StaffRecord {
  id: string
  email: string
  name: string
  role: 'SUPER_ADMIN' | 'COORDINATOR' | 'DOCTOR'
  isActive: boolean
  lastLoginAt: string | null
  failedLoginAttempts: number
  createdAt: string
  _count: {
    assignedEnquiries: number
    assignedContacts: number
    auditLogs: number
  }
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<StaffRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'SUPER_ADMIN' | 'COORDINATOR' | 'DOCTOR'>('COORDINATOR')
  const [creating, setCreating] = useState(false)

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

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr('')
    setMsg('')
    setCreating(true)
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role, isActive: true }),
    })
    const json = await res.json().catch(() => ({}))
    setCreating(false)
    if (!res.ok) {
      setErr(json.error || 'Unable to create user.')
      return
    }
    setName('')
    setEmail('')
    setPassword('')
    setMsg(`Created ${role} account cleanly.`)
    await loadUsers()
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

  const resetPasswordPrompt = (user: StaffRecord) => {
    const newPassword = window.prompt(`Enter new password (min 10 characters) for ${user.email}:`)
    if (!newPassword) return
    if (newPassword.length < 10) {
      setErr('Password must be at least 10 characters.')
      return
    }
    updateUser(user.id, { newPassword }, `Password reset for ${user.email}`)
  }

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D9D0C3] pb-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
          Super Admin Governance &bull; No Public Signup
        </span>
        <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">
          Staff Users &amp; Account Security
        </h1>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-sm text-xs flex items-center gap-2">
          <CheckCircle2 size={14} /> <span>{msg}</span>
        </div>
      )}
      {err && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-sm text-xs flex items-center gap-2">
          <ShieldAlert size={14} /> <span>{err}</span>
        </div>
      )}

      {/* Create User Form */}
      <form
        onSubmit={handleCreate}
        className="bg-white border border-[#D9D0C3] rounded-sm p-6 space-y-4 shadow-subtle"
      >
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-[#222522]">
          <UserPlus size={14} className="text-[#A58C6A]" />
          <span>Create Authorized Staff Account</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Staff Email"
            className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          />
          <input
            type="password"
            required
            minLength={10}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Temp Password (min 10 chars)"
            className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as 'SUPER_ADMIN' | 'COORDINATOR' | 'DOCTOR')}
            className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          >
            <option value="COORDINATOR">Administrator / Coordinator</option>
            <option value="DOCTOR">Doctor</option>
            <option value="SUPER_ADMIN">Super Admin</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={creating}
          className="px-5 py-2.5 bg-[#222522] hover:bg-[#A58C6A] text-white text-xs font-mono uppercase tracking-wider rounded-sm"
        >
          {creating ? 'Creating...' : 'Provision Account'}
        </button>
      </form>

      {/* Staff Table */}
      <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Last Login</th>
                <th className="py-3 px-4">Activity / Assigned</th>
                <th className="py-3 px-4 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center font-mono text-[#77766F]">
                    Loading staff directory...
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className="hover:bg-[#FAF8F5]">
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#222522]">{u.name}</div>
                      <div className="text-[11px] font-mono text-[#77766F]">{u.email}</div>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={u.role}
                        onChange={(e) =>
                          updateUser(u.id, { role: e.target.value }, `Updated role for ${u.email}`)
                        }
                        className="px-2.5 py-1 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                      >
                        <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                        <option value="COORDINATOR">COORDINATOR</option>
                        <option value="DOCTOR">DOCTOR</option>
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge value={u.isActive ? 'CONFIRMED' : 'CANCELLED'} />
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-[#77766F] whitespace-nowrap">
                      {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : 'Never'}
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-[#77766F]">
                      {u._count.assignedEnquiries + u._count.assignedContacts} assigned &bull;{' '}
                      {u._count.auditLogs} logs
                    </td>
                    <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => resetPasswordPrompt(u)}
                        className="px-2.5 py-1 border border-[#D9D0C3] rounded-sm text-[10px] font-mono uppercase inline-flex items-center gap-1"
                      >
                        <KeyRound size={11} /> Reset Password
                      </button>
                      <button
                        onClick={() =>
                          updateUser(
                            u.id,
                            { isActive: !u.isActive },
                            u.isActive ? `Deactivated ${u.email}` : `Activated ${u.email}`
                          )
                        }
                        className={`px-2.5 py-1 rounded-sm text-[10px] font-mono uppercase border ${
                          u.isActive
                            ? 'border-red-200 text-red-700 hover:bg-red-50'
                            : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                        }`}
                      >
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
