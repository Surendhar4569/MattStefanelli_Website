import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { updateFollowUpSchema } from '@/lib/validators'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'followups.manage')
  if (!guard.authorized) return guard.response

  try {
    const existing = await prisma.followUp.findUnique({ where: { id: params.id } })
    if (!existing) {
      return NextResponse.json({ error: 'Follow-up record not found.' }, { status: 404 })
    }

    if (guard.user.role === 'DOCTOR' && existing.assignedToId !== guard.user.userId) {
      return NextResponse.json({ error: 'Access denied.' }, { status: 403 })
    }

    const body = await req.json().catch(() => null)
    const parsed = updateFollowUpSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid update payload.' },
        { status: 400 }
      )
    }

    const input = parsed.data
    const nextStatus = input.status ?? existing.status
    const nextScheduledAt = input.scheduledAt ? new Date(input.scheduledAt) : existing.scheduledAt

    const updated = await prisma.followUp.update({
      where: { id: existing.id },
      data: {
        status: nextStatus,
        scheduledAt: nextScheduledAt,
        completedAt: nextStatus === 'COMPLETED' ? new Date() : nextStatus === 'PENDING' ? null : existing.completedAt,
        outcome: input.outcome !== undefined ? input.outcome : existing.outcome,
        notes: input.notes !== undefined ? input.notes : existing.notes,
      },
      include: {
        assignedTo: { select: { id: true, name: true, role: true } },
      },
    })

    if (existing.enquiryId && nextStatus === 'COMPLETED') {
      await prisma.appointmentEnquiry.update({
        where: { id: existing.enquiryId },
        data: { nextFollowUpAt: null },
      })
    } else if (existing.contactMessageId && nextStatus === 'COMPLETED') {
      await prisma.contactMessage.update({
        where: { id: existing.contactMessageId },
        data: { nextFollowUpAt: null },
      })
    }

    await writeAuditLog({
      action: 'UPDATE_FOLLOW_UP',
      entity: 'FollowUp',
      entityId: existing.id,
      performedBy: guard.user.userId,
      details: `status=${updated.status}; outcome=${updated.outcome || 'none'}`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({ success: true, data: updated })
  } catch (err) {
    console.error('Update Follow-up Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to update follow-up.' }, { status: 500 })
  }
}
