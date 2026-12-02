import React from 'react'

const STATUS_STYLES: Record<string, string> = {
  NEW: 'bg-amber-50 text-amber-800 border-amber-200',
  CONTACTED: 'bg-sky-50 text-sky-800 border-sky-200',
  CLOSED: 'bg-neutral-100 text-neutral-600 border-neutral-300',
  SUPER_ADMIN: 'bg-[#222522] text-[#F4F0E8] border-[#222522]',
}

export function StatusBadge({ value }: { value: string }) {
  const normalized = value?.toUpperCase() || 'NEW'
  const cls = STATUS_STYLES[normalized] || STATUS_STYLES.NEW
  const label = normalized.replace(/_/g, ' ')
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-sm border text-[10px] font-mono font-semibold uppercase tracking-wider whitespace-nowrap ${cls}`}
    >
      {label}
    </span>
  )
}
