import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdminApi } from '@/lib/auth'
import { decryptSensitiveText, encryptSensitiveText } from '@/lib/crypto'
import { checkRateLimit } from '@/lib/rate-limit'
import { extractClientIp, generateReferenceCode, requireJsonContentType, verifySameOriginRequest } from '@/lib/security'
import { contactCreateSchema } from '@/lib/validators'

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOriginRequest(req)) {
      return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
    }
    if (!requireJsonContentType(req)) {
      return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 })
    }

    const ip = extractClientIp(req)
    const rate = checkRateLimit(`contact:post:${ip}`, 10, 15 * 60 * 1000)
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many submissions from this address. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
      )
    }

    const rawBody = await req.json().catch(() => null)
    const parsed = contactCreateSchema.safeParse(rawBody)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Name, email, subject, and message are required fields.' },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Honeypot trap
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({ success: true }, { status: 201 })
    }

    // Duplicate guard within 10 minutes
    const tenMinAgo = new Date(Date.now() - 10 * 60 * 1000)
    const duplicate = await prisma.contactMessage.findFirst({
      where: {
        email: data.email,
        subject: data.subject,
        createdAt: { gte: tenMinAgo },
        deletedAt: null,
      },
      select: { id: true, referenceCode: true },
    })

    if (duplicate) {
      return NextResponse.json(
        {
          error: `An enquiry with this subject was already received moments ago (Ref: ${duplicate.referenceCode || duplicate.id}).`,
        },
        { status: 409 }
      )
    }

    const isConfidential = data.enquiryType === 'CONFIDENTIAL_QUERY'
    const referenceCode = generateReferenceCode(isConfidential ? 'CFQ' : 'CNT')
    const encrypted = encryptSensitiveText(data.message)

    const contactMsg = await prisma.contactMessage.create({
      data: {
        referenceCode,
        enquiryType: data.enquiryType,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: encrypted.ciphertext,
        isEncrypted: encrypted.isEncrypted,
        status: 'NEW',
        isRead: false,
        followUpStatus: 'NEW',
        consentAgreed: Boolean(data.consentAgreed),
        consentTimestamp: data.consentAgreed ? new Date() : null,
      },
    })

    return NextResponse.json(
      {
        success: true,
        messageId: contactMsg.id,
        referenceCode,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Contact API Error:', error instanceof Error ? error.message : 'unknown')
    return NextResponse.json(
      { error: 'Unable to save contact message.' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req)
  if (!guard.authorized) return guard.response

  try {
    const { searchParams } = new URL(req.url)
    const enquiryType = searchParams.get('enquiryType')?.trim() || ''
    const status = searchParams.get('status')?.trim() || ''
    const q = searchParams.get('q')?.trim() || ''
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
    const pageSize = Math.min(100, Math.max(1, parseInt(searchParams.get('pageSize') || '20', 10) || 20))

    const where: Record<string, unknown> = { deletedAt: null }

    if (enquiryType === 'CONFIDENTIAL_QUERY' || enquiryType === 'GENERAL_CONTACT') {
      where.enquiryType = enquiryType
    }

    if (status === 'NEW' || status === 'CONTACTED' || status === 'CLOSED') {
      where.followUpStatus = status
    }

    if (q) {
      where.OR = [
        { fullName: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
        { phone: { contains: q, mode: 'insensitive' } },
        { subject: { contains: q, mode: 'insensitive' } },
        { referenceCode: { contains: q, mode: 'insensitive' } },
      ]
    }

    const [total, items] = await Promise.all([
      prisma.contactMessage.count({ where }),
      prisma.contactMessage.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          id: true,
          referenceCode: true,
          enquiryType: true,
          fullName: true,
          email: true,
          phone: true,
          subject: true,
          message: true,
          isEncrypted: true,
          isRead: true,
          followUpStatus: true,
          closedAt: true,
          createdAt: true,
        },
      }),
    ])

    const decrypted = items.map((item) => ({
      id: item.id,
      referenceCode: item.referenceCode,
      enquiryType: item.enquiryType,
      fullName: item.fullName,
      email: item.email,
      phone: item.phone,
      subject: item.subject,
      message: decryptSensitiveText(item.message, item.isEncrypted),
      isRead: item.isRead,
      status:
        item.followUpStatus === 'CONTACTED' || item.followUpStatus === 'CLOSED'
          ? item.followUpStatus
          : 'NEW',
      closedAt: item.closedAt,
      createdAt: item.createdAt,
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
    console.error('Get Contact Messages Error:', error instanceof Error ? error.message : 'unknown')
    return NextResponse.json({ error: 'Unable to retrieve messages.' }, { status: 500 })
  }
}
