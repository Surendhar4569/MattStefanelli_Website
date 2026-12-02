'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Inbox,
  Sparkles,
  Clock,
  CalendarCheck,
  CheckCircle2,
  MessageSquareLock,
  AlertTriangle,
  MailWarning,
  ArrowRight,
  RefreshCw,
} from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'

interface DashboardResponse {
  metrics: {
    totalEnquiries: number
    consultationCount: number
    contactCount: number
    newEnquiries: number
    pendingFollowUps: number
    overdueFollowUps: number
    consultationsScheduled: number
    verifiedBookedAppointments: number
    completedConsultations: number
    unreadConfidentialMessages: number
    failedEmails: number
  }
  dailySeries: { date: string; consultations: number; messages: number }[]
  recentConsultations: {
    id: string
    referenceCode: string | null
    fullName: string
    treatmentName: string
    status: string
    createdAt: string
  }[]
  recentContacts: {
    id: string
    referenceCode: string | null
    fullName: string
    subject: string
    enquiryType: string
    isRead: boolean
    followUpStatus: string
    createdAt: string
  }[]
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadMetrics = () => {
    setLoading(true)
    fetch('/api/admin/dashboard')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load dashboard metrics')
        return res.json()
      })
      .then((json) => setData(json))
      .catch((err) => setError(err.message || 'Unable to load dashboard'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadMetrics()
  }, [])

  if (loading && !data) {
    return (
      <div className="py-12 text-center text-xs font-mono uppercase tracking-wider text-[#77766F]">
        Loading Live Database Metrics...
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="bg-red-50 border border-red-200 p-6 rounded-sm text-sm text-red-800">
        {error || 'Dashboard metrics unavailable.'}
      </div>
    )
  }

  const { metrics, dailySeries, recentConsultations, recentContacts } = data
  const maxDayTotal = Math.max(1, ...dailySeries.map((d) => d.consultations + d.messages))

  const cards = [
    {
      label: 'Total Enquiries',
      value: metrics.totalEnquiries,
      sub: `${metrics.consultationCount} consultations • ${metrics.contactCount} messages`,
      icon: Inbox,
      href: '/admin/enquiries',
    },
    {
      label: 'New Enquiries',
      value: metrics.newEnquiries,
      sub: 'Awaiting initial triage review',
      icon: Sparkles,
      href: '/admin/enquiries/consultations?status=NEW',
    },
    {
      label: 'Pending Follow-ups',
      value: metrics.pendingFollowUps + metrics.overdueFollowUps,
      sub:
        metrics.overdueFollowUps > 0
          ? `${metrics.overdueFollowUps} overdue • ${metrics.pendingFollowUps} upcoming`
          : `${metrics.pendingFollowUps} scheduled`,
      icon: Clock,
      href: '/admin/follow-ups',
    },
    {
      label: 'Consultations Scheduled',
      value: metrics.consultationsScheduled,
      sub: `${metrics.verifiedBookedAppointments} verified booked slots`,
      icon: CalendarCheck,
      href: '/admin/consultations?view=scheduled',
    },
    {
      label: 'Completed Consultations',
      value: metrics.completedConsultations,
      sub: 'Evaluations finished cleanly',
      icon: CheckCircle2,
      href: '/admin/consultations?view=completed',
    },
    {
      label: 'Unread Confidential Messages',
      value: metrics.unreadConfidentialMessages,
      sub: 'Private queries pending read',
      icon: MessageSquareLock,
      href: '/admin/enquiries/confidential',
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9D0C3] pb-5">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            Real-Time Clinic Telemetry
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">
            Enquiry Management Overview
          </h1>
        </div>
        <button
          onClick={loadMetrics}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9D0C3] hover:border-[#A58C6A] rounded-sm text-xs font-mono uppercase tracking-wider text-[#222522] transition-colors self-start"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Urgent Operational Banners */}
      {(metrics.overdueFollowUps > 0 || metrics.failedEmails > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {metrics.overdueFollowUps > 0 && (
            <div className="bg-amber-50 border border-amber-300 rounded-sm p-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className="text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-900">
                    {metrics.overdueFollowUps} Overdue Follow-Up{metrics.overdueFollowUps > 1 ? 's' : ''}
                  </div>
                  <p className="text-xs text-amber-800 mt-0.5">
                    Scheduled patient follow-ups have passed their target time and require coordinator attention.
                  </p>
                </div>
              </div>
              <Link
                href="/admin/follow-ups?filter=overdue"
                className="shrink-0 px-3 py-1.5 bg-amber-900 text-white text-[11px] font-mono uppercase tracking-wider rounded-sm hover:bg-amber-800"
              >
                Review
              </Link>
            </div>
          )}

          {metrics.failedEmails > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-sm p-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <MailWarning size={18} className="text-red-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono font-semibold uppercase tracking-wider text-red-900">
                    {metrics.failedEmails} Email Delivery Failure{metrics.failedEmails > 1 ? 's' : ''}
                  </div>
                  <p className="text-xs text-red-800 mt-0.5">
                    Enquiries were saved safely, but one or more email notifications failed to send.
                  </p>
                </div>
              </div>
              <Link
                href="/admin/settings/email"
                className="shrink-0 px-3 py-1.5 bg-red-800 text-white text-[11px] font-mono uppercase tracking-wider rounded-sm hover:bg-red-700"
              >
                Inspect
              </Link>
            </div>
          )}
        </div>
      )}

      {/* 6 Primary Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group bg-white border border-[#D9D0C3] hover:border-[#A58C6A] rounded-sm p-5 transition-colors shadow-subtle flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#77766F] font-semibold">
                    {card.label}
                  </span>
                  <div className="text-3xl font-serif font-normal text-[#222522]">{card.value}</div>
                </div>
                <div className="w-9 h-9 rounded-sm bg-[#FAF8F5] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] group-hover:bg-[#222522] group-hover:text-[#F4F0E8] transition-colors">
                  <Icon size={17} />
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-[#77766F] border-t border-[#D9D0C3]/60 pt-3">
                <span className="font-light">{card.sub}</span>
                <ArrowRight size={13} className="text-[#A58C6A] group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          )
        })}
      </div>

      {/* 14-Day Activity Chart */}
      <div className="bg-white border border-[#D9D0C3] rounded-sm p-6 space-y-5 shadow-subtle">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
              Date-Based Enquiry Volume
            </span>
            <h2 className="text-xl font-serif text-[#222522]">14-Day Intake Activity</h2>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-mono text-[#77766F]">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#222522] inline-block rounded-[1px]" /> Consultations
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#A58C6A] inline-block rounded-[1px]" /> Messages &amp; Queries
            </span>
          </div>
        </div>

        <div className="grid grid-cols-14 gap-1.5 sm:gap-2 items-end h-36 pt-4 border-b border-[#D9D0C3]" style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}>
          {dailySeries.map((day) => {
            const cHeight = Math.round((day.consultations / maxDayTotal) * 100)
            const mHeight = Math.round((day.messages / maxDayTotal) * 100)
            const label = day.date.slice(5)
            return (
              <div key={day.date} className="flex flex-col items-center h-full justify-end group relative">
                <div className="w-full max-w-[26px] flex flex-col justify-end h-full gap-[1px]">
                  {day.messages > 0 && (
                    <div
                      style={{ height: `${Math.max(8, mHeight)}%` }}
                      className="w-full bg-[#A58C6A] rounded-t-[1px]"
                      title={`${day.date}: ${day.messages} message(s)`}
                    />
                  )}
                  {day.consultations > 0 && (
                    <div
                      style={{ height: `${Math.max(8, cHeight)}%` }}
                      className="w-full bg-[#222522] rounded-t-[1px]"
                      title={`${day.date}: ${day.consultations} consultation(s)`}
                    />
                  )}
                  {day.messages === 0 && day.consultations === 0 && (
                    <div className="w-full h-[2px] bg-[#D9D0C3]/60" />
                  )}
                </div>
                <span className="text-[9px] font-mono text-[#77766F] mt-1.5 hidden sm:block">
                  {label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Activity Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#D9D0C3] rounded-sm p-6 space-y-4 shadow-subtle">
          <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
            <h2 className="text-lg font-serif text-[#222522]">Recent Consultation Requests</h2>
            <Link
              href="/admin/enquiries/consultations"
              className="text-xs font-mono uppercase tracking-wider text-[#A58C6A] hover:text-[#222522]"
            >
              View All
            </Link>
          </div>
          {recentConsultations.length === 0 ? (
            <p className="text-xs text-[#77766F] py-4">No consultation requests found.</p>
          ) : (
            <div className="divide-y divide-[#D9D0C3]/50">
              {recentConsultations.map((c) => (
                <Link
                  key={c.id}
                  href={`/admin/enquiries/consultations?selected=${encodeURIComponent(c.id)}`}
                  className="py-3 flex items-center justify-between gap-3 hover:bg-[#FAF8F5] px-2 -mx-2 rounded-sm transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#222522] truncate">{c.fullName}</div>
                    <div className="text-xs text-[#77766F] truncate font-light">
                      {c.referenceCode || c.id} &bull; {c.treatmentName}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <StatusBadge value={c.status} />
                    <span className="text-[10px] font-mono text-[#77766F]">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border border-[#D9D0C3] rounded-sm p-6 space-y-4 shadow-subtle">
          <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
            <h2 className="text-lg font-serif text-[#222522]">Recent Confidential &amp; Contact Messages</h2>
            <Link
              href="/admin/enquiries/confidential"
              className="text-xs font-mono uppercase tracking-wider text-[#A58C6A] hover:text-[#222522]"
            >
              View Inbox
            </Link>
          </div>
          {recentContacts.length === 0 ? (
            <p className="text-xs text-[#77766F] py-4">No messages found.</p>
          ) : (
            <div className="divide-y divide-[#D9D0C3]/50">
              {recentContacts.map((m) => (
                <Link
                  key={m.id}
                  href={`/admin/enquiries/${m.enquiryType === 'GENERAL_CONTACT' ? 'contact' : 'confidential'}?selected=${encodeURIComponent(m.id)}`}
                  className="py-3 flex items-center justify-between gap-3 hover:bg-[#FAF8F5] px-2 -mx-2 rounded-sm transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#222522] truncate">{m.fullName}</span>
                      {!m.isRead && (
                        <span className="w-2 h-2 rounded-full bg-[#A58C6A] shrink-0" title="Unread" />
                      )}
                    </div>
                    <div className="text-xs text-[#77766F] truncate font-light">
                      {m.referenceCode || m.id} &bull; {m.subject}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <StatusBadge value={m.isRead ? 'READ' : 'UNREAD'} />
                    <span className="text-[10px] font-mono text-[#77766F]">
                      {new Date(m.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
