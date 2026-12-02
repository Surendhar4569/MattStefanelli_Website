import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { createFollowUpSchema } from '@/lib/validators'

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, 'followups.read')
  if (!guard.authorized) return guard.response

  try {
    const { searchParams } = new URL(req.url)
    const filter = searchParams.get('filter')?.trim() || 'upcoming' // 'upcoming' | 'overdue' | 'completed' | 'all'
    const assignedTo = searchParams.get('assignedTo')?.trim() || ''
    const q = searchParams.get('q')?.trim() || ''

    const now = new Date()
    const where: Record<string, unknown> = {}

    if (guard.user.role === 'DOCTOR') {
      where.assignedToId = guard.user.userId
    } else if (assignedTo) {
      where.assignedToId = assignedTo === 'UNASSIGNED' ? null : assignedTo
    }

    if (filter === 'overdue') {
      where.status = 'PENDING'
      where.scheduledAt = { lt: now }
    } else if (filter === 'upcoming') {
      where.status = 'PENDING'
      where.scheduledAt = { gte: now }
    } else if (filter === 'completed') {
      where.status = 'COMPLETED'
    }

    if (q) {
      where.OR = [
        { enquiry: { fullName: { contains: q } } },
        { enquiry: { referenceCode: { contains: q } } },
        { contactMessage: { fullName: { contains: q } } },
        { contactMessage: { referenceCode: { contains: q } } },
        { notes: { contains: q } },
      ]
    }

    const items = await prisma.followUp.findMany({
      where,
      orderBy: { scheduledAt: 'asc' },
      take: 100,
      include: {
        assignedTo: { select: { id: true, name: true, email: true, role: true } },
        enquiry: {
          select: {
            id: true,
            referenceCode: true,
            fullName: true,
            treatmentName: true,
            status: true,
          },
        },
        contactMessage: {
          select: {
            id: true,
            referenceCode: true,
            fullName: true,
            subject: true,
            enquiryType: true,
            followUpStatus: true,
          },
        },
      },
    })

    return NextResponse.json({ success: true, count: items.length, data: items })
  } catch (err) {
    console.error('List Follow-ups Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to retrieve follow-ups.' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'followups.manage')
  if (!guard.authorized) return guard.response

  try {
    const body = await req.json().catch(() => null)
    const parsed = createFollowUpSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid follow-up payload.' },
        { status: 400 }
      )
    }

    const data = parsed.data
    const scheduledDate = new Date(data.scheduledAt)
    let attemptNumber = 1

    if (data.targetType === 'CONSULTATION') {
      const target = await prisma.appointmentEnquiry.findFirst({
        where: { id: data.targetId, deletedAt: null },
      })
      if (!target) {
        return NextResponse.json({ error: 'Consultation enquiry not found.' }, { status: 404 })
      }
      if (guard.user.role === 'DOCTOR' && target.assignedToId !== guard.user.userId) {
        return NextResponse.json({ error: 'Access denied.' }, { status: 403 })
      }
      const existingCount = await prisma.followUp.count({ where: { enquiryId: target.id } })
      attemptNumber = existingCount + 1
    } else {
      const target = await prisma.contactMessage.findFirst({
        where: { id: data.targetId, deletedAt: null },
      })
      if (!target) {
        return NextResponse.json({ error: 'Contact message not found.' }, { status: 404 })
      }
      if (guard.user.role === 'DOCTOR' && target.assignedToId !== guard.user.userId) {
        return NextResponse.json({ error: 'Access denied.' }, { status: 403 })
      }
      const existingCount = await prisma.followUp.count({ where: { contactMessageId: target.id } })
      attemptNumber = existingCount + 1
    }

    const followUp = await prisma.$transaction(async (tx) => {
      const created = await tx.followUp.create({
        data: {
          targetType: data.targetType,
          enquiryId: data.targetType === 'CONSULTATION' ? data.targetId : null,
          contactMessageId: data.targetType === 'CONTACT' ? data.targetId : null,
          assignedToId: data.assignedToId || guard.user.userId,
          scheduledAt: scheduledDate,
          contactMethod: data.contactMethod,
          attemptNumber,
          status: 'PENDING',
          notes: data.notes || null,
        },
        include: {
          assignedTo: { select: { id: true, name: true, role: true } },
        },
      })

      if (data.targetType === 'CONSULTATION') {
        await tx.appointmentEnquiry.update({
          where: { id: data.targetId },
          data: { nextFollowUpAt: scheduledDate, status: 'FOLLOW_UP_REQUIRED' },
        })
      } else {
        await tx.contactMessage.update({
          where: { id: data.targetId },
          data: { nextFollowUpAt: scheduledDate, followUpStatus: 'FOLLOW_UP_REQUIRED' },
        })
      }

      return created
    })

    await writeAuditLog({
      action: 'CREATE_FOLLOW_UP',
      entity: data.targetType === 'CONSULTATION' ? 'AppointmentEnquiry' : 'ContactMessage',
      entityId: data.targetId,
      performedBy: guard.user.userId,
      details: `Scheduled attempt #${attemptNumber} via ${data.contactMethod} at ${scheduledDate.toISOString()}`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({ success: true, data: followUp }, { status: 201 })
  } catch (err) {
    console.error('Create Follow-up Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to schedule follow-up.' }, { status: 500 })
  }
}
