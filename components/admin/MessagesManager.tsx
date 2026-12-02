'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  Eye,
  EyeOff,
  MessageSquarePlus,
  Clock,
  CheckCircle2,
  Trash2,
  Lock,
} from 'lucide-react'
import { StatusBadge } from './StatusBadge'

const CONTACT_STATUSES = [
  'NEW',
  'PENDING_REVIEW',
  'CONTACTED',
  'FOLLOW_UP_REQUIRED',
  'CLOSED',
  'CANCELLED',
]

interface StaffOption {
  id: string
  name: string
  role: string
}

interface ContactListItem {
  id: string
  referenceCode: string | null
  enquiryType: 'CONFIDENTIAL_QUERY' | 'GENERAL_CONTACT'
  fullName: string
  email: string
  phone: string | null
  subject: string
  message: string
  isEncrypted: boolean
  status: string
  isRead: boolean
  followUpStatus: string
  assignedToId: string | null
  assignedTo: { id: string; name: string; role: string } | null
  createdAt: string
}

interface ContactDetail extends ContactListItem {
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
  }[]
}

export function MessagesManager({
  enquiryType,
  title,
  subtitle,
}: {
  enquiryType: 'CONFIDENTIAL_QUERY' | 'GENERAL_CONTACT'
  title: string
  subtitle: string
}) {
  const searchParams = useSearchParams()
  const initialSelected = searchParams?.get('selected') || ''

  const [items, setItems] = useState<ContactListItem[]>([])
  const [staff, setStaff] = useState<StaffOption[]>([])
  const [currentUserRole, setCurrentUserRole] = useState('COORDINATOR')
  const [readFilter, setReadFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(true)

  const [selectedId, setSelectedId] = useState(initialSelected)
  const [detail, setDetail] = useState<ContactDetail | null>(null)
  const [actionMsg, setActionMsg] = useState('')
  const [actionError, setActionError] = useState('')
  const [noteText, setNoteText] = useState('')
  const [followDate, setFollowDate] = useState('')
  const [followNotes, setFollowNotes] = useState('')

  const loadList = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams({
      enquiryType,
      page: String(page),
      pageSize: '15',
    })
    if (readFilter === 'UNREAD') params.set('isRead', 'false')
    if (readFilter === 'READ') params.set('isRead', 'true')
    if (statusFilter !== 'ALL') params.set('followUpStatus', statusFilter)
    if (searchQuery.trim()) params.set('q', searchQuery.trim())

    try {
      const res = await fetch(`/api/contact?${params.toString()}`)
      const json = await res.json()
      if (res.ok) {
        setItems(json.data || [])
        setTotalPages(json.totalPages || 1)
        setTotalCount(json.count || 0)
      }
    } finally {
      setLoading(false)
    }
  }, [enquiryType, page, readFilter, statusFilter, searchQuery])

  const loadDetail = useCallback(async (id: string) => {
    if (!id) {
      setDetail(null)
      return
    }
    setActionError('')
    const res = await fetch(`/api/contact/${id}`)
    const json = await res.json()
    if (res.ok) {
      setDetail(json.data)
    } else {
      setActionError(json.error || 'Unable to load message')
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

  const patchMessage = async (patch: Record<string, unknown>, feedback: string) => {
    if (!detail) return
    setActionError('')
    setActionMsg('')
    const res = await fetch(`/api/contact/${detail.id}`, {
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
    const res = await fetch('/api/admin/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetType: 'CONTACT',
        targetId: detail.id,
        content: noteText,
        isClinical: false,
      }),
    })
    if (res.ok) {
      setNoteText('')
      setActionMsg('Note saved.')
      await loadDetail(detail.id)
    }
  }

  const handleFollowUp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!detail || !followDate) return
    const res = await fetch('/api/admin/follow-ups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetType: 'CONTACT',
        targetId: detail.id,
        scheduledAt: new Date(followDate).toISOString(),
        contactMethod: 'Email',
        notes: followNotes || null,
        assignedToId: detail.assignedToId || null,
      }),
    })
    if (res.ok) {
      setFollowDate('')
      setFollowNotes('')
      setActionMsg('Follow-up scheduled.')
      await Promise.all([loadDetail(detail.id), loadList()])
    }
  }

  const handleDelete = async () => {
    if (!detail) return
    if (!window.confirm('Archive/delete message under retention policy?')) return
    const res = await fetch(`/api/contact/${detail.id}`, { method: 'DELETE' })
    if (res.ok) {
      setSelectedId('')
      setDetail(null)
      await loadList()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9D0C3] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            {subtitle}
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">{title}</h1>
        </div>
        <span className="text-xs font-mono text-[#77766F]">{totalCount} messages</span>
      </div>

      {/* Filters */}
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
            placeholder="Search sender, email, subject, or reference..."
            className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={readFilter}
            onChange={(e) => {
              setPage(1)
              setReadFilter(e.target.value)
            }}
            className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          >
            <option value="ALL">All (Read &amp; Unread)</option>
            <option value="UNREAD">Unread Only</option>
            <option value="READ">Read Only</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => {
              setPage(1)
              setStatusFilter(e.target.value)
            }}
            className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
          >
            <option value="ALL">All Follow-up Statuses</option>
            {CONTACT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st.replace(/_/g, ' ')}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Ref</th>
                <th className="py-3 px-4">Sender</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4">Read State</th>
                <th className="py-3 px-4">Assigned</th>
                <th className="py-3 px-4">Follow-up</th>
                <th className="py-3 px-4 text-right">Open</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#77766F] font-mono">
                    Loading secure messages...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#77766F]">
                    No messages found for this category.
                  </td>
                </tr>
              ) : (
                items.map((m) => (
                  <tr
                    key={m.id}
                    onClick={() => setSelectedId(m.id)}
                    className={`cursor-pointer hover:bg-[#FAF8F5] ${!m.isRead ? 'font-medium' : ''}`}
                  >
                    <td className="py-3 px-4 font-mono text-[11px] text-[#A58C6A] whitespace-nowrap">
                      {m.referenceCode || m.id.slice(0, 10)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-[#222522]">{m.fullName}</div>
                      <div className="text-[11px] text-[#77766F] font-light">{m.email}</div>
                    </td>
                    <td className="py-3 px-4 max-w-[240px] truncate text-[#222522]">{m.subject}</td>
                    <td className="py-3 px-4 whitespace-nowrap font-mono text-[11px] text-[#77766F]">
                      {new Date(m.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge value={m.isRead ? 'READ' : 'UNREAD'} />
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-[#77766F]">
                      {m.assignedTo ? m.assignedTo.name : 'Unassigned'}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge value={m.followUpStatus} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedId(m.id)
                        }}
                        className="px-2.5 py-1 border border-[#D9D0C3] rounded-sm hover:border-[#222522] text-[11px] font-mono uppercase"
                      >
                        Read
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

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

      {/* Drawer */}
      {selectedId && detail && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto shadow-elevated border-l border-[#D9D0C3]">
            <div className="sticky top-0 bg-[#222522] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A] flex items-center gap-1.5">
                  <Lock size={11} />
                  <span>{detail.referenceCode || detail.id}</span>
                </div>
                <h2 className="text-xl font-serif">{detail.subject}</h2>
              </div>
              <button
                onClick={() => {
                  setSelectedId('')
                  setDetail(null)
                }}
                className="p-1.5 rounded-sm bg-white/10 hover:bg-white/20"
              >
                <X size={16} />
              </button>
            </div>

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

              <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-4 rounded-sm space-y-3">
                <div className="flex flex-wrap justify-between gap-2 border-b border-[#D9D0C3]/60 pb-3">
                  <div>
                    <div className="font-medium text-sm text-[#222522]">{detail.fullName}</div>
                    <div className="text-[#77766F]">
                      {detail.email} {detail.phone ? `• ${detail.phone}` : ''}
                    </div>
                  </div>
                  <div className="text-right font-mono text-[11px] text-[#77766F]">
                    <div>{new Date(detail.createdAt).toLocaleString()}</div>
                    <div>{detail.isEncrypted ? 'AES-256-GCM Protected' : 'Standard Storage'}</div>
                  </div>
                </div>
                <div className="bg-white border border-[#D9D0C3] p-4 rounded-sm text-sm text-[#222522] leading-relaxed whitespace-pre-wrap">
                  {detail.message}
                </div>
              </div>

              {/* Actions */}
              {currentUserRole !== 'DOCTOR' && (
                <div className="bg-white border border-[#D9D0C3] p-4 rounded-sm space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() =>
                        patchMessage(
                          { isRead: !detail.isRead },
                          detail.isRead ? 'Marked as Unread' : 'Marked as Read'
                        )
                      }
                      className="px-3 py-1.5 border border-[#D9D0C3] hover:border-[#222522] rounded-sm font-mono uppercase text-[10px] tracking-wider inline-flex items-center gap-1.5"
                    >
                      {detail.isRead ? <EyeOff size={12} /> : <Eye size={12} />}
                      <span>{detail.isRead ? 'Mark Unread' : 'Mark Read'}</span>
                    </button>

                    {detail.followUpStatus !== 'CLOSED' && (
                      <button
                        onClick={() => patchMessage({ closeEnquiry: true }, 'Enquiry closed')}
                        className="px-3 py-1.5 bg-[#222522] text-white rounded-sm font-mono uppercase text-[10px] tracking-wider"
                      >
                        Close Enquiry
                      </button>
                    )}

                    {currentUserRole === 'SUPER_ADMIN' && (
                      <button
                        onClick={handleDelete}
                        className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-200 rounded-sm font-mono uppercase text-[10px] tracking-wider inline-flex items-center gap-1"
                      >
                        <Trash2 size={12} /> PDPL Delete
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-mono uppercase text-[#77766F] block mb-1">
                        Follow-up Status
                      </label>
                      <select
                        value={detail.followUpStatus}
                        onChange={(e) =>
                          patchMessage({ followUpStatus: e.target.value }, 'Follow-up status updated')
                        }
                        className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                      >
                        {CONTACT_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st.replace(/_/g, ' ')}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-mono uppercase text-[#77766F] block mb-1">
                        Assigned Staff
                      </label>
                      <select
                        value={detail.assignedToId || ''}
                        onChange={(e) =>
                          patchMessage(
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
                  </div>
                </div>
              )}

              {/* Follow-up */}
              <form onSubmit={handleFollowUp} className="bg-white border border-[#D9D0C3] p-4 rounded-sm space-y-3">
                <div className="flex items-center gap-2 font-mono uppercase text-[11px] font-semibold">
                  <Clock size={14} className="text-[#A58C6A]" />
                  <span>Schedule Follow-Up</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="datetime-local"
                    required
                    value={followDate}
                    onChange={(e) => setFollowDate(e.target.value)}
                    className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                  />
                  <input
                    type="text"
                    value={followNotes}
                    onChange={(e) => setFollowNotes(e.target.value)}
                    placeholder="Optional note..."
                    className="px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#A58C6A] text-white text-[11px] font-mono uppercase tracking-wider rounded-sm"
                >
                  Save Follow-Up
                </button>
              </form>

              {/* Notes */}
              <form onSubmit={handleAddNote} className="bg-white border border-[#D9D0C3] p-4 rounded-sm space-y-3">
                <div className="flex items-center gap-2 font-mono uppercase text-[11px] font-semibold">
                  <MessageSquarePlus size={14} className="text-[#A58C6A]" />
                  <span>Internal Staff Notes</span>
                </div>
                <textarea
                  rows={3}
                  required
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Record confidential triage notes..."
                  className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#222522] text-white text-[11px] font-mono uppercase tracking-wider rounded-sm"
                >
                  Add Note
                </button>

                {detail.notes.length > 0 && (
                  <div className="pt-2 space-y-2 border-t border-[#D9D0C3]/60">
                    {detail.notes.map((n) => (
                      <div key={n.id} className="bg-[#FAF8F5] p-3 rounded-sm border border-[#D9D0C3]/60">
                        <div className="flex justify-between text-[10px] font-mono text-[#77766F] mb-1">
                          <span>{n.author?.name || 'Staff'}</span>
                          <span>{new Date(n.createdAt).toLocaleString()}</span>
                        </div>
                        <p className="text-xs text-[#222522] whitespace-pre-wrap">{n.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
