import React, { Suspense } from 'react'
import { MessagesManager } from '@/components/admin/MessagesManager'

export default function GeneralContactMessagesPage() {
  return (
    <Suspense fallback={<div className="py-8 text-xs font-mono text-[#77766F]">Loading general contact messages...</div>}>
      <MessagesManager
        enquiryType="GENERAL_CONTACT"
        title="General Contact Messages"
        subtitle="Logistics & Academic Correspondence • POST /api/contact"
      />
    </Suspense>
  )
}
