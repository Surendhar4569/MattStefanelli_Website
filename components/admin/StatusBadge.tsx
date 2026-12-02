import React from 'react'

const STATUS_STYLES: Record<string, string> = {
  NEW: 'bg-amber-50 text-amber-800 border-amber-200',
  PENDING_REVIEW: 'bg-stone-100 text-stone-800 border-stone-300',
  CONTACTED: 'bg-sky-50 text-sky-800 border-sky-200',
  FOLLOW_UP_REQUIRED: 'bg-orange-50 text-orange-800 border-orange-200',
  CONSULTATION_SCHEDULED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  CONSULTATION_COMPLETED: 'bg-[#222522] text-[#F4F0E8] border-[#222522]',
  CLOSED: 'bg-neutral-100 text-neutral-600 border-neutral-300',
  CANCELLED: 'bg-red-50 text-red-700 border-red-200',
  UNREAD: 'bg-amber-50 text-amber-900 border-amber-300',
  READ: 'bg-stone-100 text-stone-700 border-stone-300',
  REPLIED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  PENDING: 'bg-amber-50 text-amber-800 border-amber-200',
  COMPLETED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  PROPOSED: 'bg-sky-50 text-sky-800 border-sky-200',
  CONFIRMED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  SENT: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  FAILED: 'bg-red-50 text-red-800 border-red-200',
  SKIPPED_NOT_CONFIGURED: 'bg-stone-100 text-stone-600 border-stone-300',
  SUPER_ADMIN: 'bg-[#222522] text-[#F4F0E8] border-[#222522]',
  COORDINATOR: 'bg-[#F4F0E8] text-[#222522] border-[#A58C6A]',
  DOCTOR: 'bg-stone-100 text-[#222522] border-stone-300',
}

export function StatusBadge({ value }: { value: string }) {
  const cls = STATUS_STYLES[value] || 'bg-stone-100 text-stone-700 border-stone-300'
  const label = value.replace(/_/g, ' ')
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-sm border text-[10px] font-mono font-semibold uppercase tracking-wider whitespace-nowrap ${cls}`}
    >
      {label}
    </span>
  )
}
