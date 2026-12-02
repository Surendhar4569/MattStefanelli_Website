import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { extractClientIp, verifySameOriginRequest, writeAuditLog } from '@/lib/security'
import { scheduleAppointmentSchema } from '@/lib/validators'

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, 'enquiries.read_assigned')
  if (!guard.authorized) return guard.response

  try {
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')?.trim() || '' // 'PROPOSED', 'CONFIRMED', 'COMPLETED', 'CANCELLED'

    const where: Record<string, unknown> = {}
    if (guard.user.role === 'DOCTOR') {
      where.OR = [
        { doctorId: guard.user.userId },
        { enquiry: { assignedToId: guard.user.userId } },
      ]
    }
    if (status && status !== 'ALL') {
      where.status = status
    }

    const appointments = await prisma.consultationAppointment.findMany({
      where,
      orderBy: { scheduledStart: 'asc' },
      take: 100,
      include: {
        doctor: { select: { id: true, name: true, role: true } },
        enquiry: {
          select: {
            id: true,
            referenceCode: true,
            fullName: true,
            email: true,
            phone: true,
            treatmentName: true,
            status: true,
          },
        },
      },
    })

    return NextResponse.json({ success: true, count: appointments.length, data: appointments })
  } catch (err) {
    console.error('List Consultations Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to retrieve consultation slots.' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  if (!verifySameOriginRequest(req)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 })
  }

  const guard = await requireAdminApi(req, 'enquiries.schedule_consultation')
  if (!guard.authorized) return guard.response

  try {
    const body = await req.json().catch(() => null)
    const parsed = scheduleAppointmentSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid consultation slot payload.' },
        { status: 400 }
      )
    }

    const data = parsed.data
    const enquiry = await prisma.appointmentEnquiry.findFirst({
      where: { id: data.enquiryId, deletedAt: null },
    })
    if (!enquiry) {
      return NextResponse.json({ error: 'Consultation enquiry not found.' }, { status: 404 })
    }

    if (guard.user.role === 'DOCTOR' && enquiry.assignedToId !== guard.user.userId) {
      return NextResponse.json({ error: 'Access denied.' }, { status: 403 })
    }

    // Critical clinical safety rule: slot is CONFIRMED ONLY if verifiedBooked === true AND bookingReference is supplied
    if (data.status === 'CONFIRMED' && (!data.verifiedBooked || !data.bookingReference)) {
      return NextResponse.json(
        {
          error:
            'A consultation cannot be marked CONFIRMED without verified clinic slot confirmation and a booking reference.',
        },
        { status: 400 }
      )
    }

    const effectiveStatus = data.status || (data.verifiedBooked && data.bookingReference ? 'CONFIRMED' : 'PROPOSED')

    const created = await prisma.$transaction(async (tx) => {
      const appt = await tx.consultationAppointment.create({
        data: {
          enquiryId: enquiry.id,
          doctorId: data.doctorId || enquiry.assignedToId || null,
          scheduledStart: new Date(data.scheduledStart),
          scheduledEnd: data.scheduledEnd ? new Date(data.scheduledEnd) : null,
          consultationFormat: data.consultationFormat,
          location:
            data.location ||
            (data.consultationFormat === 'ONLINE_VIDEO'
              ? 'Secure Video Consultation'
              : 'FMC Medical Center, Villa 5, Al Wasl Road, Dubai'),
          verifiedBooked: Boolean(data.verifiedBooked && data.bookingReference),
          bookingReference: data.bookingReference || null,
          status: effectiveStatus,
          notes: data.notes || null,
        },
        include: {
          doctor: { select: { id: true, name: true, role: true } },
        },
      })

      if (effectiveStatus === 'CONFIRMED') {
        await tx.appointmentEnquiry.update({
          where: { id: enquiry.id },
          data: { status: 'CONSULTATION_SCHEDULED' },
        })
      }

      return appt
    })

    await writeAuditLog({
      action: 'SCHEDULE_CONSULTATION_SLOT',
      entity: 'ConsultationAppointment',
      entityId: created.id,
      performedBy: guard.user.userId,
      details: `Enquiry=${enquiry.id}; status=${effectiveStatus}; verifiedBooked=${created.verifiedBooked}`,
      ipAddress: extractClientIp(req),
    })

    return NextResponse.json({ success: true, data: created }, { status: 201 })
  } catch (err) {
    console.error('Schedule Consultation Error:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ error: 'Unable to schedule consultation slot.' }, { status: 500 })
  }
}
