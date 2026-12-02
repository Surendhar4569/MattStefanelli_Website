'use client'

import React, { Suspense, useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search, CheckCircle2, AlertTriangle, Clock } from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'

interface FollowUpItem {
  id: string
  targetType: 'CONSULTATION' | 'CONTACT'
  scheduledAt: string
  completedAt: string | null
  contactMethod: string
  attemptNumber: number
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED'
  outcome: string | null
  notes: string | null
  assignedTo: { id: string; name: string } | null
  enquiry: { id: string; referenceCode: string | null; fullName: string; treatmentName: string } | null
  contactMessage: {
    id: string
    referenceCode: string | null
    fullName: string
    subject: string
    enquiryType: string
  } | null
}

function FollowUpsInner() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const filter = searchParams?.get('filter') || 'upcoming'

  const [items, setItems] = useState<FollowUpItem[]>([])
  const [staff, setStaff] = useState<{ id: string; name: string; role: string }[]>([])
  const [assignedTo, setAssignedTo] = useState('')
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')

  const loadData = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams({ filter })
    if (assignedTo) params.set('assignedTo', assignedTo)
    if (q.trim()) params.set('q', q.trim())
    const res = await fetch(`/api/admin/follow-ups?${params.toString()}`)
    const json = await res.json().catch(() => ({ data: [] }))
    setItems(json.data || [])
    setLoading(false)
  }, [filter, assignedTo, q])

  useEffect(() => {
    fetch('/api/admin/users?mode=assignees')
      .then((r) => r.json())
      .then((d) => setStaff(d.data || []))
      .catch(() => {})
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const markCompleted = async (id: string) => {
    const outcome = window.prompt('Outcome summary (e.g. "Spoke with patient, sending dates"):', 'Contacted patient')
    if (outcome === null) return
    const res = await fetch(`/api/admin/follow-ups/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'COMPLETED', outcome }),
    })
    if (res.ok) {
      setMsg('Follow-up marked completed.')
      await loadData()
    }
  }

  const rescheduleFollowUp = async (id: string) => {
    const newDateStr = window.prompt('Enter new follow-up date & time (YYYY-MM-DD HH:MM):')
    if (!newDateStr) return
    const parsed = new Date(newDateStr)
    if (isNaN(parsed.getTime())) {
      window.alert('Invalid date format. Please use YYYY-MM-DD HH:MM')
      return
    }
    const res = await fetch(`/api/admin/follow-ups/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scheduledAt: parsed.toISOString(), status: 'PENDING' }),
    })
    if (res.ok) {
      setMsg('Next follow-up date updated.')
      await loadData()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9D0C3] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            Patient Outreach Tracking
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5 flex items-center gap-2">
            {filter === 'overdue' ? (
              <AlertTriangle size={24} className="text-amber-700" />
            ) : (
              <Clock size={24} className="text-[#A58C6A]" />
            )}
            <span className="capitalize">{filter} Follow-ups</span>
          </h1>
        </div>

        <div className="flex gap-2 font-mono">
          {(['upcoming', 'overdue', 'completed', 'all'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => router.push(`/admin/follow-ups?filter=${tab}`)}
              className={`px-3 py-1.5 rounded-sm border text-[11px] uppercase tracking-wider ${
                filter === tab
                  ? 'bg-[#222522] text-[#F4F0E8] border-[#222522]'
                  : 'bg-white text-[#222522] border-[#D9D0C3]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-sm text-xs flex items-center gap-2">
          <CheckCircle2 size={14} /> <span>{msg}</span>
        </div>
      )}

      <div className="bg-white border border-[#D9D0C3] p-4 rounded-sm flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77766F]" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by patient name or enquiry reference..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          />
        </div>

        <select
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
        >
          <option value="">All Coordinators / Doctors</option>
          {staff.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.role})
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Target Date</th>
                <th className="py-3 px-4">Patient &amp; Record</th>
                <th className="py-3 px-4">Channel &amp; Attempt</th>
                <th className="py-3 px-4">Assignee</th>
                <th className="py-3 px-4">Notes / Outcome</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center font-mono text-[#77766F]">
                    Loading follow-ups...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#77766F]">
                    No {filter} follow-up tasks found.
                  </td>
                </tr>
              ) : (
                items.map((item) => {
                  const patientName = item.enquiry?.fullName || item.contactMessage?.fullName || 'Patient'
                  const ref = item.enquiry?.referenceCode || item.contactMessage?.referenceCode || ''
                  const context = item.enquiry?.treatmentName || item.contactMessage?.subject || ''
                  const linkHref = item.enquiry
                    ? `/admin/enquiries/consultations?selected=${encodeURIComponent(item.enquiry.id)}`
                    : item.contactMessage
                      ? `/admin/enquiries/${item.contactMessage.enquiryType === 'GENERAL_CONTACT' ? 'contact' : 'confidential'}?selected=${encodeURIComponent(item.contactMessage.id)}`
                      : '/admin/enquiries'

                  return (
                    <tr key={item.id} className="hover:bg-[#FAF8F5]">
                      <td className="py-3 px-4 font-mono text-[11px] whitespace-nowrap">
                        {new Date(item.scheduledAt).toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <Link href={linkHref} className="font-medium text-[#222522] hover:text-[#A58C6A] underline">
                          {patientName}
                        </Link>
                        <div className="text-[11px] text-[#77766F]">
                          {ref} &bull; {context}
                        </div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap font-mono text-[11px]">
                        {item.contactMethod} &bull; Attempt #{item.attemptNumber}
                      </td>
                      <td className="py-3 px-4 text-[#77766F]">{item.assignedTo?.name || 'Unassigned'}</td>
                      <td className="py-3 px-4 max-w-[200px] truncate text-[#77766F]">
                        {item.outcome || item.notes || '—'}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge value={item.status} />
                      </td>
                      <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                        {item.status === 'PENDING' && (
                          <>
                            <button
                              onClick={() => markCompleted(item.id)}
                              className="px-2.5 py-1 bg-[#222522] text-white rounded-sm text-[10px] font-mono uppercase"
                            >
                              Complete
                            </button>
                            <button
                              onClick={() => rescheduleFollowUp(item.id)}
                              className="px-2.5 py-1 border border-[#D9D0C3] rounded-sm text-[10px] font-mono uppercase"
                            >
                              Reschedule
                            </button>
                          </>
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
    </div>
  )
}

export default function AdminFollowUpsPage() {
  return (
    <Suspense fallback={<div className="py-8 text-xs font-mono text-[#77766F]">Loading follow-ups...</div>}>
      <FollowUpsInner />
    </Suspense>
  )
}
