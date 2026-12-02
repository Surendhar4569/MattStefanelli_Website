'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { CalendarCheck, MessageSquareLock, Mail, ArrowRight, RefreshCw, Eye } from 'lucide-react'
import { StatusBadge } from '@/components/admin/StatusBadge'

interface DashboardData {
  cards: {
    consultations: { total: number; newCount: number }
    confidential: { total: number; newCount: number }
    generalContact: { total: number; newCount: number }
  }
  recentSubmissions: {
    id: string
    referenceCode: string | null
    enquiryType: 'CONSULTATION' | 'CONFIDENTIAL_QUERY' | 'GENERAL_CONTACT'
    enquiryLabel: string
    fullName: string
    email: string
    phone: string
    createdAt: string
    status: 'NEW' | 'CONTACTED' | 'CLOSED'
    href: string
  }[]
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadMetrics = () => {
    setLoading(true)
    setError('')
    fetch('/api/admin/dashboard')
      .then((res) => {
        if (!res.ok) throw new Error('Unable to load enquiry summary.')
        return res.json()
      })
      .then((json: DashboardData) => setData(json))
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : 'Unable to load dashboard.')
      )
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadMetrics()
  }, [])

  if (loading && !data) {
    return (
      <div className="py-12 text-center text-xs font-mono uppercase tracking-wider text-[#77766F]">
        Loading Clinic Enquiries...
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="bg-red-50 border border-red-200 p-6 rounded-sm text-sm text-red-800">
        {error || 'Dashboard data unavailable.'}
      </div>
    )
  }

  const { cards, recentSubmissions } = data

  const summaryCards = [
    {
      title: 'Consultation Enquiries',
      total: cards.consultations.total,
      newCount: cards.consultations.newCount,
      icon: CalendarCheck,
      href: '/admin/enquiries/consultations',
      cta: 'Open Consultations',
    },
    {
      title: 'Confidential Queries',
      total: cards.confidential.total,
      newCount: cards.confidential.newCount,
      icon: MessageSquareLock,
      href: '/admin/enquiries/confidential',
      cta: 'Open Confidential Inbox',
    },
    {
      title: 'General Contact Messages',
      total: cards.generalContact.total,
      newCount: cards.generalContact.newCount,
      icon: Mail,
      href: '/admin/enquiries/contact',
      cta: 'Open Contact Messages',
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9D0C3] pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
            Dr. Matt Stefanelli &bull; Clinic Portal
          </span>
          <h1 className="text-3xl font-serif font-normal text-[#222522] mt-0.5">
            Enquiry Management Dashboard
          </h1>
        </div>
        <button
          onClick={loadMetrics}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-[#D9D0C3] hover:border-[#A58C6A] rounded-sm text-xs font-mono uppercase tracking-wider text-[#222522]"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Three Enquiry Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.title}
              href={card.href}
              className="group bg-white border border-[#D9D0C3] hover:border-[#A58C6A] rounded-sm p-6 shadow-subtle transition-all flex flex-col justify-between gap-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#77766F] font-semibold block">
                    {card.title}
                  </span>
                  <div className="text-3xl font-serif text-[#222522] mt-2">{card.total}</div>
                  <div className="text-xs text-[#77766F] mt-1 font-mono">
                    <span className={card.newCount > 0 ? 'text-amber-700 font-semibold' : ''}>
                      {card.newCount} new
                    </span>{' '}
                    / {card.total} total
                  </div>
                </div>
                <div className="w-10 h-10 rounded-sm bg-[#FAF8F5] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0">
                  <Icon size={18} />
                </div>
              </div>
              <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#222522] group-hover:text-[#A58C6A]">
                <span>{card.cta}</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          )
        })}
      </div>

      {/* Recent Website Submissions Table */}
      <div className="bg-white border border-[#D9D0C3] rounded-sm shadow-subtle overflow-hidden">
        <div className="px-6 py-4 border-b border-[#D9D0C3] flex items-center justify-between bg-[#FAF8F5]">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A] font-semibold block">
              Latest Website Activity
            </span>
            <h2 className="font-serif text-xl text-[#222522]">Recent Submissions</h2>
          </div>
          <span className="text-[11px] font-mono text-[#77766F]">
            Showing latest {recentSubmissions.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5]/60 border-b border-[#D9D0C3] text-[10px] font-mono uppercase tracking-wider text-[#77766F]">
                <th className="py-3 px-4">Enquiry Type</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Submission Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D0C3]/60">
              {recentSubmissions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[#77766F]">
                    No enquiries submitted yet.
                  </td>
                </tr>
              ) : (
                recentSubmissions.map((row) => (
                  <tr key={`${row.enquiryType}-${row.id}`} className="hover:bg-[#FAF8F5]">
                    <td className="py-3 px-4 font-mono text-[11px] text-[#222522] whitespace-nowrap">
                      {row.enquiryLabel}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#222522]">{row.fullName}</td>
                    <td className="py-3 px-4 text-[#77766F] font-mono text-[11px]">{row.email}</td>
                    <td className="py-3 px-4 text-[#77766F] font-mono text-[11px] whitespace-nowrap">
                      {row.phone || '—'}
                    </td>
                    <td className="py-3 px-4 text-[#77766F] font-mono text-[11px] whitespace-nowrap">
                      {new Date(row.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge value={row.status} />
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <Link
                        href={row.href}
                        className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#D9D0C3] hover:border-[#222522] rounded-sm text-[10px] font-mono uppercase text-[#222522]"
                      >
                        <Eye size={11} /> View Details
                      </Link>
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
