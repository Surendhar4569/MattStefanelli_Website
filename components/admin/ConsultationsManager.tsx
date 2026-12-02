'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search, Phone, Mail, CheckCircle2, XCircle, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'
import { StatusConfirmModal } from '@/components/admin/StatusConfirmModal'

export interface ConsultationRecord {
  id: string
  referenceCode: string | null
  fullName: string
  email: string
  phone: string
  whatsapp: string | null
  country: string
  preferredContactMethod: string
  preferredLanguage: string
  treatmentName: string
  consultationType: string
  preferredDate: string | null
  preferredTime: string | null
  message: string | null
  status: 'NEW' | 'CONTACTED' | 'CLOSED'
  createdAt: string
}

const STATUS_FILTERS: ('ALL' | 'NEW' | 'CONTACTED' | 'CLOSED')[] = [
  'ALL',
  'NEW',
  'CONTACTED',
  'CLOSED',
]

export function ConsultationsManager() {
  const searchParams = useSearchParams()
  const preselectedId = searchParams?.get('selected') || ''

  const [items, setItems] = useState<ConsultationRecord[]>([])
  const [selected, setSelected] = useState<ConsultationRecord | null>(null)
  const [loading, setLoading] = useState(true)
  const [totalCount, setTotalCount] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const [q, setQ] = useState('')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'NEW' | 'CONTACTED' | 'CLOSED'>('ALL')

  const [confirmState, setConfirmState] = useState<{
    record: ConsultationRecord
    nextStatus: 'NEW' | 'CONTACTED' | 'CLOSED'
  } | null>(null)
  const [updating, setUpdating] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const loadList = useCallback(async () => {
    setLoading(true)
    setErrorMsg('')
    try {
      const params = new URLSearchParams()
      if (q.trim()) params.set('q', q.trim())
      if (statusFilter !== 'ALL') params.set('status', statusFilter)
      params.set('page', String(page))
      params.set('pageSize', '20')

      const res = await fetch(`/api/enquiries?${params.toString()}`)
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Failed to load consultation enquiries.')

      const list: ConsultationRecord[] = json.data || []
      setItems(list)
      setTotalCount(json.count || 0)
      setTotalPages(json.totalPages || 1)

      if (preselectedId && !selected) {
        const hit = list.find((item) => item.id === preselectedId)
        if (hit) setSelected(hit)
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load consultation enquiries.')
    } finally {
      setLoading(false)
    }
  }, [q, statusFilter, page, preselectedId, selected])

  useEffect(() => {
    loadList()
  }, [loadList])

  const openDetails = async (item: ConsultationRecord) => {
    setSelected(item)
    const res = await fetch(`/api/enquiries/${item.id}`)
    const json = await res.json().catch(() => ({}))
    if (res.ok && json.data) {
      setSelected(json.data)
    }
  }

  const handleConfirmStatus = async () => {
    if (!confirmState) return
    setUpdating(true)
    setFeedback('')
    setErrorMsg('')
    try {
      const res = await fetch(`/api/enquiries/${confirmState.record.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: confirmState.nextStatus }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Failed to update status.')

      setFeedback(`Updated status to ${confirmState.nextStatus}.`)
      if (selected?.id === confirmState.record.id && json.data) {
        setSelected(json.data)
      }
      setConfirmState(null)
      await loadList()
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update status.')
    } finally {
      setUpdating(false)
    }
  }

  const buildMailtoHref = (item: ConsultationRecord) => {
    const subject = `Dr. Matt Stefanelli Clinic — Consultation Enquiry (${item.referenceCode || item.treatmentName})`
    return `mailto:${item.email}?subject=${encodeURIComponent(subject)}`
  }

  const buildTelHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`

  return (
    <div className="space-y-6">
      <div className="border-b border-[#D9D0C3] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            Patient Requests &bull; Manual Review
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">
            Consultation Enquiries
          </h1>
        </div>
        <span className="text-xs font-mono text-[#77766F]">{totalCount} total enquiries</span>
      </div>

      {feedback && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-sm text-xs">
          {feedback}
        </div>
      )}
      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-sm text-xs">
          {errorMsg}
        </div>
      )}

      {/* Search & Status Filters */}
      <div className="bg-white border border-[#D9D0C3] rounded-sm p-4 shadow-subtle flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77766F]" />
          <input
            type="text"
            value={q}
            onChange={(e) => {
              setPage(1)
              setQ(e.target.value)
            }}
            placeholder="Search by name, email, or phone..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522] focus:outline-none focus:border-[#A58C6A]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              onClick={() => {
                setPage(1)
                setStatusFilter(st)
              }}
              className={`px-3 py-1.5 rounded-sm text-[11px] font-mono uppercase tracking-wider border transition-colors ${
                statusFilter === st
                  ? 'bg-[#222522] text-white border-[#222522]'
                  : 'bg-[#FAF8F5] text-[#222522] border-[#D9D0C3] hover:border-[#A58C6A]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Table */}
        <div
          className={`${
            selected ? 'xl:col-span-7' : 'xl:col-span-12'
          } bg-white border border-[#D9D0C3] rounded-sm shadow-subtle overflow-hidden`}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                  <th className="py-3 px-4">Patient</th>
                  <th className={`py-3 px-4 ${selected ? 'hidden 2xl:table-cell' : ''}`}>Phone</th>
                  <th className="py-3 px-4">Treatment &amp; Preferred Date</th>
                  <th className={`py-3 px-4 ${selected ? 'hidden 2xl:table-cell' : ''}`}>Submitted</th>
                  <th className="py-3 px-4">Status</th>
                  <th className={`py-3 px-4 text-right ${selected ? 'hidden 2xl:table-cell' : ''}`}>
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D9D0C3]/60">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center font-mono text-[#77766F]">
                      Loading consultation requests...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-[#77766F]">
                      No consultation enquiries match your search criteria.
                    </td>
                  </tr>
                ) : (
                  items.map((item) => {
                    const active = selected?.id === item.id
                    return (
                      <tr
                        key={item.id}
                        className={`cursor-pointer transition-colors ${
                          active ? 'bg-[#F4F0E8]' : 'hover:bg-[#FAF8F5]'
                        }`}
                        onClick={() => openDetails(item)}
                      >
                        <td className="py-3 px-4">
                          <div className="font-medium text-[#222522]">{item.fullName}</div>
                          <div className="text-[11px] font-mono text-[#77766F]">{item.email}</div>
                          {selected && (
                            <div className="text-[11px] font-mono text-[#77766F] 2xl:hidden">
                              {item.phone}
                            </div>
                          )}
                        </td>
                        <td
                          className={`py-3 px-4 font-mono text-[11px] text-[#222522] whitespace-nowrap ${
                            selected ? 'hidden 2xl:table-cell' : ''
                          }`}
                        >
                          {item.phone}
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-[#222522] line-clamp-1">{item.treatmentName}</div>
                          <div className="text-[11px] text-[#77766F]">
                            {item.preferredDate || 'Flexible date'}
                          </div>
                        </td>
                        <td
                          className={`py-3 px-4 font-mono text-[11px] text-[#77766F] whitespace-nowrap ${
                            selected ? 'hidden 2xl:table-cell' : ''
                          }`}
                        >
                          {new Date(item.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <StatusBadge value={item.status} />
                        </td>
                        <td
                          className={`py-3 px-4 text-right whitespace-nowrap ${
                            selected ? 'hidden 2xl:table-cell' : ''
                          }`}
                        >
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              openDetails(item)
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#D9D0C3] hover:border-[#222522] rounded-sm text-[10px] font-mono uppercase"
                          >
                            <Eye size={11} /> View
                          </button>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="px-4 py-3 border-t border-[#D9D0C3] bg-[#FAF8F5] flex items-center justify-between text-xs">
              <span className="font-mono text-[11px] text-[#77766F]">
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-2.5 py-1 bg-white border border-[#D9D0C3] disabled:opacity-50 rounded-sm inline-flex items-center gap-1"
                >
                  <ChevronLeft size={12} /> Prev
                </button>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-2.5 py-1 bg-white border border-[#D9D0C3] disabled:opacity-50 rounded-sm inline-flex items-center gap-1"
                >
                  Next <ChevronRight size={12} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Detail Drawer */}
        {selected && (
          <div className="xl:col-span-5 bg-white border border-[#D9D0C3] rounded-sm p-6 shadow-subtle space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-[#D9D0C3] pb-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A] font-semibold">
                  {selected.referenceCode || 'Consultation Request'}
                </span>
                <h2 className="font-serif text-2xl text-[#222522]">{selected.fullName}</h2>
                <div className="pt-1">
                  <StatusBadge value={selected.status} />
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1 text-[#77766F] hover:text-[#222522]"
                aria-label="Close details"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#FAF8F5] p-4 border border-[#D9D0C3] rounded-sm">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#77766F] block">Email</span>
                <span className="font-mono text-[#222522] break-all">{selected.email}</span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-[#77766F] block">Phone</span>
                <span className="font-mono text-[#222522]">{selected.phone}</span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-[#77766F] block">Procedure</span>
                <span className="text-[#222522] font-medium">{selected.treatmentName}</span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-[#77766F] block">
                  Preferred Date
                </span>
                <span className="text-[#222522]">
                  {selected.preferredDate || 'Not specified'}
                  {selected.preferredTime ? ` (${selected.preferredTime})` : ''}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-[#77766F] block">Format</span>
                <span className="text-[#222522]">
                  {selected.consultationType === 'ONLINE_VIDEO'
                    ? 'Online Video Consultation'
                    : 'In-Person (Dubai)'}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-[#77766F] block">
                  Submitted
                </span>
                <span className="font-mono text-[#222522]">
                  {new Date(selected.createdAt).toLocaleString()}
                </span>
              </div>
            </div>

            {selected.message && (
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#77766F] font-semibold block">
                  Patient Message / Additional Notes
                </span>
                <div className="p-4 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522] leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </div>
              </div>
            )}

            {/* Direct Manual Contact Actions */}
            <div className="space-y-2 pt-2 border-t border-[#D9D0C3]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#77766F] block">
                Manual Contact Actions
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={buildTelHref(selected.phone)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#222522] hover:bg-[#A58C6A] text-white rounded-sm text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  <Phone size={13} />
                  <span>Call Patient</span>
                </a>
                <a
                  href={buildMailtoHref(selected)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#222522] hover:bg-[#FAF8F5] text-[#222522] rounded-sm text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  <Mail size={13} />
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            {/* Simple Status Actions */}
            <div className="space-y-2 pt-2 border-t border-[#D9D0C3]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#77766F] block">
                Update Status
              </span>
              <div className="flex flex-wrap gap-2">
                {selected.status !== 'CONTACTED' && (
                  <button
                    type="button"
                    onClick={() => setConfirmState({ record: selected, nextStatus: 'CONTACTED' })}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-sky-50 border border-sky-200 hover:bg-sky-100 text-sky-900 rounded-sm text-xs font-mono uppercase"
                  >
                    <CheckCircle2 size={13} />
                    <span>Mark as Contacted</span>
                  </button>
                )}
                {selected.status !== 'CLOSED' && (
                  <button
                    type="button"
                    onClick={() => setConfirmState({ record: selected, nextStatus: 'CLOSED' })}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-neutral-100 border border-neutral-300 hover:bg-neutral-200 text-neutral-800 rounded-sm text-xs font-mono uppercase"
                  >
                    <XCircle size={13} />
                    <span>Mark as Closed</span>
                  </button>
                )}
                {selected.status === 'CLOSED' && (
                  <button
                    type="button"
                    onClick={() => setConfirmState({ record: selected, nextStatus: 'NEW' })}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-amber-50 border border-amber-200 hover:bg-amber-100 text-amber-900 rounded-sm text-xs font-mono uppercase"
                  >
                    <span>Reopen as New</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <StatusConfirmModal
        open={Boolean(confirmState)}
        title={`Confirm Status Change (${confirmState?.nextStatus || ''})`}
        description={
          confirmState
            ? `Update consultation enquiry from ${confirmState.record.fullName} to "${confirmState.nextStatus}"? Closed enquiries remain archived cleanly for historical reference.`
            : ''
        }
        confirmLabel={`Mark ${confirmState?.nextStatus || ''}`}
        busy={updating}
        onCancel={() => setConfirmState(null)}
        onConfirm={handleConfirmStatus}
      />
    </div>
  )
}
