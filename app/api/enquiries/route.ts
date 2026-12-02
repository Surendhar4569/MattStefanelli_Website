import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { decryptSensitiveText, encryptSensitiveText, hashIpForConsent } from '@/lib/crypto'
import { dispatchConsultationEmails } from '@/lib/email'
import { checkRateLimit } from '@/lib/rate-limit'
import { extractClientIp, generateReferenceCode, verifySameOriginRequest } from '@/lib/security'
import { consultationCreateSchema } from '@/lib/validators'

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOriginRequest(req)) {
      return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
    }

    const ip = extractClientIp(req)
    const rate = checkRateLimit(`enquiries:post:${ip}`, 10, 15 * 60 * 1000)
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many consultation submissions from this address. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
      )
    }

    const rawBody = await req.json().catch(() => null)
    const parsed = consultationCreateSchema.safeParse(rawBody)
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || 'Invalid consultation enquiry payload.'
      return NextResponse.json({ error: firstIssue }, { status: 400 })
    }

    const data = parsed.data

    // Anti-spam honeypot field must remain empty
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          message: 'Consultation enquiry received.',
        },
        { status: 201 }
      )
    }

    // Duplicate submission protection within 10 minutes
    const tenMinAgo = new Date(Date.now() - 10 * 60 * 1000)
    const duplicate = await prisma.appointmentEnquiry.findFirst({
      where: {
        email: data.email,
        treatmentId: data.treatmentId || null,
        createdAt: { gte: tenMinAgo },
        deletedAt: null,
      },
      select: { id: true, referenceCode: true },
    })

    if (duplicate) {
      return NextResponse.json(
        {
          error: `A consultation request with this email was already received moments ago (Ref: ${duplicate.referenceCode || duplicate.id}).`,
        },
        { status: 409 }
      )
    }

    // Lookup treatment cleanly without ambiguous matches
    let treatmentName = data.treatmentId || 'General Plastic Surgery Consultation'
    let categorySlug = 'general'
    if (data.treatmentId) {
      const treatment = await prisma.treatment.findFirst({
        where: {
          OR: [
            { slug: data.treatmentId },
            { id: data.treatmentId },
            { id: { endsWith: `__${data.treatmentId}` } },
          ],
        },
      })
      if (treatment) {
        treatmentName = treatment.title
        categorySlug = treatment.categorySlug
      }
    }

    const encryptedMsg = data.message
      ? encryptSensitiveText(data.message)
      : { ciphertext: null, isEncrypted: false }

    const referenceCode = generateReferenceCode('CON')

    const enquiry = await prisma.appointmentEnquiry.create({
      data: {
        referenceCode,
        enquiryType: 'CONSULTATION',
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        whatsapp: data.whatsapp || null,
        country: data.country,
        preferredContactMethod: data.preferredContactMethod,
        preferredLanguage: data.preferredLanguage,
        treatmentId: data.treatmentId || null,
        treatmentName,
        categorySlug,
        consultationType: data.consultationType,
        preferredDate: data.preferredDate || null,
        preferredTime: data.preferredTime || null,
        message: encryptedMsg.ciphertext,
        isMessageEncrypted: encryptedMsg.isEncrypted,
        consentAgreed: true,
        consentTimestamp: new Date(),
        consentIpHash: hashIpForConsent(ip),
        status: 'NEW',
      },
    })

    // Non-blocking email dispatch: DB persistence must never fail due to email provider errors
    let notificationSummary = { clinicStatus: 'SKIPPED', patientStatus: 'SKIPPED' }
    try {
      const res = await dispatchConsultationEmails({
        id: enquiry.id,
        referenceCode,
        fullName: enquiry.fullName,
        email: enquiry.email,
        treatmentName: enquiry.treatmentName,
        consultationType: enquiry.consultationType,
        preferredLanguage: enquiry.preferredLanguage,
        createdAt: enquiry.createdAt,
      })
      notificationSummary = {
        clinicStatus: res.clinicResult.status,
        patientStatus: res.patientResult.status,
      }
    } catch (emailErr) {
      console.error(
        'Consultation email dispatch exception:',
        emailErr instanceof Error ? emailErr.message : 'unknown'
      )
    }

    return NextResponse.json(
      {
        success: true,
        enquiryId: enquiry.id,
        referenceCode,
        notifications: notificationSummary,
        message: 'Consultation enquiry successfully received and logged for coordinator review.',
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Enquiry API Error:', error instanceof Error ? error.message : 'unknown')
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your enquiry.' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  // CRITICAL SECURITY FIX: Strict staff authentication & RBAC enforcement
  const guard = await requireAdminApi(req, 'enquiries.read_assigned')
  if (!guard.authorized) return guard.response

  try {
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')?.trim() || ''
    const q = searchParams.get('q')?.trim() || ''
    const assignedTo = searchParams.get('assignedTo')?.trim() || ''
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
    const pageSize = Math.min(100, Math.max(1, parseInt(searchParams.get('pageSize') || '20', 10) || 20))

    const where: Record<string, unknown> = { deletedAt: null }

    // Doctors strictly see ONLY enquiries assigned to them
    if (guard.user.role === 'DOCTOR') {
      where.assignedToId = guard.user.userId
    } else if (assignedTo === 'UNASSIGNED') {
      where.assignedToId = null
    } else if (assignedTo) {
      where.assignedToId = assignedTo
    }

    if (status && status !== 'ALL') {
      where.status = status
    }

    if (q) {
      where.OR = [
        { fullName: { contains: q } },
        { email: { contains: q } },
        { phone: { contains: q } },
        { treatmentName: { contains: q } },
        { referenceCode: { contains: q } },
        { id: { contains: q } },
      ]
    }

    const [total, items] = await Promise.all([
      prisma.appointmentEnquiry.count({ where }),
      prisma.appointmentEnquiry.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: {
          assignedTo: {
            select: { id: true, name: true, email: true, role: true },
          },
          appointments: {
            orderBy: { createdAt: 'desc' },
            take: 1,
          },
          _count: {
            select: { notes: true, followUps: true },
          },
        },
      }),
    ])

    const decrypted = items.map((item) => ({
      ...item,
      message: item.message ? decryptSensitiveText(item.message, item.isMessageEncrypted) : null,
    }))

    return NextResponse.json({
      success: true,
      count: total,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
      data: decrypted,
    })
  } catch (error) {
    console.error('Get Enquiries Error:', error instanceof Error ? error.message : 'unknown')
    return NextResponse.json({ error: 'Failed to retrieve enquiries.' }, { status: 500 })
  }
}
