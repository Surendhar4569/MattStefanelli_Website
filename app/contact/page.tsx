import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone, ChevronRight, ExternalLink, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { SITE_IMAGES } from '@/lib/images'
import { SITE_URL, generateBreadcrumbSchema } from '@/lib/seo'
import { ContactFormClient } from '@/components/contact/ContactFormClient'

export const metadata: Metadata = {
  title: 'Contact & Clinic Location in Dubai | Dr. Matt Stefanelli',
  description:
    'Contact Dr. Matt Stefanelli at FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai. Telephone, WhatsApp concierge +971 52 210 0080, and clinic map.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
    languages: {
      'en-AE': `${SITE_URL}/contact`,
      'fr-FR': `${SITE_URL}/contact?lang=fr`,
    },
  },
}

export default function ContactPage() {
  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Contact & Location', url: '/contact' },
  ])

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">
                  Home
                </Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">Contact &amp; Location</span>
              </nav>

              <div className="space-y-3">
                <Badge variant="accent">FMC Medical Center &bull; Umm Suqeim 3, Dubai</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Clinic Contact &amp; Location
                </h1>
                <p className="text-base sm:text-lg text-[#222522] max-w-2xl leading-relaxed font-light">
                  For consultation enquiries, bilingual coordination in English and French, or hospital surgery
                  logistics in Dubai, contact Dr. Matt Stefanelli&apos;s practice concierge directly below.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.clinicExterior.src}
                  alt={SITE_IMAGES.clinicExterior.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/90 px-2.5 py-1 rounded-sm border border-[#D9D0C3]/30">
                    Dubai Practice
                  </span>
                  <p className="text-base font-serif font-normal mt-1.5 text-white">
                    FMC Medical Center, Al Wasl Road
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-[#A58C6A] uppercase tracking-wider block">
                  Consultation &amp; Hospital Venues
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
                  FMC Medical Center
                </h2>
                <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                  Located on Al Wasl Road in Umm Suqeim 3, Dubai. Major surgical procedures requiring inpatient or
                  general-anesthesia operating theater care are scheduled at accredited Dubai hospitals including
                  Quttainah Specialized Hospital.
                </p>
              </div>

              <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.clinicLounge.src}
                  alt={SITE_IMAGES.clinicLounge.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-mono text-[#F4F0E8] uppercase tracking-wider px-2.5 py-1 rounded-sm bg-[#222522]/90 border border-[#D9D0C3]/30">
                  Private Reception Atmosphere
                </span>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-start gap-4 bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] shadow-subtle">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center shrink-0 mt-0.5 text-[#A58C6A]">
                    <MapPin size={18} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-normal text-[#222522] text-base">Clinic Address</p>
                    <p className="text-[#222522] leading-relaxed text-xs sm:text-sm font-light">
                      FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3
                      <br />
                      Dubai, United Arab Emirates
                    </p>
                    <a
                      href="https://www.google.com/maps?q=25.1379751,55.203172"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#A58C6A] font-semibold hover:text-[#222522] pt-1 font-mono"
                    >
                      <span>Open Google Maps</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] shadow-subtle">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center shrink-0 mt-0.5 text-[#A58C6A]">
                    <Building2 size={18} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-normal text-[#222522] text-base">Accredited Surgical Venue</p>
                    <p className="text-[#222522] leading-relaxed text-xs sm:text-sm font-light">
                      Quttainah Specialized Hospital, Dubai (Hospital privileges confirmed in Dubai practice records)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] shadow-subtle">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center shrink-0 mt-0.5 text-[#A58C6A]">
                    <Clock size={18} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-normal text-[#222522] text-base">Operating Hours</p>
                    <p className="text-[#222522] leading-relaxed text-xs sm:text-sm font-light">
                      Saturday &ndash; Thursday: 10:00 &ndash; 20:00 (Clinic baseline hours)
                      <br />
                      Individual consultation days confirmed upon booking request.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] shadow-subtle">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center shrink-0 mt-0.5 text-[#A58C6A]">
                    <Phone size={18} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-normal text-[#222522] text-base">Telephone &amp; WhatsApp</p>
                    <p className="text-[#222522]">
                      <a href="tel:+971522100080" className="hover:text-[#A58C6A] font-mono font-medium text-xs sm:text-sm">
                        +971 52 210 0080
                      </a>
                    </p>
                    <p className="text-[11px] text-[#77766F] font-mono">Practice coordinator &amp; WhatsApp triage</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] shadow-subtle">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center shrink-0 mt-0.5 text-[#A58C6A]">
                    <Mail size={18} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-normal text-[#222522] text-base">Email Enquiries</p>
                    <p className="text-[#222522] font-mono text-xs sm:text-sm">
                      <a href="mailto:drmattstefanelli@gmail.com" className="hover:text-[#A58C6A]">
                        drmattstefanelli@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#222522] text-[#F4F0E8] p-7 sm:p-8 rounded-sm shadow-corporate space-y-4 border border-[#D9D0C3]/20">
                <div className="flex items-center gap-2">
                  <WhatsAppIcon size={18} color="#A58C6A" />
                  <span className="text-xs font-mono font-bold text-[#A58C6A] uppercase tracking-wider">
                    WhatsApp Concierge
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D9D0C3] leading-relaxed font-light">
                  Prefer direct messaging? Contact our medical coordinator via WhatsApp in English or French to enquire about upcoming Dubai consultation dates.
                </p>
                <div className="pt-1">
                  <Button
                    href={buildWhatsAppUrl()}
                    external
                    variant="outline"
                    size="sm"
                    className="w-full justify-center bg-white/5 border-[#A58C6A]/50 text-[#F4F0E8] hover:bg-[#A58C6A] hover:text-[#222522]"
                  >
                    <span>Message on WhatsApp (+971 52 210 0080)</span>
                  </Button>
                </div>
              </div>
            </div>

            <ContactFormClient />
          </div>
        </div>
      </section>

      <section className="bg-[#FAF8F5] text-[#222522] py-12 border-t border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-base font-serif font-normal text-[#222522] flex items-center justify-center md:justify-start gap-2">
              <MapPin size={16} className="text-[#A58C6A]" />
              <span className="font-semibold">FMC Medical Center &mdash; GPS Reference</span>
            </p>
            <p className="text-xs text-[#77766F] font-mono">
              25.1379751, 55.203172 &bull; Al Wasl Road, Umm Suqeim 3, Dubai
            </p>
          </div>
          <a
            href="https://www.google.com/maps?q=25.1379751,55.203172"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] text-xs font-semibold px-5 py-3 rounded-sm transition-colors shadow-subtle font-sans uppercase tracking-wider"
          >
            <span>Open Map Directions</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </section>
    </div>
  )
}
