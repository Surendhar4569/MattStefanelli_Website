import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'

const updateAppointmentSchema = z.object({
  status: z.enum(['PROPOSED', 'CONFIRMED', 'COMPLETED', 'CANCELLED']).optional(),
  verifiedBooked: z.boolean().optional(),
  bookingReference: z.string().trim().max(100).nullable().optional(),
  scheduledStart: z.string().datetime().optional(),
  notes: z.string().trim().max(2000).nullable().optional(),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'enquiries.schedule_consultation')
  if (!guard.authorized) return guard.response

  try {
    const existing = await prisma.consultationAppointment.findUnique({ where: { id: params.id } })
    if (!existing) {
      return NextResponse.json({ error: 'Appointment record not found.' }, { status: 404 })
    }

    if (guard.user.role === 'DOCTOR' && existing.doctorId !== guard.user.userId) {
      return NextResponse.json({ error: 'Access denied.' }, { status: 403 })
    }

    const body = await req.json().catch(() => null)
    const parsed = updateAppointmentSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid appointment update.' },
        { status: 400 }
      )
    }

    const input = parsed.data
    const nextStatus = input.status ?? existing.status
    const nextVerified = input.verifiedBooked ?? existing.verifiedBooked
    const nextRef = input.bookingReference !== undefined ? input.bookingReference : existing.bookingReference

    if (nextStatus === 'CONFIRMED' && (!nextVerified || !nextRef)) {
      return NextResponse.json(
        { error: 'Confirming a consultation slot requires verifiedBooked=true and a bookingReference.' },
        { status: 400 }
      )
    }

    const updated = await prisma.$transaction(async (tx) => {
      const appt = await tx.consultationAppointment.update({
        where: { id: existing.id },
        data: {
          status: nextStatus,
          verifiedBooked: nextVerified,
          bookingReference: nextRef,
          scheduledStart: input.scheduledStart ? new Date(input.scheduledStart) : existing.scheduledStart,
          notes: input.notes !== undefined ? input.notes : existing.notes,
        },
      })

      if (nextStatus === 'COMPLETED') {
        await tx.appointmentEnquiry.update({
          where: { id: existing.enquiryId },
          data: { status: 'CONSULTATION_COMPLETED' },
        })
      } else if (nextStatus === 'CANCELLED') {
        await tx.appointmentEnquiry.update({
          where: { id: existing.enquiryId },
          data: { status: 'CANCELLED' },
        })
      } else if (nextStatus === 'CONFIRMED') {
        await tx.appointmentEnquiry.update({
          where: { id: existing.enquiryId },
          data: { status: 'CONSULTATION_SCHEDULED' },
        })
      }

      return appt
    })

    await writeAuditLog({
      action: 'UPDATE_CONSULTATION_SLOT',
      entity: 'ConsultationAppointment',
      entityId: existing.id,
      performedBy: guard.user.userId,
      details: `status=${existing.status}->${updated.status}; verified=${updated.verifiedBooked}`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({ success: true, data: updated })
  } catch (err) {
    console.error('Update Consultation Slot Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to update consultation slot.' }, { status: 500 })
  }
}
