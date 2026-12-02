'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { Send, RefreshCw, ShieldCheck, AlertTriangle } from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'

interface EmailLog {
  id: string
  notificationType: string
  recipientRole: string
  recipientEmail: string
  subject: string
  status: string
  provider: string
  attempts: number
  errorMessage: string | null
  sentAt: string | null
  createdAt: string
}

interface EmailConfigState {
  provider: string
  apiKeyConfigured: boolean
  clinicEmail: string | null
  emailFrom: string
}

export default function AdminEmailSettingsPage() {
  const [config, setConfig] = useState<EmailConfigState | null>(null)
  const [logs, setLogs] = useState<EmailLog[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')

  const loadData = useCallback(async () => {
    setLoading(true)
    const res = await fetch('/api/admin/email-logs')
    const json = await res.json().catch(() => ({}))
    if (!res.ok) {
      setErr(json.error || 'Restricted to Super Admin.')
    } else {
      setConfig(json.config)
      setLogs(json.data || [])
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const retryLog = async (logId: string) => {
    setMsg('')
    setErr('')
    const res = await fetch('/api/admin/email-logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ logId }),
    })
    const json = await res.json().catch(() => ({}))
    if (res.ok) {
      setMsg(`Retry processed: ${json.result?.status || 'updated'}`)
      await loadData()
    } else {
      setErr(json.error || 'Retry failed')
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[#D9D0C3] pb-4 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            Transactional Notifications &bull; Resend Provider
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">
            Email Configuration &amp; Delivery Logs
          </h1>
        </div>
        <button
          onClick={loadData}
          className="px-3.5 py-2 bg-white border border-[#D9D0C3] rounded-sm text-xs font-mono uppercase inline-flex items-center gap-1.5"
        >
          <RefreshCw size={13} /> Refresh Logs
        </button>
      </div>

      {err && <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-sm">{err}</div>}
      {msg && <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-sm">{msg}</div>}

      {config && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-[#D9D0C3] p-5 rounded-sm space-y-1.5">
            <span className="text-[10px] font-mono uppercase text-[#77766F]">Provider API Key Status</span>
            <div className="flex items-center gap-2 text-sm font-medium">
              {config.apiKeyConfigured ? (
                <>
                  <ShieldCheck size={16} className="text-emerald-700" />
                  <span className="text-emerald-800">EMAIL_API_KEY Configured</span>
                </>
              ) : (
                <>
                  <AlertTriangle size={16} className="text-amber-700" />
                  <span className="text-amber-800">Not Configured (Safe Skip Mode)</span>
                </>
              )}
            </div>
            <p className="text-[11px] text-[#77766F]">Configured solely via environment variables (`EMAIL_API_KEY`).</p>
          </div>

          <div className="bg-white border border-[#D9D0C3] p-5 rounded-sm space-y-1.5">
            <span className="text-[10px] font-mono uppercase text-[#77766F]">Clinic Alert Destination</span>
            <div className="text-sm font-mono text-[#222522] truncate">
              {config.clinicEmail || 'Unset (CLINIC_EMAIL)'}
            </div>
            <p className="text-[11px] text-[#77766F]">Confidential query contents are always redacted from email alerts.</p>
          </div>

          <div className="bg-white border border-[#D9D0C3] p-5 rounded-sm space-y-1.5">
            <span className="text-[10px] font-mono uppercase text-[#77766F]">Sender Address (`EMAIL_FROM`)</span>
            <div className="text-xs font-mono text-[#222522] break-all">{config.emailFrom}</div>
            <p className="text-[11px] text-[#77766F]">Patient acknowledgements include reference codes automatically.</p>
          </div>
        </div>
      )}

      <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Type &amp; Role</th>
                <th className="py-3 px-4">Recipient</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Attempts</th>
                <th className="py-3 px-4">Status / Error</th>
                <th className="py-3 px-4 text-right">Retry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center font-mono text-[#77766F]">
                    Loading notification logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#77766F]">
                    No email delivery records logged yet.
                  </td>
                </tr>
              ) : (
                logs.map((l) => (
                  <tr key={l.id} className="hover:bg-[#FAF8F5]">
                    <td className="py-3 px-4 font-mono text-[11px] whitespace-nowrap text-[#77766F]">
                      {new Date(l.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 font-mono text-[10px]">
                      <div>{l.notificationType}</div>
                      <span className="text-[#77766F]">{l.recipientRole}</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px]">{l.recipientEmail}</td>
                    <td className="py-3 px-4 max-w-[220px] truncate">{l.subject}</td>
                    <td className="py-3 px-4 font-mono">{l.attempts}</td>
                    <td className="py-3 px-4">
                      <StatusBadge value={l.status} />
                      {l.errorMessage && (
                        <div className="text-[10px] text-red-700 mt-1 max-w-[200px] truncate" title={l.errorMessage}>
                          {l.errorMessage}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {l.status !== 'SENT' && (
                        <button
                          onClick={() => retryLog(l.id)}
                          className="px-2.5 py-1 border border-[#D9D0C3] hover:border-[#222522] rounded-sm text-[10px] font-mono uppercase inline-flex items-center gap-1"
                        >
                          <Send size={11} /> Retry
                        </button>
                      )}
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
