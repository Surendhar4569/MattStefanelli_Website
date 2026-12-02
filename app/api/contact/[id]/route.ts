import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { decryptSensitiveText } from '@/lib/crypto'
import { hasPermission } from '@/lib/rbac'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { updateContactSchema } from '@/lib/validators'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const guard = await requireAdminApi(req, 'confidential.read')
  if (!guard.authorized) return guard.response

  try {
    const msg = await prisma.contactMessage.findFirst({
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

    if (!msg) {
      return NextResponse.json({ error: 'Message not found.' }, { status: 404 })
    }

    if (guard.user.role === 'DOCTOR' && msg.assignedToId !== guard.user.userId) {
      return NextResponse.json(
        { error: 'Confidential messages are restricted to assigned staff.' },
        { status: 403 }
      )
    }

    await writeAuditLog({
      action: 'VIEW_CONFIDENTIAL_MESSAGE',
      entity: 'ContactMessage',
      entityId: msg.id,
      performedBy: guard.user.userId,
      details: `Viewed ${msg.enquiryType} (${msg.referenceCode || msg.id})`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({
      success: true,
      data: {
        ...msg,
        message: decryptSensitiveText(msg.message, msg.isEncrypted),
        notes: msg.notes.map((n) => ({
          ...n,
          content: decryptSensitiveText(n.content, n.isEncrypted),
        })),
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

  const guard = await requireAdminApi(req, 'confidential.manage')
  if (!guard.authorized) return guard.response

  try {
    const existing = await prisma.contactMessage.findFirst({
      where: { id: params.id, deletedAt: null },
    })
    if (!existing) {
      return NextResponse.json({ error: 'Message not found.' }, { status: 404 })
    }

    const body = await req.json().catch(() => null)
    const parsed = updateContactSchema.safeParse(body)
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

    if (input.assignedToId) {
      const targetUser = await prisma.adminUser.findFirst({
        where: { id: input.assignedToId, isActive: true },
      })
      if (!targetUser) {
        return NextResponse.json({ error: 'Assignee not found or inactive.' }, { status: 400 })
      }
    }

    let nextIsRead = existing.isRead
    let nextStatus = existing.status
    if (input.isRead !== undefined) {
      nextIsRead = input.isRead
      nextStatus = input.isRead ? (existing.status === 'REPLIED' ? 'REPLIED' : 'READ') : 'UNREAD'
    } else if (input.status !== undefined) {
      nextStatus = input.status
      nextIsRead = input.status !== 'UNREAD'
    }

    const nextFollowUpStatus = input.closeEnquiry
      ? 'CLOSED'
      : input.followUpStatus ?? existing.followUpStatus

    const updated = await prisma.$transaction(async (tx) => {
      const record = await tx.contactMessage.update({
        where: { id: existing.id },
        data: {
          isRead: nextIsRead,
          status: nextStatus,
          followUpStatus: nextFollowUpStatus,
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
          closedAt: nextFollowUpStatus === 'CLOSED' ? new Date() : null,
        },
        include: {
          assignedTo: { select: { id: true, name: true, email: true, role: true } },
        },
      })

      if (input.assignedToId && input.assignedToId !== existing.assignedToId) {
        await tx.enquiryAssignment.create({
          data: {
            targetType: 'CONTACT',
            contactMessageId: existing.id,
            assignedToId: input.assignedToId,
            assignedById: guard.user.userId,
          },
        })
      }

      return record
    })

    await writeAuditLog({
      action: 'UPDATE_CONFIDENTIAL_MESSAGE',
      entity: 'ContactMessage',
      entityId: existing.id,
      performedBy: guard.user.userId,
      details: `isRead=${updated.isRead}; followUpStatus=${updated.followUpStatus}`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({
      success: true,
      data: {
        ...updated,
        message: decryptSensitiveText(updated.message, updated.isEncrypted),
      },
    })
  } catch (err) {
    console.error('Update Contact Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to update message.' }, { status: 500 })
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
    const existing = await prisma.contactMessage.findUnique({ where: { id: params.id } })
    if (!existing) {
      return NextResponse.json({ error: 'Message not found.' }, { status: 404 })
    }

    const hardDelete = new URL(req.url).searchParams.get('hard') === 'true'
    if (hardDelete) {
      await prisma.contactMessage.delete({ where: { id: existing.id } })
    } else {
      await prisma.contactMessage.update({
        where: { id: existing.id },
        data: { deletedAt: new Date(), followUpStatus: 'CLOSED', closedAt: new Date() },
      })
    }

    await writeAuditLog({
      action: hardDelete ? 'HARD_DELETE_CONTACT' : 'SOFT_DELETE_CONTACT',
      entity: 'ContactMessage',
      entityId: existing.id,
      performedBy: guard.user.userId,
      details: `PDPL retention removal (${existing.referenceCode || existing.id})`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Delete Contact Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to delete message.' }, { status: 500 })
  }
}
