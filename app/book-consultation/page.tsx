import React from 'react'
import Link from 'next/link'
import { Metadata } from 'next'
import { ChevronRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { SITE_URL, generateBreadcrumbSchema } from '@/lib/seo'
import { ConsultationFormClient } from '@/components/booking/ConsultationFormClient'

export const metadata: Metadata = {
  title: 'Request a Consultation | Dr. Matt Stefanelli Dubai',
  description:
    'Submit an in-person consultation request at FMC Medical Center Dubai or arrange a virtual evaluation in English or French with Dr. Matt Stefanelli.',
  alternates: {
    canonical: `${SITE_URL}/book-consultation`,
    languages: {
      'en-AE': `${SITE_URL}/book-consultation`,
      'fr-FR': `${SITE_URL}/book-consultation?lang=fr`,
    },
  },
}

export default function BookConsultationPage() {
  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Book Consultation', url: '/book-consultation' },
  ])

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} className="text-[#A58C6A]" />
            <span className="text-[#222522] font-semibold">Book Consultation</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="accent">English &amp; French Consultations &bull; Dubai &amp; Virtual</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
              Request a Consultation
            </h1>
            <p className="text-base sm:text-lg text-[#222522] max-w-3xl leading-relaxed font-light">
              Arrange an in-person consultation with Dr. Matt Stefanelli at FMC Medical Center in Dubai, or
              request an online video pre-evaluation if you are traveling from abroad. Appointments are confirmed
              directly by our clinic coordinator after reviewing your enquiry.
            </p>
          </div>
        </div>
      </section>

      <ConsultationFormClient />
    </div>
  )
}
