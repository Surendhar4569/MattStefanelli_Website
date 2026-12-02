'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search, ArrowRight } from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'

interface UnifiedRow {
  id: string
  kind: 'CONSULTATION' | 'CONFIDENTIAL_QUERY' | 'GENERAL_CONTACT'
  referenceCode: string
  fullName: string
  email: string
  summary: string
  status: string
  assignee: string | null
  createdAt: string
  href: string
}

export default function AllEnquiriesPage() {
  const [rows, setRows] = useState<UnifiedRow[]>([])
  const [query, setQuery] = useState('')
  const [kindFilter, setKindFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    Promise.all([
      fetch('/api/enquiries?pageSize=50').then((r) => (r.ok ? r.json() : { data: [] })),
      fetch('/api/contact?pageSize=50').then((r) => (r.ok ? r.json() : { data: [] })),
    ])
      .then(([enqRes, msgRes]) => {
        const mappedConsults: UnifiedRow[] = (enqRes.data || []).map(
          (e: {
            id: string
            referenceCode: string | null
            fullName: string
            email: string
            treatmentName: string
            status: string
            assignedTo?: { name: string } | null
            createdAt: string
          }) => ({
            id: e.id,
            kind: 'CONSULTATION',
            referenceCode: e.referenceCode || e.id.slice(0, 10),
            fullName: e.fullName,
            email: e.email,
            summary: e.treatmentName,
            status: e.status,
            assignee: e.assignedTo?.name || null,
            createdAt: e.createdAt,
            href: `/admin/enquiries/consultations?selected=${encodeURIComponent(e.id)}`,
          })
        )
        const mappedMsgs: UnifiedRow[] = (msgRes.data || []).map(
          (m: {
            id: string
            enquiryType: 'CONFIDENTIAL_QUERY' | 'GENERAL_CONTACT'
            referenceCode: string | null
            fullName: string
            email: string
            subject: string
            followUpStatus: string
            assignedTo?: { name: string } | null
            createdAt: string
          }) => ({
            id: m.id,
            kind: m.enquiryType,
            referenceCode: m.referenceCode || m.id.slice(0, 10),
            fullName: m.fullName,
            email: m.email,
            summary: m.subject,
            status: m.followUpStatus,
            assignee: m.assignedTo?.name || null,
            createdAt: m.createdAt,
            href: `/admin/enquiries/${m.enquiryType === 'GENERAL_CONTACT' ? 'contact' : 'confidential'}?selected=${encodeURIComponent(m.id)}`,
          })
        )
        const combined = [...mappedConsults, ...mappedMsgs].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        setRows(combined)
      })
      .finally(() => setLoading(false))
  }, [])

  const filtered = rows.filter((r) => {
    if (kindFilter !== 'ALL' && r.kind !== kindFilter) return false
    if (query.trim()) {
      const q = query.toLowerCase()
      return (
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.referenceCode.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q)
      )
    }
    return true
  })

  return (
    <div className="space-y-6">
      <div className="border-b border-[#D9D0C3] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            Unified Queue
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">All Enquiries</h1>
        </div>
        <span className="text-xs font-mono text-[#77766F]">{filtered.length} records displayed</span>
      </div>

      <div className="bg-white border border-[#D9D0C3] p-4 rounded-sm flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77766F]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter unified inbox..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          />
        </div>
        <select
          value={kindFilter}
          onChange={(e) => setKindFilter(e.target.value)}
          className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
        >
          <option value="ALL">All Types</option>
          <option value="CONSULTATION">Consultation Requests</option>
          <option value="CONFIDENTIAL_QUERY">Confidential Queries</option>
          <option value="GENERAL_CONTACT">General Contact</option>
        </select>
      </div>

      <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Ref</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Patient / Sender</th>
                <th className="py-3 px-4">Treatment / Subject</th>
                <th className="py-3 px-4">Assignee</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center font-mono text-[#77766F]">
                    Loading unified queue...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#77766F]">
                    No enquiries matched.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={`${r.kind}-${r.id}`} className="hover:bg-[#FAF8F5]">
                    <td className="py-3 px-4 font-mono text-[11px] text-[#A58C6A] whitespace-nowrap">
                      {r.referenceCode}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap font-mono text-[10px] text-[#77766F]">
                      {r.kind.replace(/_/g, ' ')}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#222522]">{r.fullName}</div>
                      <div className="text-[11px] text-[#77766F]">{r.email}</div>
                    </td>
                    <td className="py-3 px-4 max-w-[220px] truncate">{r.summary}</td>
                    <td className="py-3 px-4 text-[#77766F]">{r.assignee || 'Unassigned'}</td>
                    <td className="py-3 px-4">
                      <StatusBadge value={r.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={r.href}
                        className="inline-flex items-center gap-1 text-[11px] font-mono uppercase text-[#222522] hover:text-[#A58C6A] font-semibold"
                      >
                        <span>Open</span>
                        <ArrowRight size={12} />
                      </Link>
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
