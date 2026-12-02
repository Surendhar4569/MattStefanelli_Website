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
    const msg = await prisma.contactMessage.findFirst({
      where: { id: params.id, deletedAt: null },
    })

    if (!msg) {
      return NextResponse.json({ error: 'Message not found.' }, { status: 404 })
    }

    if (msg.enquiryType === 'CONFIDENTIAL_QUERY') {
      await writeAuditLog({
        action: 'VIEW_CONFIDENTIAL_MESSAGE',
        entity: 'ContactMessage',
        entityId: msg.id,
        performedBy: guard.user.userId,
        details: `Viewed confidential query (${msg.referenceCode || msg.id})`,
        ipAddress: extractClientIp(req),
      })
    }

    return NextResponse.json({
      success: true,
      data: {
        id: msg.id,
        referenceCode: msg.referenceCode,
        enquiryType: msg.enquiryType,
        fullName: msg.fullName,
        email: msg.email,
        phone: msg.phone,
        subject: msg.subject,
        message: decryptSensitiveText(msg.message, msg.isEncrypted),
        isRead: msg.isRead,
        status:
          msg.followUpStatus === 'CONTACTED' || msg.followUpStatus === 'CLOSED'
            ? msg.followUpStatus
            : 'NEW',
        closedAt: msg.closedAt,
        createdAt: msg.createdAt,
      },
    })
  } catch (err) {
    console.error('Get Contact Detail Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to load message.' }, { status: 500 })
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
    const existing = await prisma.contactMessage.findFirst({
      where: { id: params.id, deletedAt: null },
    })
    if (!existing) {
      return NextResponse.json({ error: 'Message not found.' }, { status: 404 })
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
    const updated = await prisma.contactMessage.update({
      where: { id: existing.id },
      data: {
        followUpStatus: nextStatus,
        status: nextStatus,
        isRead: nextStatus !== 'NEW',
        closedAt: nextStatus === 'CLOSED' ? new Date() : null,
      },
    })

    await writeAuditLog({
      action:
        existing.enquiryType === 'CONFIDENTIAL_QUERY'
          ? 'UPDATE_CONFIDENTIAL_STATUS'
          : 'UPDATE_CONTACT_STATUS',
      entity: 'ContactMessage',
      entityId: existing.id,
      performedBy: guard.user.userId,
      details: `status=${existing.followUpStatus}->${updated.followUpStatus}`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({
      success: true,
      data: {
        id: updated.id,
        referenceCode: updated.referenceCode,
        enquiryType: updated.enquiryType,
        fullName: updated.fullName,
        email: updated.email,
        phone: updated.phone,
        subject: updated.subject,
        message: decryptSensitiveText(updated.message, updated.isEncrypted),
        isRead: updated.isRead,
        status: updated.followUpStatus,
        closedAt: updated.closedAt,
        createdAt: updated.createdAt,
      },
    })
  } catch (err) {
    console.error('Update Message Status Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to update message status.' }, { status: 500 })
  }
}
