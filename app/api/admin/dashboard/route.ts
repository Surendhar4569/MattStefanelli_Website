import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, 'dashboard.view')
  if (!guard.authorized) return guard.response

  try {
    const isDoctor = guard.user.role === 'DOCTOR'
    const enqScope = isDoctor
      ? { deletedAt: null, assignedToId: guard.user.userId }
      : { deletedAt: null }
    const contactScope = isDoctor
      ? { deletedAt: null, assignedToId: guard.user.userId }
      : { deletedAt: null }
    const followScope = isDoctor ? { assignedToId: guard.user.userId } : {}
    const apptScope = isDoctor ? { doctorId: guard.user.userId } : {}

    const now = new Date()
    const fourteenDaysAgo = new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000)

    const [
      consultationCount,
      contactCount,
      newConsultations,
      newContacts,
      pendingFollowUps,
      overdueFollowUps,
      scheduledConsultations,
      completedConsultations,
      unreadConfidential,
      failedEmails,
      recentConsultations,
      recentContacts,
      recentAudit,
      windowEnquiries,
      windowContacts,
    ] = await Promise.all([
      prisma.appointmentEnquiry.count({ where: enqScope }),
      prisma.contactMessage.count({ where: contactScope }),
      prisma.appointmentEnquiry.count({
        where: { ...enqScope, status: { in: ['NEW', 'PENDING_REVIEW'] } },
      }),
      prisma.contactMessage.count({
        where: { ...contactScope, followUpStatus: 'NEW' },
      }),
      prisma.followUp.count({
        where: { ...followScope, status: 'PENDING', scheduledAt: { gte: now } },
      }),
      prisma.followUp.count({
        where: { ...followScope, status: 'PENDING', scheduledAt: { lt: now } },
      }),
      prisma.appointmentEnquiry.count({
        where: { ...enqScope, status: 'CONSULTATION_SCHEDULED' },
      }),
      prisma.appointmentEnquiry.count({
        where: { ...enqScope, status: 'CONSULTATION_COMPLETED' },
      }),
      prisma.contactMessage.count({
        where: { ...contactScope, enquiryType: 'CONFIDENTIAL_QUERY', isRead: false },
      }),
      prisma.emailNotificationLog.count({
        where: { status: 'FAILED' },
      }),
      prisma.appointmentEnquiry.findMany({
        where: enqScope,
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          referenceCode: true,
          fullName: true,
          treatmentName: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.contactMessage.findMany({
        where: contactScope,
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          referenceCode: true,
          fullName: true,
          subject: true,
          enquiryType: true,
          isRead: true,
          followUpStatus: true,
          createdAt: true,
        },
      }),
      guard.user.role === 'SUPER_ADMIN'
        ? prisma.auditLog.findMany({
            orderBy: { createdAt: 'desc' },
            take: 8,
            include: { user: { select: { name: true, role: true } } },
          })
        : Promise.resolve([]),
      prisma.appointmentEnquiry.findMany({
        where: { ...enqScope, createdAt: { gte: fourteenDaysAgo } },
        select: { createdAt: true },
      }),
      prisma.contactMessage.findMany({
        where: { ...contactScope, createdAt: { gte: fourteenDaysAgo } },
        select: { createdAt: true },
      }),
    ])

    // Build 14-day daily chart series from real timestamps
    const dayBuckets = new Map<string, { date: string; consultations: number; messages: number }>()
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
      const key = d.toISOString().slice(0, 10)
      dayBuckets.set(key, { date: key, consultations: 0, messages: 0 })
    }
    for (const row of windowEnquiries) {
      const key = row.createdAt.toISOString().slice(0, 10)
      const b = dayBuckets.get(key)
      if (b) b.consultations++
    }
    for (const row of windowContacts) {
      const key = row.createdAt.toISOString().slice(0, 10)
      const b = dayBuckets.get(key)
      if (b) b.messages++
    }

    const verifiedBookedAppointments = await prisma.consultationAppointment.count({
      where: { ...apptScope, status: 'CONFIRMED', verifiedBooked: true },
    })

    return NextResponse.json({
      success: true,
      metrics: {
        totalEnquiries: consultationCount + contactCount,
        consultationCount,
        contactCount,
        newEnquiries: newConsultations + newContacts,
        pendingFollowUps,
        overdueFollowUps,
        consultationsScheduled: scheduledConsultations,
        verifiedBookedAppointments,
        completedConsultations,
        unreadConfidentialMessages: unreadConfidential,
        failedEmails,
      },
      dailySeries: Array.from(dayBuckets.values()),
      recentConsultations,
      recentContacts,
      recentAudit,
    })
  } catch (err) {
    console.error('Dashboard Metrics Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to calculate dashboard metrics.' }, { status: 500 })
  }
}
