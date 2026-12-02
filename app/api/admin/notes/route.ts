import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { decryptSensitiveText, encryptSensitiveText } from '@/lib/crypto'
import { hasPermission } from '@/lib/rbac'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { createNoteSchema } from '@/lib/validators'

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'notes.internal')
  if (!guard.authorized) return guard.response

  try {
    const body = await req.json().catch(() => null)
    const parsed = createNoteSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid note payload.' },
        { status: 400 }
      )
    }

    const { targetType, targetId, content, isClinical } = parsed.data
    if (isClinical && !hasPermission(guard.user.role, 'notes.clinical')) {
      return NextResponse.json(
        { error: 'Only Doctors or Super Admins may mark notes as clinical review notes.' },
        { status: 403 }
      )
    }

    if (targetType === 'CONSULTATION') {
      const target = await prisma.appointmentEnquiry.findFirst({
        where: { id: targetId, deletedAt: null },
      })
      if (!target) {
        return NextResponse.json({ error: 'Consultation enquiry not found.' }, { status: 404 })
      }
      if (guard.user.role === 'DOCTOR' && target.assignedToId !== guard.user.userId) {
        return NextResponse.json({ error: 'Access denied to unassigned record.' }, { status: 403 })
      }
    } else {
      const target = await prisma.contactMessage.findFirst({
        where: { id: targetId, deletedAt: null },
      })
      if (!target) {
        return NextResponse.json({ error: 'Contact message not found.' }, { status: 404 })
      }
      if (guard.user.role === 'DOCTOR' && target.assignedToId !== guard.user.userId) {
        return NextResponse.json({ error: 'Access denied to unassigned record.' }, { status: 403 })
      }
    }

    const encrypted = isClinical
      ? encryptSensitiveText(content)
      : { ciphertext: content, isEncrypted: false }

    const note = await prisma.enquiryNote.create({
      data: {
        targetType,
        enquiryId: targetType === 'CONSULTATION' ? targetId : null,
        contactMessageId: targetType === 'CONTACT' ? targetId : null,
        authorId: guard.user.userId,
        content: encrypted.ciphertext,
        isClinical,
        isInternal: true,
        isEncrypted: encrypted.isEncrypted,
      },
      include: {
        author: { select: { id: true, name: true, role: true } },
      },
    })

    await writeAuditLog({
      action: isClinical ? 'ADD_CLINICAL_NOTE' : 'ADD_INTERNAL_NOTE',
      entity: targetType === 'CONSULTATION' ? 'AppointmentEnquiry' : 'ContactMessage',
      entityId: targetId,
      performedBy: guard.user.userId,
      details: `Added ${isClinical ? 'clinical' : 'internal'} note`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json(
      {
        success: true,
        data: {
          ...note,
          content: decryptSensitiveText(note.content, note.isEncrypted),
        },
      },
      { status: 201 }
    )
  } catch (err) {
    console.error('Create Note Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to save note.' }, { status: 500 })
  }
}
