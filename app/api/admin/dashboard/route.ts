import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req)
  if (!guard.authorized) return guard.response

  try {
    const [
      consultationTotal,
      consultationNew,
      confidentialTotal,
      confidentialNew,
      contactTotal,
      contactNew,
      recentConsultations,
      recentMessages,
    ] = await Promise.all([
      prisma.appointmentEnquiry.count({ where: { deletedAt: null } }),
      prisma.appointmentEnquiry.count({ where: { deletedAt: null, status: 'NEW' } }),
      prisma.contactMessage.count({ where: { deletedAt: null, enquiryType: 'CONFIDENTIAL_QUERY' } }),
      prisma.contactMessage.count({
        where: { deletedAt: null, enquiryType: 'CONFIDENTIAL_QUERY', followUpStatus: 'NEW' },
      }),
      prisma.contactMessage.count({ where: { deletedAt: null, enquiryType: 'GENERAL_CONTACT' } }),
      prisma.contactMessage.count({
        where: { deletedAt: null, enquiryType: 'GENERAL_CONTACT', followUpStatus: 'NEW' },
      }),
      prisma.appointmentEnquiry.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true,
          referenceCode: true,
          fullName: true,
          email: true,
          phone: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.contactMessage.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true,
          referenceCode: true,
          enquiryType: true,
          fullName: true,
          email: true,
          phone: true,
          followUpStatus: true,
          createdAt: true,
        },
      }),
    ])

    // Combine and sort recent website submissions by newest first, NEVER exposing confidential body text
    const recentSubmissions = [
      ...recentConsultations.map((c) => ({
        id: c.id,
        referenceCode: c.referenceCode,
        enquiryType: 'CONSULTATION' as const,
        enquiryLabel: 'Consultation Enquiry',
        fullName: c.fullName,
        email: c.email,
        phone: c.phone || '',
        createdAt: c.createdAt.toISOString(),
        status: c.status === 'CONTACTED' || c.status === 'CLOSED' ? c.status : 'NEW',
        href: `/admin/enquiries/consultations?selected=${encodeURIComponent(c.id)}`,
      })),
      ...recentMessages.map((m) => ({
        id: m.id,
        referenceCode: m.referenceCode,
        enquiryType:
          m.enquiryType === 'GENERAL_CONTACT'
            ? ('GENERAL_CONTACT' as const)
            : ('CONFIDENTIAL_QUERY' as const),
        enquiryLabel:
          m.enquiryType === 'GENERAL_CONTACT' ? 'General Contact' : 'Confidential Query',
        fullName: m.fullName,
        email: m.email,
        phone: m.phone || '',
        createdAt: m.createdAt.toISOString(),
        status:
          m.followUpStatus === 'CONTACTED' || m.followUpStatus === 'CLOSED'
            ? m.followUpStatus
            : 'NEW',
        href:
          m.enquiryType === 'GENERAL_CONTACT'
            ? `/admin/enquiries/contact?selected=${encodeURIComponent(m.id)}`
            : `/admin/enquiries/confidential?selected=${encodeURIComponent(m.id)}`,
      })),
    ]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)

    return NextResponse.json({
      success: true,
      cards: {
        consultations: { total: consultationTotal, newCount: consultationNew },
        confidential: { total: confidentialTotal, newCount: confidentialNew },
        generalContact: { total: contactTotal, newCount: contactNew },
      },
      recentSubmissions,
    })
  } catch (err) {
    console.error('Dashboard Metrics Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to load dashboard summary.' }, { status: 500 })
  }
}
