import React, { Suspense } from 'react'
import { ConsultationsManager } from '@/components/admin/ConsultationsManager'

export default function AdminConsultationsEnquiriesPage() {
  return (
    <Suspense fallback={<div className="py-8 text-xs font-mono text-[#77766F]">Loading consultations...</div>}>
      <ConsultationsManager />
    </Suspense>
  )
}
