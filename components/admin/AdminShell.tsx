'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  CalendarCheck,
  MessageSquareLock,
  Mail,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react'
import { StatusBadge } from './StatusBadge'

export interface AdminCurrentUser {
  userId: string
  email: string
  name: string
  role: 'SUPER_ADMIN'
}

const NAV_ITEMS = [
  {
    label: 'Dashboard',
    href: '/admin/dashboard',
    icon: LayoutDashboard,
    match: (p: string) => p === '/admin/dashboard',
  },
  {
    label: 'Consultations',
    href: '/admin/enquiries/consultations',
    icon: CalendarCheck,
    match: (p: string) => p.startsWith('/admin/enquiries/consultations'),
  },
  {
    label: 'Confidential Queries',
    href: '/admin/enquiries/confidential',
    icon: MessageSquareLock,
    match: (p: string) => p.startsWith('/admin/enquiries/confidential'),
  },
  {
    label: 'General Contact Messages',
    href: '/admin/enquiries/contact',
    icon: Mail,
    match: (p: string) => p.startsWith('/admin/enquiries/contact'),
  },
]

const PUBLIC_ADMIN_AUTH_PATHS = new Set([
  '/admin/login',
  '/admin/setup',
  '/admin/forgot-password',
  '/admin/reset-password',
])

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<AdminCurrentUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)

  const isPublicAuthPage = Boolean(pathname && PUBLIC_ADMIN_AUTH_PATHS.has(pathname))

  useEffect(() => {
    if (isPublicAuthPage) {
      setLoading(false)
      return
    }
    let mounted = true
    fetch('/api/auth/me')
      .then((res) => {
        if (!res.ok) throw new Error('Unauthorized')
        return res.json()
      })
      .then((data) => {
        if (mounted && data.user) setUser(data.user)
      })
      .catch(() => {
        if (mounted) router.replace(`/admin/login?next=${encodeURIComponent(pathname || '/admin/dashboard')}`)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [pathname, isPublicAuthPage, router])

  if (isPublicAuthPage) {
    return <>{children}</>
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.replace('/admin/login')
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#F4F0E8] flex items-center justify-center">
        <div className="text-xs font-mono uppercase tracking-widest text-[#77766F]">
          Verifying Session...
        </div>
      </div>
    )
  }

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full min-h-0 bg-[#222522] text-[#F4F0E8]">
      <div className="shrink-0 px-4 py-4 border-b border-white/10 flex items-center justify-between">
        <Link href="/admin/dashboard" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-sm bg-[#A58C6A] text-white flex items-center justify-center font-serif font-semibold text-sm">
            MS
          </div>
          <div>
            <div className="font-serif text-base text-white leading-tight">Dr. Matt Stefanelli</div>
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#D9D0C3]">
              Clinic Admin Portal
            </div>
          </div>
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1 text-[#D9D0C3] hover:text-white"
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 min-h-0 overflow-y-auto px-3 py-5 space-y-1.5">
        <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
          Navigation
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = item.match(pathname || '')
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-sm text-xs transition-colors ${
                active
                  ? 'bg-[#A58C6A] text-white font-medium'
                  : 'text-[#D9D0C3] hover:bg-white/10 hover:text-white font-light'
              }`}
            >
              <Icon size={15} className="shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="shrink-0 px-4 py-4 border-t border-white/10 space-y-3 bg-[#1B1D1B]">
        <div className="space-y-1">
          <div className="text-xs font-medium text-white truncate">{user.name}</div>
          <div className="text-[11px] text-[#D9D0C3] truncate font-mono">{user.email}</div>
          <div className="pt-1">
            <StatusBadge value={user.role} />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={handleLogout}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-red-900/50 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors text-[#F4F0E8]"
          >
            <LogOut size={13} />
            <span>Logout</span>
          </button>
          <Link
            href="/"
            className="p-2 bg-white/10 hover:bg-white/20 rounded-sm text-[#D9D0C3]"
            title="View Public Website"
          >
            <ExternalLink size={13} />
          </Link>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen flex bg-[#FAF8F5]">
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#D9D0C3]">
        <div className="sticky top-0 h-screen">{renderSidebarContent()}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 max-w-[85vw] h-full shadow-elevated">{renderSidebarContent()}</div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-[#D9D0C3] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 rounded-sm border border-[#D9D0C3] text-[#222522]"
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#77766F] hidden sm:inline">
              FMC Medical Center &bull; Clinic Enquiry Portal
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs text-[#77766F] hidden sm:inline">
              Signed in as <strong className="text-[#222522]">{user.name}</strong>
            </span>
            <StatusBadge value={user.role} />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  )
}
