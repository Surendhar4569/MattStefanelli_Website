'use client'

import React, { useEffect, useState } from 'react'
import { Shield, CheckCircle2 } from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'

interface RoleItem {
  id: string
  name: string
  label: string
  description: string | null
  _count: { users: number }
  permissions: { permission: { code: string; label: string; category: string } }[]
}

export default function AdminRolesPage() {
  const [roles, setRoles] = useState<RoleItem[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/roles')
      .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
      .then(({ ok, d }) => {
        if (!ok) setError(d.error || 'Restricted to Super Admin accounts.')
        else setRoles(d.roles || [])
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div className="border-b border-[#D9D0C3] pb-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
          Server-Side Authorization Matrix
        </span>
        <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">
          Roles &amp; Permissions
        </h1>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-sm text-xs">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-8 text-xs font-mono text-[#77766F]">Loading RBAC matrix...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {roles.map((r) => (
            <div key={r.id} className="bg-white border border-[#D9D0C3] rounded-sm p-6 space-y-4 shadow-subtle">
              <div className="flex items-start justify-between gap-2 border-b border-[#D9D0C3]/60 pb-3">
                <div>
                  <StatusBadge value={r.name} />
                  <h2 className="text-xl font-serif text-[#222522] mt-2">{r.label}</h2>
                </div>
                <span className="text-xs font-mono text-[#77766F]">{r._count.users} users</span>
              </div>
              <p className="text-xs text-[#77766F] font-light leading-relaxed">{r.description}</p>
              <div className="space-y-1.5 pt-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#A58C6A] font-semibold flex items-center gap-1.5">
                  <Shield size={12} /> Granted Capabilities ({r.permissions.length})
                </div>
                <ul className="space-y-1.5 pt-1">
                  {r.permissions.map((rp) => (
                    <li key={rp.permission.code} className="flex items-center gap-2 text-xs text-[#222522]">
                      <CheckCircle2 size={13} className="text-[#A58C6A] shrink-0" />
                      <span>{rp.permission.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
