import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { decryptSensitiveText } from '@/lib/crypto'
import { extractClientIp, requireJsonContentType, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { updateEnquiryStatusSchema } from '@/lib/validators'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const guard = await requireAdminApi(req)
  if (!guard.authorized) return guard.response

  try {
    const enquiry = await prisma.appointmentEnquiry.findFirst({
      where: { id: params.id, deletedAt: null },
    })

    if (!enquiry) {
      return NextResponse.json({ error: 'Consultation enquiry not found.' }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: {
        ...enquiry,
        status: enquiry.status === 'CONTACTED' || enquiry.status === 'CLOSED' ? enquiry.status : 'NEW',
        message: enquiry.message
          ? decryptSensitiveText(enquiry.message, enquiry.isMessageEncrypted)
          : null,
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
  if (!requireJsonContentType(req)) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 })
  }

  const guard = await requireAdminApi(req)
  if (!guard.authorized) return guard.response

  try {
    const existing = await prisma.appointmentEnquiry.findFirst({
      where: { id: params.id, deletedAt: null },
    })
    if (!existing) {
      return NextResponse.json({ error: 'Consultation enquiry not found.' }, { status: 404 })
    }

    const body = await req.json().catch(() => null)
    const parsed = updateEnquiryStatusSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid status update payload.' },
        { status: 400 }
      )
    }

    const nextStatus = parsed.data.status
    const updated = await prisma.appointmentEnquiry.update({
      where: { id: existing.id },
      data: {
        status: nextStatus,
        closedAt: nextStatus === 'CLOSED' ? new Date() : null,
      },
    })

    await writeAuditLog({
      action: 'UPDATE_CONSULTATION_STATUS',
      entity: 'AppointmentEnquiry',
      entityId: existing.id,
      performedBy: guard.user.userId,
      details: `status=${existing.status}->${updated.status}`,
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
    console.error('Update Consultation Status Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to update consultation status.' }, { status: 500 })
  }
}
