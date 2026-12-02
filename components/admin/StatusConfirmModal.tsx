'use client'

import React from 'react'

interface StatusConfirmModalProps {
  open: boolean
  title: string
  description: string
  confirmLabel: string
  busy?: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function StatusConfirmModal({
  open,
  title,
  description,
  confirmLabel,
  busy = false,
  onCancel,
  onConfirm,
}: StatusConfirmModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
      <div className="bg-white border border-[#D9D0C3] rounded-sm max-w-md w-full p-6 shadow-elevated space-y-4">
        <h3 className="font-serif text-xl text-[#222522]">{title}</h3>
        <p className="text-xs text-[#77766F] leading-relaxed">{description}</p>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className="px-4 py-2 border border-[#D9D0C3] rounded-sm text-xs font-mono uppercase text-[#222522] hover:border-[#222522]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="px-4 py-2 rounded-sm text-xs font-mono uppercase text-white bg-[#222522] hover:bg-[#A58C6A] disabled:opacity-60"
          >
            {busy ? 'Updating...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
