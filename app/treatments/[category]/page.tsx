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
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { TREATMENT_CATEGORY_IMAGES, SITE_IMAGES } from '@/lib/images'
import treatmentsData from '@/data/treatments.json'

interface CategoryPageProps {
  params: {
    category: string
  }
}

export function generateStaticParams() {
  return treatmentsData.map((cat) => ({
    category: cat.slug,
  }))
}

export function generateMetadata({ params }: CategoryPageProps) {
  const category = treatmentsData.find(
    (c) => c.slug === params.category || c.id === params.category
  )
  if (!category) return { title: 'Treatment Category Not Found' }

  return {
    title: `${category.name} in Dubai | Dr. Matt Stefanelli, MD, FEBOPRAS`,
    description: `${category.description} Performed by French & European Board-Certified Plastic Surgeon Dr. Matt Stefanelli at FMC Medical Center, Dubai.`,
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = treatmentsData.find(
    (c) => c.slug === params.category || c.id === params.category
  )

  if (!category) {
    notFound()
  }

  const categoryImage = TREATMENT_CATEGORY_IMAGES[category.slug] || SITE_IMAGES.homeHero

  // Related categories for lateral navigation
  const relatedCategories = treatmentsData
    .filter((c) => c.slug !== category.slug)
    .slice(0, 3)

  // Aggregate FAQs for the category
  const allFaqs = category.procedures.flatMap((p) =>
    (p.faq || []).map((faqItem) => ({
      ...faqItem,
      procedureTitle: p.title,
    }))
  )

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8] text-[#222522]">
      {/* 1. HERO BANNER: Warm Ivory Editorial Banner with Local Photography */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-24 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-[#77766F]">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
                <ChevronRight size={12} />
                <Link href="/treatments" className="hover:text-[#A58C6A] transition-colors">Treatments</Link>
                <ChevronRight size={12} />
                <span className="text-[#222522] font-semibold">{category.name}</span>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold px-2.5 py-1 rounded-sm bg-[#222522] text-[#F4F0E8]">
                    Anatomical Specialization
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] font-semibold px-2.5 py-1 rounded-sm bg-white text-[#A58C6A] border border-[#D9D0C3]">
                    {category.procedures.length} Clinical Procedures
                  </span>
                  <span className="text-xs text-[#77766F] font-mono hidden sm:inline">
                    FMC Medical Center &bull; Dubai, UAE
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight">
                  {category.name}
                </h1>

                {category.tagline && (
                  <p className="text-base sm:text-lg text-[#A58C6A] font-serif italic font-light">
                    &ldquo;{category.tagline}&rdquo;
                  </p>
                )}

                <p className="text-sm sm:text-base text-[#77766F] leading-relaxed max-w-2xl font-light">
                  {category.description}
                </p>
              </div>

              {/* Quick clinical overview stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-white border border-[#D9D0C3] p-3.5 rounded-sm shadow-subtle">
                  <p className="text-[10px] text-[#77766F] uppercase tracking-wider font-semibold">Procedures</p>
                  <p className="text-lg font-serif font-medium text-[#222522]">{category.procedures.length} Available</p>
                </div>
                <div className="bg-white border border-[#D9D0C3] p-3.5 rounded-sm shadow-subtle">
                  <p className="text-[10px] text-[#77766F] uppercase tracking-wider font-semibold">Philosophy</p>
                  <p className="text-sm font-serif font-medium text-[#222522]">French Touch</p>
                </div>
                <div className="bg-white border border-[#D9D0C3] p-3.5 rounded-sm shadow-subtle">
                  <p className="text-[10px] text-[#77766F] uppercase tracking-wider font-semibold">Safety Protocol</p>
                  <p className="text-sm font-serif font-medium text-[#222522]">Ultrasound</p>
                </div>
                <div className="bg-white border border-[#D9D0C3] p-3.5 rounded-sm shadow-subtle">
                  <p className="text-[10px] text-[#77766F] uppercase tracking-wider font-semibold">Accreditation</p>
                  <p className="text-sm font-serif font-medium text-[#222522]">FEBOPRAS</p>
                </div>
              </div>
            </div>

            {/* Department Hero Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-card group">
                <Image
                  src={categoryImage.src}
                  alt={categoryImage.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A] bg-[#222522]/90 px-2 py-0.5 rounded-sm border border-[#333733]">
                    Clinical Discipline
                  </span>
                  <p className="text-sm font-serif font-medium mt-1 text-[#F4F0E8]">
                    {category.name} &bull; Dr. Matt Stefanelli
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. PROCEDURES LIST — EDITORIAL SECTION */}
      <section className="py-16 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="border-b border-[#D9D0C3] pb-6 space-y-2">
            <span className="text-xs font-mono font-semibold text-[#A58C6A] uppercase tracking-[0.2em]">
              Detailed Clinical Examination
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              Procedures within {category.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#77766F] max-w-2xl font-light">
              Every procedure is customized to the patient&apos;s unique anatomical architecture. Review each clinical technique, its indications, candidate suitability, and recovery expectations.
            </p>
          </div>

          {/* Procedure Rows */}
          <div className="space-y-10">
            {category.procedures.map((proc, index) => {
              return (
                <div
                  key={proc.id}
                  id={proc.slug}
                  className="bg-[#F4F0E8] border border-[#D9D0C3] rounded-sm p-6 sm:p-8 space-y-6 shadow-subtle hover:border-[#A58C6A] transition-all"
                >
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9D0C3] pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono tracking-widest text-[#222522] uppercase px-2.5 py-0.5 bg-white border border-[#D9D0C3] rounded-sm font-semibold">
                          Procedure {index + 1} of {category.procedures.length}
                        </span>
                        <h3 className="font-serif font-medium text-[#222522] text-xl sm:text-2xl">
                          {proc.title}
                        </h3>
                      </div>
                      {proc.titleFr && (
                        <p className="text-xs text-[#77766F] font-serif italic">
                          French Nomenclature: {proc.titleFr}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <Button
                        href={`/treatments/${category.slug}/${proc.slug}`}
                        variant="primary"
                        size="sm"
                      >
                        <span>Full Procedure Guide</span>
                        <ArrowRight size={13} />
                      </Button>
                      <Button
                        href={`/book-consultation?treatment=${encodeURIComponent(proc.title)}`}
                        variant="secondary"
                        size="sm"
                      >
                        Book
                      </Button>
                    </div>
                  </div>

                  {/* Overview */}
                  <p className="text-sm text-[#222522] leading-relaxed font-light">
                    {proc.overview}
                  </p>

                  {/* Clinical 4-Grid Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-[#222522]">
                    <div className="bg-white p-4 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-1.5">
                      <p className="font-semibold text-[#222522] uppercase tracking-wider text-[10px] flex items-center gap-1.5 font-mono">
                        <Stethoscope size={13} className="text-[#A58C6A]" />
                        Addresses
                      </p>
                      <p className="text-[#77766F] leading-relaxed line-clamp-4">{proc.addresses}</p>
                    </div>

                    <div className="bg-white p-4 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-1.5">
                      <p className="font-semibold text-[#222522] uppercase tracking-wider text-[10px] flex items-center gap-1.5 font-mono">
                        <Sparkles size={13} className="text-[#A58C6A]" />
                        Suitability
                      </p>
                      <p className="text-[#77766F] leading-relaxed line-clamp-4">{proc.candidate}</p>
                    </div>

                    <div className="bg-white p-4 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-1.5">
                      <p className="font-semibold text-[#222522] uppercase tracking-wider text-[10px] flex items-center gap-1.5 font-mono">
                        <Clock size={13} className="text-[#A58C6A]" />
                        Recovery
                      </p>
                      <p className="text-[#77766F] leading-relaxed line-clamp-4">{proc.recovery}</p>
                    </div>

                    <div className="bg-white p-4 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-1.5">
                      <p className="font-semibold text-[#222522] uppercase tracking-wider text-[10px] flex items-center gap-1.5 font-mono">
                        <ShieldCheck size={13} className="text-[#A58C6A]" />
                        Safety &amp; Risks
                      </p>
                      <p className="text-[#77766F] leading-relaxed line-clamp-4">{proc.risks}</p>
                    </div>
                  </div>

                  {/* Bottom Strip */}
                  <div className="pt-2 flex flex-wrap items-center justify-between text-xs text-[#77766F] border-t border-[#D9D0C3]">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck size={13} className="text-[#A58C6A]" />
                      <span>FMC Medical Center &bull; Dubai Health Authority Licensed</span>
                    </span>

                    <Link
                      href={buildWhatsAppUrl({ procedureName: proc.title })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A58C6A] font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <WhatsAppIcon size={14} color="#A58C6A" />
                      <span>Ask Confidential Question via WhatsApp</span>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* 3. CATEGORY FAQS */}
      {allFaqs.length > 0 && (
        <section className="py-16 md:py-24 bg-[#F4F0E8] border-b border-[#D9D0C3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                Patient Education
              </span>
              <h2 className="text-3xl font-serif font-normal text-[#222522]">
                Frequently Asked Questions &bull; {category.name}
              </h2>
              <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {allFaqs.slice(0, 6).map((faq, fIdx) => (
                <div
                  key={fIdx}
                  className="bg-white p-5 rounded-sm border border-[#D9D0C3] space-y-2 shadow-subtle hover:border-[#A58C6A] transition-colors"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#A58C6A] font-mono">
                    <span className="font-semibold">{faq.procedureTitle}</span>
                  </div>
                  <h4 className="font-serif font-medium text-base text-[#222522]">
                    {faq.q}
                  </h4>
                  <p className="text-xs text-[#77766F] leading-relaxed font-light">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. LATERAL NAVIGATION: Other Clinical Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
            <h3 className="text-sm font-serif font-medium text-[#222522] uppercase tracking-wider">
              Other Surgical Departments
            </h3>
            <Link
              href="/treatments"
              className="text-xs text-[#A58C6A] hover:underline font-semibold"
            >
              View All 10 Departments &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedCategories.map((relCat) => (
              <Link
                key={relCat.id}
                href={`/treatments/${relCat.slug}`}
                className="bg-[#F4F0E8] p-5 rounded-sm border border-[#D9D0C3] hover:border-[#A58C6A] transition-all space-y-2 group shadow-subtle"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#A58C6A] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-white border border-[#D9D0C3]">
                    {relCat.procedures.length} Procedures
                  </span>
                  <ArrowRight size={12} className="text-[#222522] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="font-serif font-medium text-[#222522] text-base group-hover:text-[#A58C6A] transition-colors">
                  {relCat.name}
                </h4>
                <p className="text-[11px] text-[#77766F] line-clamp-2 font-light">
                  {relCat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
