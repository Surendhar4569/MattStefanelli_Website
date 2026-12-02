'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import {
  LayoutDashboard,
  Inbox,
  CalendarCheck,
  MessageSquareLock,
  Mail,
  Clock,
  AlertTriangle,
  Users,
  Shield,
  Send,
  FileText,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react'
import { hasPermission, PermissionCode } from '@/lib/rbac'
import { StatusBadge } from './StatusBadge'

export interface AdminCurrentUser {
  userId: string
  email: string
  name: string
  role: 'SUPER_ADMIN' | 'COORDINATOR' | 'DOCTOR'
}

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
  permission: PermissionCode
  match: (pathname: string, search: string) => boolean
}

interface NavGroup {
  heading: string
  items: NavItem[]
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'Dashboard',
    items: [
      {
        label: 'Overview',
        href: '/admin/dashboard',
        icon: LayoutDashboard,
        permission: 'dashboard.view',
        match: (p) => p === '/admin/dashboard',
      },
    ],
  },
  {
    heading: 'Enquiries',
    items: [
      {
        label: 'All Enquiries',
        href: '/admin/enquiries',
        icon: Inbox,
        permission: 'enquiries.read_assigned',
        match: (p) => p === '/admin/enquiries',
      },
      {
        label: 'Consultation Requests',
        href: '/admin/enquiries/consultations',
        icon: CalendarCheck,
        permission: 'enquiries.read_assigned',
        match: (p) => p.startsWith('/admin/enquiries/consultations'),
      },
      {
        label: 'Confidential Queries',
        href: '/admin/enquiries/confidential',
        icon: MessageSquareLock,
        permission: 'confidential.read',
        match: (p) => p.startsWith('/admin/enquiries/confidential'),
      },
      {
        label: 'General Contact Messages',
        href: '/admin/enquiries/contact',
        icon: Mail,
        permission: 'confidential.read',
        match: (p) => p.startsWith('/admin/enquiries/contact'),
      },
    ],
  },
  {
    heading: 'Consultations',
    items: [
      {
        label: 'Scheduled Consultations',
        href: '/admin/consultations?view=scheduled',
        icon: CalendarCheck,
        permission: 'enquiries.read_assigned',
        match: (p, s) => p === '/admin/consultations' && (!s.includes('view=') || s.includes('view=scheduled')),
      },
      {
        label: 'Completed Consultations',
        href: '/admin/consultations?view=completed',
        icon: CalendarCheck,
        permission: 'enquiries.read_assigned',
        match: (p, s) => p === '/admin/consultations' && s.includes('view=completed'),
      },
      {
        label: 'Cancelled Consultations',
        href: '/admin/consultations?view=cancelled',
        icon: CalendarCheck,
        permission: 'enquiries.read_assigned',
        match: (p, s) => p === '/admin/consultations' && s.includes('view=cancelled'),
      },
    ],
  },
  {
    heading: 'Follow-ups',
    items: [
      {
        label: 'Upcoming Follow-ups',
        href: '/admin/follow-ups?filter=upcoming',
        icon: Clock,
        permission: 'followups.read',
        match: (p, s) => p === '/admin/follow-ups' && (!s.includes('filter=') || s.includes('filter=upcoming')),
      },
      {
        label: 'Overdue Follow-ups',
        href: '/admin/follow-ups?filter=overdue',
        icon: AlertTriangle,
        permission: 'followups.read',
        match: (p, s) => p === '/admin/follow-ups' && s.includes('filter=overdue'),
      },
    ],
  },
  {
    heading: 'Administration',
    items: [
      {
        label: 'Staff Users',
        href: '/admin/users',
        icon: Users,
        permission: 'users.manage',
        match: (p) => p === '/admin/users',
      },
      {
        label: 'Roles & Permissions',
        href: '/admin/roles',
        icon: Shield,
        permission: 'roles.manage',
        match: (p) => p === '/admin/roles',
      },
      {
        label: 'Email Configuration',
        href: '/admin/settings/email',
        icon: Send,
        permission: 'email.configure',
        match: (p) => p === '/admin/settings/email',
      },
      {
        label: 'Audit Logs',
        href: '/admin/audit-logs',
        icon: FileText,
        permission: 'audit.read',
        match: (p) => p === '/admin/audit-logs',
      },
    ],
  },
]

const PUBLIC_ADMIN_AUTH_PATHS = new Set([
  '/admin/login',
  '/admin/setup',
  '/admin/accept-invite',
  '/admin/forgot-password',
  '/admin/reset-password',
])

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [user, setUser] = useState<AdminCurrentUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)

  const searchStr = searchParams ? searchParams.toString() : ''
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
          Verifying Staff Session...
        </div>
      </div>
    )
  }

  const visibleGroups = NAV_GROUPS.map((g) => ({
    ...g,
    items: g.items.filter((it) => hasPermission(user.role, it.permission)),
  })).filter((g) => g.items.length > 0)

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full min-h-0 bg-[#222522] text-[#F4F0E8]">
      <div className="shrink-0 px-4 py-3.5 border-b border-white/10 flex items-center justify-between">
        <Link href="/admin/dashboard" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-sm bg-[#A58C6A] text-white flex items-center justify-center font-serif font-semibold text-sm">
            MS
          </div>
          <div>
            <div className="font-serif text-base text-white leading-tight">Dr. Matt Stefanelli</div>
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#D9D0C3]">
              Clinic CRM Portal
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

      <nav className="flex-1 min-h-0 overflow-y-auto px-3 py-3 space-y-4">
        {visibleGroups.map((group) => (
          <div key={group.heading} className="space-y-1">
            <div className="px-3 text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
              {group.heading}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon
                const active = item.match(pathname || '', searchStr)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-1.5 rounded-sm text-xs transition-colors ${
                      active
                        ? 'bg-[#A58C6A] text-white font-medium'
                        : 'text-[#D9D0C3] hover:bg-white/10 hover:text-white font-light'
                    }`}
                  >
                    <Icon size={14} className="shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="shrink-0 px-4 py-3 border-t border-white/10 space-y-2.5 bg-[#1B1D1B]">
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
            <span>Sign Out</span>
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
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#D9D0C3]">
        <div className="sticky top-0 h-screen">{renderSidebarContent()}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 max-w-[85vw] h-full shadow-elevated">{renderSidebarContent()}</div>
          <div
            className="flex-1 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-[#D9D0C3] px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 rounded-sm border border-[#D9D0C3] text-[#222522]"
              aria-label="Open menu"
            >
              <Menu size={16} />
            </button>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#77766F]">
              FMC Medical Center &bull; Protected Clinical Portal
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-[#222522] font-light">
              Signed in as <strong className="font-medium">{user.name}</strong>
            </span>
            <StatusBadge value={user.role} />
          </div>
        </header>

        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </div>
      </div>
    </div>
  )
}
