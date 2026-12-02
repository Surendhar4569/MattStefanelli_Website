import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { decryptSensitiveText } from '@/lib/crypto'
import { hasPermission } from '@/lib/rbac'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { updateConsultationSchema } from '@/lib/validators'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const guard = await requireAdminApi(req, 'enquiries.read_assigned')
  if (!guard.authorized) return guard.response

  try {
    const enquiry = await prisma.appointmentEnquiry.findFirst({
      where: { id: params.id, deletedAt: null },
      include: {
        assignedTo: { select: { id: true, name: true, email: true, role: true } },
        notes: {
          orderBy: { createdAt: 'desc' },
          include: { author: { select: { id: true, name: true, role: true } } },
        },
        followUps: {
          orderBy: { scheduledAt: 'desc' },
          include: { assignedTo: { select: { id: true, name: true, role: true } } },
        },
        appointments: {
          orderBy: { createdAt: 'desc' },
          include: { doctor: { select: { id: true, name: true, role: true } } },
        },
        assignments: {
          orderBy: { createdAt: 'desc' },
          include: {
            assignedTo: { select: { id: true, name: true, role: true } },
            assignedBy: { select: { id: true, name: true, role: true } },
          },
        },
        emailLogs: { orderBy: { createdAt: 'desc' } },
      },
    })

    if (!enquiry) {
      return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 })
    }

    if (guard.user.role === 'DOCTOR' && enquiry.assignedToId !== guard.user.userId) {
      return NextResponse.json(
        { error: 'Access restricted to enquiries assigned to your clinician account.' },
        { status: 403 }
      )
    }

    const decryptedNotes = enquiry.notes.map((n) => ({
      ...n,
      content: decryptSensitiveText(n.content, n.isEncrypted),
    }))

    return NextResponse.json({
      success: true,
      data: {
        ...enquiry,
        message: enquiry.message
          ? decryptSensitiveText(enquiry.message, enquiry.isMessageEncrypted)
          : null,
        notes: decryptedNotes,
      },
    })
  } catch (err) {
    console.error('Get Consultation Detail Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to load consultation enquiry.' }, { status: 500 })
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'enquiries.update_status')
  if (!guard.authorized) return guard.response

  try {
    const existing = await prisma.appointmentEnquiry.findFirst({
      where: { id: params.id, deletedAt: null },
    })
    if (!existing) {
      return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 })
    }

    if (guard.user.role === 'DOCTOR' && existing.assignedToId !== guard.user.userId) {
      return NextResponse.json(
        { error: 'Doctors may update only consultation requests assigned to them.' },
        { status: 403 }
      )
    }

    const body = await req.json().catch(() => null)
    const parsed = updateConsultationSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid update payload.' },
        { status: 400 }
      )
    }

    const input = parsed.data
    if (input.assignedToId !== undefined && !hasPermission(guard.user.role, 'enquiries.assign')) {
      return NextResponse.json({ error: 'Permission denied to reassign staff.' }, { status: 403 })
    }

    if (input.closeEnquiry && !hasPermission(guard.user.role, 'enquiries.close')) {
      return NextResponse.json({ error: 'Permission denied to close enquiries.' }, { status: 403 })
    }

    if (input.assignedToId) {
      const targetUser = await prisma.adminUser.findFirst({
        where: { id: input.assignedToId, isActive: true },
      })
      if (!targetUser) {
        return NextResponse.json({ error: 'Selected assignee does not exist or is inactive.' }, { status: 400 })
      }
    }

    const nextStatus = input.closeEnquiry ? 'CLOSED' : input.status ?? existing.status

    const updated = await prisma.$transaction(async (tx) => {
      const record = await tx.appointmentEnquiry.update({
        where: { id: existing.id },
        data: {
          status: nextStatus,
          assignedToId: input.assignedToId !== undefined ? input.assignedToId : existing.assignedToId,
          nextFollowUpAt:
            input.nextFollowUpAt !== undefined
              ? input.nextFollowUpAt
                ? new Date(input.nextFollowUpAt)
                : null
              : existing.nextFollowUpAt,
          coordinatorNotes:
            input.coordinatorNotes !== undefined
              ? input.coordinatorNotes
              : existing.coordinatorNotes,
          closedAt: nextStatus === 'CLOSED' ? new Date() : nextStatus === 'CANCELLED' ? existing.closedAt : null,
        },
        include: {
          assignedTo: { select: { id: true, name: true, email: true, role: true } },
        },
      })

      if (input.assignedToId && input.assignedToId !== existing.assignedToId) {
        await tx.enquiryAssignment.create({
          data: {
            targetType: 'CONSULTATION',
            enquiryId: existing.id,
            assignedToId: input.assignedToId,
            assignedById: guard.user.userId,
          },
        })
      }

      return record
    })

    await writeAuditLog({
      action: 'UPDATE_CONSULTATION_ENQUIRY',
      entity: 'AppointmentEnquiry',
      entityId: existing.id,
      performedBy: guard.user.userId,
      details: `status=${existing.status}->${updated.status}${
        input.assignedToId !== undefined ? `; assignedTo=${updated.assignedToId || 'none'}` : ''
      }`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({
      success: true,
      data: {
        ...updated,
        message: updated.message
          ? decryptSensitiveText(updated.message, updated.isMessageEncrypted)
          : null,
      },
    })
  } catch (err) {
    console.error('Update Consultation Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to update consultation enquiry.' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'enquiries.delete')
  if (!guard.authorized) return guard.response

  try {
    const existing = await prisma.appointmentEnquiry.findUnique({ where: { id: params.id } })
    if (!existing) {
      return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 })
    }

    const hardDelete = new URL(req.url).searchParams.get('hard') === 'true'
    if (hardDelete) {
      await prisma.appointmentEnquiry.delete({ where: { id: existing.id } })
    } else {
      await prisma.appointmentEnquiry.update({
        where: { id: existing.id },
        data: { deletedAt: new Date(), status: 'CLOSED', closedAt: new Date() },
      })
    }

    await writeAuditLog({
      action: hardDelete ? 'HARD_DELETE_CONSULTATION' : 'SOFT_DELETE_CONSULTATION',
      entity: 'AppointmentEnquiry',
      entityId: existing.id,
      performedBy: guard.user.userId,
      details: `PDPL retention deletion (${existing.referenceCode || existing.id})`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Delete Consultation Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to delete enquiry.' }, { status: 500 })
  }
}
