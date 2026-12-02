import React, { Suspense } from 'react'
import { MessagesManager } from '@/components/admin/MessagesManager'

export default function ConfidentialQueriesPage() {
  return (
    <Suspense fallback={<div className="py-8 text-xs font-mono text-[#77766F]">Loading confidential inbox...</div>}>
      <MessagesManager
        enquiryType="CONFIDENTIAL_QUERY"
        title="Confidential Queries"
        subtitle="Restricted Patient Communications • POST /api/contact"
      />
    </Suspense>
  )
}
