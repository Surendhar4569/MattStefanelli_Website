'use client'

import React, { Suspense, useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import { CheckCircle2, ShieldAlert } from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'

interface SlotRow {
  id: string
  scheduledStart: string
  consultationFormat: string
  location: string
  verifiedBooked: boolean
  bookingReference: string | null
  status: string
  doctor: { name: string } | null
  enquiry: {
    id: string
    referenceCode: string | null
    fullName: string
    phone: string
    treatmentName: string
  }
}

function ConsultationsViewInner() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const view = searchParams?.get('view') || 'scheduled'

  const [slots, setSlots] = useState<SlotRow[]>([])
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  const loadSlots = useCallback(async () => {
    setLoading(true)
    const statusParam =
      view === 'completed'
        ? 'COMPLETED'
        : view === 'cancelled'
          ? 'CANCELLED'
          : 'ALL'
    const res = await fetch(`/api/admin/consultations?status=${statusParam}`)
    const json = await res.json().catch(() => ({ data: [] }))
    const raw: SlotRow[] = json.data || []
    if (view === 'scheduled') {
      setSlots(raw.filter((s) => s.status === 'PROPOSED' || s.status === 'CONFIRMED'))
    } else {
      setSlots(raw)
    }
    setLoading(false)
  }, [view])

  useEffect(() => {
    loadSlots()
  }, [loadSlots])

  const updateSlot = async (id: string, patch: Record<string, unknown>, feedback: string) => {
    setErr('')
    setMsg('')
    const res = await fetch(`/api/admin/consultations/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) {
      setErr(json.error || 'Update blocked')
      return
    }
    setMsg(feedback)
    await loadSlots()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9D0C3] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            Verified Clinic Calendar Governance
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5 capitalize">
            {view} Consultations
          </h1>
        </div>
        <div className="flex gap-2 text-xs font-mono">
          {(['scheduled', 'completed', 'cancelled'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => router.push(`/admin/consultations?view=${tab}`)}
              className={`px-3 py-1.5 rounded-sm border uppercase tracking-wider text-[11px] ${
                view === tab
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
      {err && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-sm text-xs flex items-center gap-2">
          <ShieldAlert size={14} /> <span>{err}</span>
        </div>
      )}

      <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Date &amp; Time</th>
                <th className="py-3 px-4">Patient &amp; Treatment</th>
                <th className="py-3 px-4">Format &amp; Location</th>
                <th className="py-3 px-4">Diary Verification</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center font-mono text-[#77766F]">
                    Loading consultation slots...
                  </td>
                </tr>
              ) : slots.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#77766F]">
                    No {view} consultation slots recorded yet. Open a consultation request to propose or verify a slot.
                  </td>
                </tr>
              ) : (
                slots.map((s) => (
                  <tr key={s.id} className="hover:bg-[#FAF8F5]">
                    <td className="py-3 px-4 font-mono text-[11px] whitespace-nowrap">
                      {new Date(s.scheduledStart).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <Link
                        href={`/admin/enquiries/consultations?selected=${encodeURIComponent(s.enquiry.id)}`}
                        className="font-medium text-[#222522] hover:text-[#A58C6A] underline"
                      >
                        {s.enquiry.fullName}
                      </Link>
                      <div className="text-[11px] text-[#77766F]">
                        {s.enquiry.referenceCode} &bull; {s.enquiry.treatmentName}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-[#222522]">{s.consultationFormat.replace(/_/g, ' ')}</div>
                      <div className="text-[11px] text-[#77766F] truncate max-w-[200px]">{s.location}</div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px]">
                      {s.verifiedBooked ? (
                        <span className="text-emerald-700 font-semibold">Verified ({s.bookingReference})</span>
                      ) : (
                        <span className="text-amber-700">Unconfirmed Proposal</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge value={s.status} />
                    </td>
                    <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                      {s.status === 'PROPOSED' && (
                        <button
                          onClick={() => {
                            const ref = window.prompt('Enter verified FMC clinic booking reference:')
                            if (ref?.trim()) {
                              updateSlot(
                                s.id,
                                { status: 'CONFIRMED', verifiedBooked: true, bookingReference: ref.trim() },
                                'Slot confirmed with clinic booking reference.'
                              )
                            }
                          }}
                          className="px-2.5 py-1 bg-emerald-700 text-white rounded-sm text-[10px] font-mono uppercase"
                        >
                          Verify &amp; Confirm
                        </button>
                      )}
                      {s.status === 'CONFIRMED' && (
                        <button
                          onClick={() => updateSlot(s.id, { status: 'COMPLETED' }, 'Marked consultation completed.')}
                          className="px-2.5 py-1 bg-[#222522] text-white rounded-sm text-[10px] font-mono uppercase"
                        >
                          Complete
                        </button>
                      )}
                      {(s.status === 'PROPOSED' || s.status === 'CONFIRMED') && (
                        <button
                          onClick={() => updateSlot(s.id, { status: 'CANCELLED' }, 'Consultation cancelled.')}
                          className="px-2.5 py-1 border border-red-200 text-red-700 rounded-sm text-[10px] font-mono uppercase"
                        >
                          Cancel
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

export default function AdminConsultationsPage() {
  return (
    <Suspense fallback={<div className="py-8 text-xs font-mono text-[#77766F]">Loading consultations...</div>}>
      <ConsultationsViewInner />
    </Suspense>
  )
}
