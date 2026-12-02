'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  CalendarPlus,
  MessageSquarePlus,
  Clock,
  CheckCircle2,
  Trash2,
} from 'lucide-react'
import { StatusBadge } from './StatusBadge'

const STATUS_OPTIONS = [
  'NEW',
  'PENDING_REVIEW',
  'CONTACTED',
  'FOLLOW_UP_REQUIRED',
  'CONSULTATION_SCHEDULED',
  'CONSULTATION_COMPLETED',
  'CLOSED',
  'CANCELLED',
]

interface StaffOption {
  id: string
  name: string
  role: string
}

interface ConsultationListItem {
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
  consentAgreed: boolean
  consentTimestamp: string | null
  status: string
  coordinatorNotes: string | null
  assignedToId: string | null
  assignedTo: { id: string; name: string; role: string } | null
  nextFollowUpAt: string | null
  createdAt: string
}

interface ConsultationDetail extends ConsultationListItem {
  notes: {
    id: string
    content: string
    isClinical: boolean
    createdAt: string
    author: { name: string; role: string } | null
  }[]
  followUps: {
    id: string
    scheduledAt: string
    status: string
    contactMethod: string
    attemptNumber: number
    outcome: string | null
    notes: string | null
    assignedTo: { name: string } | null
  }[]
  appointments: {
    id: string
    scheduledStart: string
    consultationFormat: string
    location: string
    verifiedBooked: boolean
    bookingReference: string | null
    status: string
    doctor: { name: string } | null
  }[]
  assignments: {
    id: string
    createdAt: string
    assignedTo: { name: string }
    assignedBy: { name: string } | null
  }[]
}

export function ConsultationsManager() {
  const searchParams = useSearchParams()
  const initialSelected = searchParams?.get('selected') || ''
  const initialStatus = searchParams?.get('status') || 'ALL'

  const [items, setItems] = useState<ConsultationListItem[]>([])
  const [staff, setStaff] = useState<StaffOption[]>([])
  const [currentUserRole, setCurrentUserRole] = useState<string>('COORDINATOR')
  const [statusFilter, setStatusFilter] = useState(initialStatus)
  const [assigneeFilter, setAssigneeFilter] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(true)

  const [selectedId, setSelectedId] = useState<string>(initialSelected)
  const [detail, setDetail] = useState<ConsultationDetail | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [actionMsg, setActionMsg] = useState('')
  const [actionError, setActionError] = useState('')

  // Sub-forms inside detail drawer
  const [noteText, setNoteText] = useState('')
  const [isClinicalNote, setIsClinicalNote] = useState(false)
  const [followDate, setFollowDate] = useState('')
  const [followMethod, setFollowMethod] = useState('WhatsApp')
  const [followNotes, setFollowNotes] = useState('')
  const [slotStart, setSlotStart] = useState('')
  const [slotFormat, setSlotFormat] = useState<'IN_PERSON_DUBAI' | 'ONLINE_VIDEO'>('IN_PERSON_DUBAI')
  const [slotVerified, setSlotVerified] = useState(false)
  const [slotRef, setSlotRef] = useState('')

  const loadList = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams({
      page: String(page),
      pageSize: '15',
    })
    if (statusFilter && statusFilter !== 'ALL') params.set('status', statusFilter)
    if (assigneeFilter) params.set('assignedTo', assigneeFilter)
    if (searchQuery.trim()) params.set('q', searchQuery.trim())

    try {
      const res = await fetch(`/api/enquiries?${params.toString()}`)
      const json = await res.json()
      if (res.ok) {
        setItems(json.data || [])
        setTotalPages(json.totalPages || 1)
        setTotalCount(json.count || 0)
      }
    } finally {
      setLoading(false)
    }
  }, [page, statusFilter, assigneeFilter, searchQuery])

  const loadDetail = useCallback(async (id: string) => {
    if (!id) {
      setDetail(null)
      return
    }
    setDetailLoading(true)
    setActionError('')
    try {
      const res = await fetch(`/api/enquiries/${id}`)
      const json = await res.json()
      if (res.ok) {
        setDetail(json.data)
      } else {
        setActionError(json.error || 'Unable to load details')
      }
    } finally {
      setDetailLoading(false)
    }
  }, [])

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((d) => {
        if (d.user?.role) setCurrentUserRole(d.user.role)
      })
      .catch(() => {})
    fetch('/api/admin/users?mode=assignees')
      .then((r) => r.json())
      .then((d) => {
        if (d.data) setStaff(d.data)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    loadList()
  }, [loadList])

  useEffect(() => {
    if (selectedId) loadDetail(selectedId)
  }, [selectedId, loadDetail])

  const updateEnquiryField = async (patch: Record<string, unknown>, feedback: string) => {
    if (!detail) return
    setActionError('')
    setActionMsg('')
    const res = await fetch(`/api/enquiries/${detail.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    })
    const json = await res.json()
    if (!res.ok) {
      setActionError(json.error || 'Update failed')
      return
    }
    setActionMsg(feedback)
    await Promise.all([loadDetail(detail.id), loadList()])
  }

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!detail || !noteText.trim()) return
    setActionError('')
    const res = await fetch('/api/admin/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetType: 'CONSULTATION',
        targetId: detail.id,
        content: noteText,
        isClinical: isClinicalNote,
      }),
    })
    const json = await res.json()
    if (!res.ok) {
      setActionError(json.error || 'Failed to save note')
      return
    }
    setNoteText('')
    setActionMsg('Note saved to enquiry timeline.')
    await loadDetail(detail.id)
  }

  const handleScheduleFollowUp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!detail || !followDate) return
    setActionError('')
    const res = await fetch('/api/admin/follow-ups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetType: 'CONSULTATION',
        targetId: detail.id,
        scheduledAt: new Date(followDate).toISOString(),
        contactMethod: followMethod,
        notes: followNotes || null,
        assignedToId: detail.assignedToId || null,
      }),
    })
    const json = await res.json()
    if (!res.ok) {
      setActionError(json.error || 'Failed to create follow-up')
      return
    }
    setFollowDate('')
    setFollowNotes('')
    setActionMsg('Follow-up scheduled.')
    await Promise.all([loadDetail(detail.id), loadList()])
  }

  const handleScheduleAppointment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!detail || !slotStart) return
    setActionError('')
    const res = await fetch('/api/admin/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        enquiryId: detail.id,
        scheduledStart: new Date(slotStart).toISOString(),
        consultationFormat: slotFormat,
        verifiedBooked: slotVerified,
        bookingReference: slotRef || null,
        status: slotVerified && slotRef ? 'CONFIRMED' : 'PROPOSED',
      }),
    })
    const json = await res.json()
    if (!res.ok) {
      setActionError(json.error || 'Failed to save consultation slot')
      return
    }
    setSlotStart('')
    setSlotVerified(false)
    setSlotRef('')
    setActionMsg(
      slotVerified ? 'Verified consultation slot confirmed.' : 'Proposed consultation slot saved (unconfirmed).'
    )
    await Promise.all([loadDetail(detail.id), loadList()])
  }

  const handleDeleteEnquiry = async () => {
    if (!detail) return
    if (!window.confirm(`Archive/delete enquiry ${detail.referenceCode || detail.id} under PDPL retention policy?`)) return
    const res = await fetch(`/api/enquiries/${detail.id}`, { method: 'DELETE' })
    if (res.ok) {
      setSelectedId('')
      setDetail(null)
      await loadList()
    } else {
      const json = await res.json().catch(() => ({}))
      setActionError(json.error || 'Delete not permitted')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9D0C3] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            Enquiry Management &bull; POST /api/enquiries
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">
            Consultation Requests
          </h1>
        </div>
        <span className="text-xs font-mono text-[#77766F]">{totalCount} total records</span>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-[#D9D0C3] p-4 rounded-sm flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77766F]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setPage(1)
              setSearchQuery(e.target.value)
            }}
            placeholder="Search by patient name, email, phone, treatment, or reference..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522] focus:outline-none focus:border-[#A58C6A]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={statusFilter}
            onChange={(e) => {
              setPage(1)
              setStatusFilter(e.target.value)
            }}
            className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522]"
          >
            <option value="ALL">All Statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st.replace(/_/g, ' ')}
              </option>
            ))}
          </select>

          {currentUserRole !== 'DOCTOR' && (
            <select
              value={assigneeFilter}
              onChange={(e) => {
                setPage(1)
                setAssigneeFilter(e.target.value)
              }}
              className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522]"
            >
              <option value="">All Staff Assignees</option>
              <option value="UNASSIGNED">Unassigned Only</option>
              {staff.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.role})
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Consultations Table */}
      <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Reference</th>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-4">Treatment</th>
                <th className="py-3 px-4">Preferred Date</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4">Assigned To</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#77766F] font-mono">
                    Loading consultation enquiries...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#77766F]">
                    No consultation enquiries match your filters.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`cursor-pointer hover:bg-[#FAF8F5] transition-colors ${
                      selectedId === item.id ? 'bg-[#F4F0E8]/70' : ''
                    }`}
                  >
                    <td className="py-3 px-4 font-mono text-[11px] text-[#A58C6A] font-semibold whitespace-nowrap">
                      {item.referenceCode || item.id.slice(0, 10)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#222522]">{item.fullName}</div>
                      <div className="text-[11px] text-[#77766F]">{item.email} &bull; {item.phone}</div>
                    </td>
                    <td className="py-3 px-4 max-w-[200px]">
                      <div className="truncate text-[#222522]">{item.treatmentName}</div>
                      <div className="text-[10px] font-mono text-[#77766F]">
                        {item.consultationType === 'ONLINE_VIDEO' ? 'Online Video' : 'In-Person Dubai'}
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-[#77766F]">
                      {item.preferredDate || 'Flexible'}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-[#77766F] font-mono text-[11px]">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {item.assignedTo ? (
                        <span className="text-[#222522]">{item.assignedTo.name}</span>
                      ) : (
                        <span className="text-[#77766F] italic">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge value={item.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedId(item.id)
                        }}
                        className="px-2.5 py-1 border border-[#D9D0C3] rounded-sm hover:border-[#222522] text-[11px] font-mono uppercase tracking-wider text-[#222522]"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 bg-[#FAF8F5] border-t border-[#D9D0C3] flex items-center justify-between text-xs text-[#77766F]">
          <span className="font-mono">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="p-1.5 bg-white border border-[#D9D0C3] rounded-sm disabled:opacity-40"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="p-1.5 bg-white border border-[#D9D0C3] rounded-sm disabled:opacity-40"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Detail Drawer */}
      {selectedId && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto shadow-elevated border-l border-[#D9D0C3] flex flex-col">
            <div className="sticky top-0 bg-[#222522] text-[#F4F0E8] px-6 py-4 flex items-center justify-between z-10">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A]">
                  {detail?.referenceCode || selectedId}
                </div>
                <h2 className="text-xl font-serif text-white">
                  {detail ? detail.fullName : 'Loading Enquiry...'}
                </h2>
              </div>
              <button
                onClick={() => {
                  setSelectedId('')
                  setDetail(null)
                }}
                className="p-1.5 rounded-sm bg-white/10 hover:bg-white/20 text-white"
              >
                <X size={16} />
              </button>
            </div>

            {detailLoading || !detail ? (
              <div className="p-8 text-xs font-mono text-[#77766F]">Loading details...</div>
            ) : (
              <div className="p-6 space-y-6 text-xs">
                {actionMsg && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-sm flex items-center gap-2">
                    <CheckCircle2 size={14} />
                    <span>{actionMsg}</span>
                  </div>
                )}
                {actionError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-sm">
                    {actionError}
                  </div>
                )}

                {/* Patient Summary */}
                <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-4 rounded-sm grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-[#77766F] block font-mono text-[10px] uppercase">Email / Phone</span>
                    <span className="font-medium text-[#222522] block">{detail.email}</span>
                    <span className="text-[#222522]">{detail.phone} {detail.whatsapp ? `(WA: ${detail.whatsapp})` : ''}</span>
                  </div>
                  <div>
                    <span className="text-[#77766F] block font-mono text-[10px] uppercase">Preferences</span>
                    <span className="text-[#222522] block">
                      {detail.preferredContactMethod} &bull; {detail.preferredLanguage.toUpperCase()} &bull; {detail.country}
                    </span>
                    <span className="text-[#77766F]">
                      Submitted: {new Date(detail.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <div className="sm:col-span-2 pt-2 border-t border-[#D9D0C3]/60">
                    <span className="text-[#77766F] block font-mono text-[10px] uppercase">Treatment &amp; Schedule Request</span>
                    <strong className="text-sm text-[#222522] font-serif">{detail.treatmentName}</strong>
                    <div className="text-[#77766F]">
                      {detail.consultationType === 'ONLINE_VIDEO' ? 'Online Video' : 'In-Person Dubai'} &bull; Date:{' '}
                      {detail.preferredDate || 'Flexible'} ({detail.preferredTime || 'Any'})
                    </div>
                  </div>
                  {detail.message && (
                    <div className="sm:col-span-2 pt-2 border-t border-[#D9D0C3]/60">
                      <span className="text-[#77766F] block font-mono text-[10px] uppercase mb-1">
                        Patient Context Note
                      </span>
                      <p className="text-[#222522] bg-white p-3 border border-[#D9D0C3] rounded-sm whitespace-pre-wrap">
                        {detail.message}
                      </p>
                    </div>
                  )}
                  <div className="sm:col-span-2 text-[11px] font-mono text-[#77766F]">
                    PDPL Consent: {detail.consentAgreed ? 'Confirmed' : 'Pending'}{' '}
                    {detail.consentTimestamp ? `(${new Date(detail.consentTimestamp).toLocaleString()})` : ''}
                  </div>
                </div>

                {/* Status & Assignee Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white border border-[#D9D0C3] p-4 rounded-sm">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-[#77766F] font-semibold">
                      Lifecycle Status
                    </label>
                    <select
                      value={detail.status}
                      onChange={(e) =>
                        updateEnquiryField({ status: e.target.value }, `Status updated to ${e.target.value}`)
                      }
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st.replace(/_/g, ' ')}
                        </option>
                      ))}
                    </select>
                  </div>

                  {currentUserRole !== 'DOCTOR' && (
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#77766F] font-semibold">
                        Assigned Staff
                      </label>
                      <select
                        value={detail.assignedToId || ''}
                        onChange={(e) =>
                          updateEnquiryField(
                            { assignedToId: e.target.value || null },
                            'Staff assignment updated'
                          )
                        }
                        className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                      >
                        <option value="">Unassigned</option>
                        {staff.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({s.role})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="sm:col-span-2 flex flex-wrap gap-2 pt-2">
                    {detail.status !== 'CLOSED' && currentUserRole !== 'DOCTOR' && (
                      <button
                        onClick={() => updateEnquiryField({ closeEnquiry: true }, 'Enquiry closed')}
                        className="px-3 py-1.5 bg-[#222522] text-[#F4F0E8] rounded-sm font-mono uppercase text-[10px] tracking-wider"
                      >
                        Close Enquiry
                      </button>
                    )}
                    {currentUserRole === 'SUPER_ADMIN' && (
                      <button
                        onClick={handleDeleteEnquiry}
                        className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-200 rounded-sm font-mono uppercase text-[10px] tracking-wider inline-flex items-center gap-1"
                      >
                        <Trash2 size={12} /> PDPL Archive/Delete
                      </button>
                    )}
                  </div>
                </div>

                {/* Verified Consultation Scheduling Box */}
                <form onSubmit={handleScheduleAppointment} className="bg-white border border-[#D9D0C3] p-4 rounded-sm space-y-3">
                  <div className="flex items-center gap-2 font-mono uppercase text-[11px] font-semibold text-[#222522]">
                    <CalendarPlus size={14} className="text-[#A58C6A]" />
                    <span>Schedule / Verify Clinic Consultation Slot</span>
                  </div>
                  <p className="text-[11px] text-[#77766F]">
                    Marking a slot <strong>Confirmed</strong> requires explicit clinic booking verification &amp; reference number.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="datetime-local"
                      required
                      value={slotStart}
                      onChange={(e) => setSlotStart(e.target.value)}
                      className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                    />
                    <select
                      value={slotFormat}
                      onChange={(e) =>
                        setSlotFormat(e.target.value as 'IN_PERSON_DUBAI' | 'ONLINE_VIDEO')
                      }
                      className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                    >
                      <option value="IN_PERSON_DUBAI">In-Person (FMC Dubai)</option>
                      <option value="ONLINE_VIDEO">Online Video</option>
                    </select>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={slotVerified}
                        onChange={(e) => setSlotVerified(e.target.checked)}
                      />
                      <span>Verified booked with clinic diary</span>
                    </label>
                    <input
                      type="text"
                      value={slotRef}
                      onChange={(e) => setSlotRef(e.target.value)}
                      placeholder="Booking Reference (required if verified)"
                      className="flex-1 w-full px-3 py-1.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#222522] hover:bg-[#A58C6A] text-white text-[11px] font-mono uppercase tracking-wider rounded-sm"
                  >
                    Save Consultation Slot
                  </button>
                  {detail.appointments.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      {detail.appointments.map((a) => (
                        <div key={a.id} className="text-[11px] bg-[#FAF8F5] p-2 rounded-sm border border-[#D9D0C3]/60 flex justify-between items-center">
                          <span>
                            {new Date(a.scheduledStart).toLocaleString()} &bull; {a.consultationFormat}{' '}
                            {a.bookingReference ? `(${a.bookingReference})` : ''}
                          </span>
                          <StatusBadge value={a.status} />
                        </div>
                      ))}
                    </div>
                  )}
                </form>

                {/* Follow-Up Scheduler */}
                <form onSubmit={handleScheduleFollowUp} className="bg-white border border-[#D9D0C3] p-4 rounded-sm space-y-3">
                  <div className="flex items-center gap-2 font-mono uppercase text-[11px] font-semibold text-[#222522]">
                    <Clock size={14} className="text-[#A58C6A]" />
                    <span>Schedule Follow-Up &amp; Record Contact Attempt</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="datetime-local"
                      required
                      value={followDate}
                      onChange={(e) => setFollowDate(e.target.value)}
                      className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                    />
                    <select
                      value={followMethod}
                      onChange={(e) => setFollowMethod(e.target.value)}
                      className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Email">Email</option>
                      <option value="Phone">Phone</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={followNotes}
                    onChange={(e) => setFollowNotes(e.target.value)}
                    placeholder="Follow-up task notes..."
                    className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#A58C6A] hover:bg-[#8E7454] text-white text-[11px] font-mono uppercase tracking-wider rounded-sm"
                  >
                    Create Follow-Up Reminder
                  </button>
                  {detail.followUps.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      {detail.followUps.map((f) => (
                        <div key={f.id} className="text-[11px] bg-[#FAF8F5] p-2 rounded-sm border border-[#D9D0C3]/60 flex justify-between items-center">
                          <span>
                            Attempt #{f.attemptNumber} &bull; {new Date(f.scheduledAt).toLocaleString()} ({f.contactMethod})
                          </span>
                          <StatusBadge value={f.status} />
                        </div>
                      ))}
                    </div>
                  )}
                </form>

                {/* Notes & History */}
                <form onSubmit={handleAddNote} className="bg-white border border-[#D9D0C3] p-4 rounded-sm space-y-3">
                  <div className="flex items-center gap-2 font-mono uppercase text-[11px] font-semibold text-[#222522]">
                    <MessageSquarePlus size={14} className="text-[#A58C6A]" />
                    <span>Internal &amp; Clinical Notes</span>
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add coordinator coordination update or clinical review comment..."
                    className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                  />
                  {(currentUserRole === 'DOCTOR' || currentUserRole === 'SUPER_ADMIN') && (
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isClinicalNote}
                        onChange={(e) => setIsClinicalNote(e.target.checked)}
                      />
                      <span>Mark as Clinical Review Note (Doctor / Super Admin)</span>
                    </label>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#222522] text-white text-[11px] font-mono uppercase tracking-wider rounded-sm"
                  >
                    Save Note
                  </button>

                  {detail.notes.length > 0 && (
                    <div className="pt-3 space-y-2 border-t border-[#D9D0C3]/60">
                      {detail.notes.map((n) => (
                        <div key={n.id} className="bg-[#FAF8F5] p-3 rounded-sm border border-[#D9D0C3]/60 space-y-1">
                          <div className="flex justify-between text-[10px] font-mono text-[#77766F]">
                            <span>
                              {n.author?.name || 'Staff'} &bull;{' '}
                              {n.isClinical ? 'CLINICAL NOTE' : 'INTERNAL NOTE'}
                            </span>
                            <span>{new Date(n.createdAt).toLocaleString()}</span>
                          </div>
                          <p className="text-xs text-[#222522] whitespace-pre-wrap">{n.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
