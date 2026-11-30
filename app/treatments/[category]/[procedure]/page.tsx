import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  ChevronRight,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Phone,
  Layers,
  MapPin,
  Calendar,
  Stethoscope,
  Microscope,
  Award,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { TREATMENT_CATEGORY_IMAGES, SITE_IMAGES } from '@/lib/images'
import treatmentsData from '@/data/treatments.json'

interface ProcedurePageProps {
  params: {
    category: string
    procedure: string
  }
}

export function generateStaticParams() {
  const paths: { category: string; procedure: string }[] = []
  treatmentsData.forEach((cat) => {
    cat.procedures.forEach((proc) => {
      paths.push({
        category: cat.slug,
        procedure: proc.slug,
      })
    })
  })
  return paths
}

export function generateMetadata({ params }: ProcedurePageProps) {
  const category = treatmentsData.find(
    (c) => c.slug === params.category || c.id === params.category
  )
  const procedure = category?.procedures.find(
    (p) => p.slug === params.procedure || p.id === params.procedure
  )

  if (!category || !procedure) {
    return { title: 'Procedure Not Found' }
  }

  return {
    title: `${procedure.title} in Dubai | Dr. Matt Stefanelli, MD, FEBOPRAS`,
    description: `${procedure.overview.slice(0, 155)}... Performed by French Plastic Surgeon Dr. Matt Stefanelli at FMC Medical Center, Dubai.`,
  }
}

export default function ProcedurePage({ params }: ProcedurePageProps) {
  const category = treatmentsData.find(
    (c) => c.slug === params.category || c.id === params.category
  )
  const procedure = category?.procedures.find(
    (p) => p.slug === params.procedure || p.id === params.procedure
  )

  if (!category || !procedure) {
    notFound()
  }

  const categoryImage = TREATMENT_CATEGORY_IMAGES[category.slug] || SITE_IMAGES.homeHero

  // Related sibling procedures
  const siblingProcedures = category.procedures
    .filter((p) => p.slug !== procedure.slug)
    .slice(0, 3)

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8] text-[#222522] pb-16 lg:pb-0">
      {/* 1. HERO SECTION: Warm Ivory Editorial Banner with Local Photography */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-24 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-8 space-y-5">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-[#77766F] flex-wrap">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
                <ChevronRight size={12} />
                <Link href="/treatments" className="hover:text-[#A58C6A] transition-colors">Treatments</Link>
                <ChevronRight size={12} />
                <Link href={`/treatments/${category.slug}`} className="hover:text-[#A58C6A] transition-colors">
                  {category.name}
                </Link>
                <ChevronRight size={12} />
                <span className="text-[#222522] font-semibold">{procedure.title}</span>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold px-2.5 py-1 rounded-sm bg-[#222522] text-[#F4F0E8]">
                    {category.name}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] font-semibold px-2.5 py-1 rounded-sm bg-white text-[#A58C6A] border border-[#D9D0C3]">
                    French Touch Surgical Protocol
                  </span>
                  <span className="text-xs text-[#77766F] font-mono hidden sm:inline">
                    FMC Medical Center &bull; Dubai Health Authority
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522] tracking-tight">
                  {procedure.title}
                </h1>

                {procedure.titleFr && (
                  <p className="text-sm sm:text-base text-[#77766F] font-serif italic">
                    French Surgical Nomenclature: {procedure.titleFr}
                  </p>
                )}

                <p className="text-sm sm:text-base text-[#77766F] leading-relaxed max-w-3xl font-light">
                  {procedure.overview}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <Button
                    href={`/book-consultation?treatment=${encodeURIComponent(procedure.title)}`}
                    variant="primary"
                    size="md"
                  >
                    <span>Request Consultation for This Procedure</span>
                    <ArrowRight size={14} />
                  </Button>

                  <Button
                    href={buildWhatsAppUrl({
                      procedureName: procedure.title,
                    })}
                    variant="secondary"
                    size="md"
                    external
                  >
                    <WhatsAppIcon size={16} color="#A58C6A" />
                    <span>WhatsApp Concierge Triage</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Department / Procedure Imagery Card */}
            <div className="lg:col-span-4 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-card group">
                <Image
                  src={categoryImage.src}
                  alt={procedure.title}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A] bg-[#222522]/90 px-2 py-0.5 rounded-sm border border-[#333733]">
                    Clinical Department
                  </span>
                  <p className="text-xs font-serif font-medium mt-1 text-[#F4F0E8] truncate">
                    {category.name}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. CLINICAL SPECIFICATIONS RIBBON */}
      <section className="bg-white border-b border-[#D9D0C3] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-[#D9D0C3]">
            <div className="pt-2 md:pt-0">
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#77766F] font-semibold">Specialist</p>
              <p className="text-sm font-serif font-medium text-[#222522] mt-0.5">Dr. Matt Stefanelli</p>
              <p className="text-[10px] text-[#77766F]">CFCPRE &bull; FEBOPRAS</p>
            </div>

            <div className="pt-2 md:pt-0">
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#77766F] font-semibold">Clinical Setting</p>
              <p className="text-sm font-serif font-medium text-[#222522] mt-0.5">FMC Medical Center</p>
              <p className="text-[10px] text-[#77766F]">Umm Suqeim 3, Dubai</p>
            </div>

            <div className="pt-2 md:pt-0">
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#77766F] font-semibold">Recovery Window</p>
              <p className="text-sm font-serif font-medium text-[#222522] mt-0.5">
                {procedure.recovery.split(';')[0]}
              </p>
              <p className="text-[10px] text-[#77766F]">Individual healing applies</p>
            </div>

            <div className="pt-2 md:pt-0">
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#77766F] font-semibold">Safety Philosophy</p>
              <p className="text-sm font-serif font-medium text-[#222522] mt-0.5">Anatomical Precision</p>
              <p className="text-[10px] text-[#77766F]">Ultrasound Guidance &bull; No Over-treatment</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN PROCEDURE CONTENT & CLINICAL DETAILS */}
      <section className="py-16 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Content Area (8 cols) */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Overview & Anatomical Approach */}
              <div className="space-y-4">
                <span className="text-xs font-mono font-semibold text-[#A58C6A] uppercase tracking-[0.2em]">
                  Anatomical Approach &amp; Technique
                </span>
                <h2 className="text-3xl font-serif font-normal text-[#222522]">
                  Understanding {procedure.title}
                </h2>
                <div className="w-16 h-0.5 bg-[#A58C6A]" />
                <p className="text-sm sm:text-base text-[#77766F] leading-relaxed font-light">
                  {procedure.overview}
                </p>
              </div>

              {/* What It Addresses & Suitability */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#F4F0E8] p-6 rounded-sm border border-[#D9D0C3] space-y-3 shadow-subtle">
                  <div className="flex items-center gap-2 text-[#222522]">
                    <Stethoscope size={18} className="text-[#A58C6A]" />
                    <h3 className="font-serif font-medium text-base">What It Addresses</h3>
                  </div>
                  <p className="text-xs text-[#77766F] leading-relaxed font-light">
                    {procedure.addresses}
                  </p>
                </div>

                <div className="bg-[#F4F0E8] p-6 rounded-sm border border-[#D9D0C3] space-y-3 shadow-subtle">
                  <div className="flex items-center gap-2 text-[#222522]">
                    <Sparkles size={18} className="text-[#A58C6A]" />
                    <h3 className="font-serif font-medium text-base">Candidate Suitability</h3>
                  </div>
                  <p className="text-xs text-[#77766F] leading-relaxed font-light">
                    {procedure.candidate}
                  </p>
                </div>
              </div>

              {/* Consultation & Surgical Journey */}
              <div className="space-y-4">
                <span className="text-xs font-mono font-semibold text-[#A58C6A] uppercase tracking-[0.2em]">
                  Clinical Protocols
                </span>
                <h3 className="text-2xl font-serif font-normal text-[#222522]">
                  The Consultation &amp; Surgical Journey
                </h3>
                <div className="bg-[#F4F0E8] border border-[#D9D0C3] p-6 rounded-sm shadow-subtle space-y-4 text-xs sm:text-sm text-[#222522]">
                  <p className="leading-relaxed font-light">
                    {procedure.consultationProcess}
                  </p>
                  <div className="pt-2 border-t border-[#D9D0C3] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#77766F]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#A58C6A] shrink-0" />
                      <span>Detailed Anatomical Mapping &amp; Photography</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#A58C6A] shrink-0" />
                      <span>Clear Discussion of Realistic Outcomes</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recovery & Downtime */}
              <div className="space-y-4">
                <span className="text-xs font-mono font-semibold text-[#A58C6A] uppercase tracking-[0.2em]">
                  Post-Operative Care
                </span>
                <h3 className="text-2xl font-serif font-normal text-[#222522]">
                  Recovery, Healing Timeline &amp; Downtime
                </h3>
                <div className="bg-[#F4F0E8] border border-[#D9D0C3] p-6 rounded-sm shadow-subtle space-y-3 text-xs sm:text-sm text-[#222522]">
                  <p className="leading-relaxed font-light">
                    {procedure.recovery}
                  </p>
                  <p className="text-xs text-[#77766F] italic">
                    Note: Recovery periods vary between individuals. Dr. Stefanelli provides a structured post-operative protocol with scheduled follow-ups at FMC Medical Center Dubai.
                  </p>
                </div>
              </div>

              {/* Safety, Risks & Clinical Disclosure */}
              <div className="space-y-4">
                <span className="text-xs font-mono font-semibold text-[#A58C6A] uppercase tracking-[0.2em]">
                  Ethical Medical Practice
                </span>
                <h3 className="text-2xl font-serif font-normal text-[#222522]">
                  Safety Considerations &amp; Clinical Risks
                </h3>
                <div className="bg-[#F4F0E8] border border-[#D9D0C3] p-6 rounded-sm shadow-subtle space-y-3 text-xs text-[#222522]">
                  <div className="flex items-start gap-3">
                    <ShieldCheck size={20} className="text-[#A58C6A] shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <p className="font-semibold text-[#222522] uppercase tracking-wider text-[11px]">
                        DHA Compliant Risk Disclosure
                      </p>
                      <p className="text-[#77766F] leading-relaxed font-light">
                        {procedure.risks}
                      </p>
                      <p className="text-[11px] text-[#77766F] pt-1">
                        All surgical procedures carry inherent risks. During your private consultation, Dr. Stefanelli will examine your medical history to ensure surgical candidacy and minimize risks through anatomical precision.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Procedure FAQs */}
              {procedure.faq && procedure.faq.length > 0 && (
                <div className="space-y-4 pt-4">
                  <span className="text-xs font-mono font-semibold text-[#A58C6A] uppercase tracking-[0.2em]">
                    Patient Clarifications
                  </span>
                  <h3 className="text-2xl font-serif font-normal text-[#222522]">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-3">
                    {procedure.faq.map((item, fIdx) => (
                      <div
                        key={fIdx}
                        className="p-5 rounded-sm border border-[#D9D0C3] bg-[#F4F0E8] shadow-subtle space-y-2 hover:border-[#A58C6A] transition-colors"
                      >
                        <h4 className="font-serif font-medium text-base text-[#222522]">
                          {item.q}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                          {item.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Sidebar: Doctor Card & Consultation Box (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Doctor Credentials Card */}
              <div className="bg-[#F4F0E8] border border-[#D9D0C3] rounded-sm p-6 space-y-4 shadow-subtle sticky top-24">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-sm bg-[#222522] text-[#F4F0E8] flex items-center justify-center font-serif text-lg font-medium shrink-0 border border-[#222522]">
                    MS
                  </div>
                  <div>
                    <h4 className="font-serif font-normal text-[#222522] text-lg">
                      Dr. Matt Stefanelli
                    </h4>
                    <p className="text-xs text-[#A58C6A] font-mono">MD, MBA, FEBOPRAS</p>
                  </div>
                </div>

                <p className="text-xs text-[#77766F] leading-relaxed font-light">
                  French and European Board-Certified Plastic Surgeon. Scientific Director of iClass Anatomy &amp; IDISSECT Dubai.
                </p>

                <div className="space-y-2 pt-2 border-t border-[#D9D0C3] text-xs text-[#222522]">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A]" />
                    <span>French Board Certified (CFCPRE)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A]" />
                    <span>European Board Fellow (FEBOPRAS)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A]" />
                    <span>DHA Licensed Plastic Surgeon</span>
                  </p>
                </div>

                {/* Appointment Box */}
                <div className="pt-4 border-t border-[#D9D0C3] space-y-3">
                  <p className="text-xs font-semibold text-[#222522] uppercase tracking-wider">
                    Schedule In-Person Consultation
                  </p>
                  
                  <Button
                    href={`/book-consultation?treatment=${encodeURIComponent(procedure.title)}`}
                    variant="primary"
                    size="md"
                    className="w-full justify-center"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight size={14} />
                  </Button>

                  <Button
                    href={buildWhatsAppUrl({ procedureName: procedure.title })}
                    variant="outline"
                    size="md"
                    className="w-full justify-center text-[#222522] hover:text-[#A58C6A]"
                    external
                  >
                    <WhatsAppIcon size={16} color="#A58C6A" />
                    <span>WhatsApp Inquiry</span>
                  </Button>

                  <div className="pt-2 text-[11px] text-[#77766F] space-y-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-[#A58C6A]" />
                      <span>FMC Medical Center, Umm Suqeim 3, Dubai</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={12} className="text-[#A58C6A]" />
                      <span>Sat &ndash; Thu: 10:00 &ndash; 20:00 (Fri Closed)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} className="text-[#A58C6A]" />
                      <a href="tel:+971522100080" className="hover:text-[#A58C6A] font-mono">
                        +971 52 210 0080
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. SIBLING PROCEDURES LATERAL NAVIGATION */}
      {siblingProcedures.length > 0 && (
        <section className="py-16 bg-[#F4F0E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
              <h3 className="text-sm font-serif font-medium text-[#222522] uppercase tracking-wider">
                Other Procedures in {category.name}
              </h3>
              <Link
                href={`/treatments/${category.slug}`}
                className="text-xs text-[#A58C6A] hover:underline font-semibold"
              >
                View Category Hub &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {siblingProcedures.map((sibProc) => (
                <Link
                  key={sibProc.id}
                  href={`/treatments/${category.slug}/${sibProc.slug}`}
                  className="bg-white p-5 rounded-sm border border-[#D9D0C3] hover:border-[#A58C6A] transition-all space-y-2 group shadow-subtle"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#A58C6A] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#F4F0E8] border border-[#D9D0C3]">
                      {category.name}
                    </span>
                    <ArrowRight size={12} className="text-[#222522] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="font-serif font-medium text-[#222522] text-base group-hover:text-[#A58C6A] transition-colors">
                    {sibProc.title}
                  </h4>
                  <p className="text-[11px] text-[#77766F] line-clamp-2 font-light">
                    {sibProc.overview}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D9D0C3] p-3 shadow-2xl flex items-center gap-2">
        <Button
          href={`/book-consultation?treatment=${encodeURIComponent(procedure.title)}`}
          variant="primary"
          size="sm"
          className="flex-1 justify-center py-2.5 text-xs font-semibold min-h-[42px]"
        >
          <Calendar size={13} />
          <span>Book Consultation</span>
        </Button>
        <Button
          href={buildWhatsAppUrl({ procedureName: procedure.title })}
          variant="secondary"
          size="sm"
          className="flex-1 justify-center py-2.5 text-xs font-semibold min-h-[42px]"
          external
        >
          <WhatsAppIcon size={15} color="#A58C6A" />
          <span>WhatsApp Triage</span>
        </Button>
      </div>
    </div>
  )
}
