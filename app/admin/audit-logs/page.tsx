'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { FileText } from 'lucide-react'

interface AuditEntry {
  id: string
  action: string
  entity: string
  entityId: string
  details: string | null
  ipAddress: string | null
  createdAt: string
  user: { name: string; email: string; role: string } | null
}

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<AuditEntry[]>([])
  const [entityFilter, setEntityFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  const loadLogs = useCallback(async () => {
    setLoading(true)
    const res = await fetch(`/api/admin/audit-logs?entity=${entityFilter}`)
    const json = await res.json().catch(() => ({}))
    if (!res.ok) setErr(json.error || 'Restricted to Super Admin.')
    else setLogs(json.data || [])
    setLoading(false)
  }, [entityFilter])

  useEffect(() => {
    loadLogs()
  }, [loadLogs])

  return (
    <div className="space-y-6">
      <div className="border-b border-[#D9D0C3] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            Compliance &amp; Accountability Trail
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5 flex items-center gap-2">
            <FileText size={24} className="text-[#A58C6A]" />
            <span>Security Audit Logs</span>
          </h1>
        </div>
        <select
          value={entityFilter}
          onChange={(e) => setEntityFilter(e.target.value)}
          className="px-3 py-2 bg-white border border-[#D9D0C3] rounded-sm text-xs"
        >
          <option value="ALL">All Entities</option>
          <option value="AdminUser">AdminUser</option>
          <option value="AppointmentEnquiry">AppointmentEnquiry</option>
          <option value="ContactMessage">ContactMessage</option>
          <option value="FollowUp">FollowUp</option>
          <option value="ConsultationAppointment">ConsultationAppointment</option>
          <option value="EmailNotificationLog">EmailNotificationLog</option>
        </select>
      </div>

      {err && <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-sm">{err}</div>}

      <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Entity &amp; ID</th>
                <th className="py-3 px-4">Details</th>
                <th className="py-3 px-4">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center font-mono text-[#77766F]">
                    Loading security logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#77766F]">
                    No audit entries logged yet.
                  </td>
                </tr>
              ) : (
                logs.map((l) => (
                  <tr key={l.id} className="hover:bg-[#FAF8F5]">
                    <td className="py-3 px-4 font-mono text-[11px] whitespace-nowrap text-[#77766F]">
                      {new Date(l.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      {l.user ? (
                        <div>
                          <div className="font-medium text-[#222522]">{l.user.name}</div>
                          <div className="text-[10px] font-mono text-[#77766F]">{l.user.role}</div>
                        </div>
                      ) : (
                        <span className="font-mono text-[11px] text-[#77766F]">System / Anonymous</span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] font-semibold text-[#222522]">
                      {l.action}
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-[#77766F]">
                      {l.entity} &bull; {l.entityId.slice(0, 12)}
                    </td>
                    <td className="py-3 px-4 max-w-[280px] truncate text-[#222522]">{l.details || '—'}</td>
                    <td className="py-3 px-4 font-mono text-[11px] text-[#77766F]">{l.ipAddress || '—'}</td>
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
