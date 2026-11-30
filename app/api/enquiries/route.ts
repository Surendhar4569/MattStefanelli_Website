import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      fullName,
      email,
      phone,
      whatsapp,
      country,
      preferredContactMethod,
      preferredLanguage,
      treatmentId,
      consultationType,
      preferredDate,
      preferredTime,
      message,
      consentAgreed,
    } = body

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Full name, email, and phone number are required.' },
        { status: 400 }
      )
    }

    if (!consentAgreed) {
      return NextResponse.json(
        { error: 'Consent to data processing is required.' },
        { status: 400 }
      )
    }

    // Lookup treatment name if treatmentId is provided
    let treatmentName = treatmentId || 'General Plastic Surgery Consultation'
    let categorySlug = 'general'
    if (treatmentId) {
      const treatment = await prisma.treatment.findFirst({
        where: { id: { contains: treatmentId } },
      })
      if (treatment) {
        treatmentName = treatment.title
        categorySlug = treatment.categorySlug
      }
    }

    const enquiry = await prisma.appointmentEnquiry.create({
      data: {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        whatsapp: whatsapp ? whatsapp.trim() : null,
        country: country || 'United Arab Emirates',
        preferredContactMethod: preferredContactMethod || 'WhatsApp',
        preferredLanguage: preferredLanguage || 'en',
        treatmentId: treatmentId || null,
        treatmentName,
        categorySlug,
        consultationType: consultationType || 'IN_PERSON_DUBAI',
        preferredDate: preferredDate || null,
        preferredTime: preferredTime || null,
        message: message ? message.trim() : null,
        consentAgreed: true,
        status: 'PENDING_REVIEW',
      },
    })

    return NextResponse.json(
      {
        success: true,
        enquiryId: enquiry.id,
        message: 'Consultation enquiry successfully received and logged for coordinator review.',
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Enquiry API Error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your enquiry.' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  try {
    const enquiries = await prisma.appointmentEnquiry.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    })
    return NextResponse.json({ success: true, count: enquiries.length, data: enquiries })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve enquiries' }, { status: 500 })
  }
}
