import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { AdminShell } from '@/components/admin/AdminShell'

export const metadata: Metadata = {
  title: 'Clinic CRM Portal | Dr. Matt Stefanelli',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F0E8] flex items-center justify-center text-xs font-mono text-[#77766F]">
          Loading Clinic Portal...
        </div>
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  )
}
