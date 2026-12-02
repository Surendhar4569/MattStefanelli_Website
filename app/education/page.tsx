import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { CheckCircle2, ChevronRight, ExternalLink, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SITE_IMAGES } from '@/lib/images'
import { SITE_URL, generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Education, iClass Anatomy & Global Activities | Dr. Matt Stefanelli',
  description:
    'Education roles of Dr. Matt Stefanelli: Co-founder and Scientific Director of iClass Anatomy, IDISSECT Dubai cadaver workshops, ISAAMS, and WORLDPLAST.',
  alternates: {
    canonical: `${SITE_URL}/education`,
    languages: {
      'en-AE': `${SITE_URL}/education`,
      'fr-FR': `${SITE_URL}/education?lang=fr`,
    },
  },
}

export default function EducationPage() {
  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Education & Global Activities', url: '/education' },
  ])

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* HERO */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#77766F] font-medium font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">
                  Home
                </Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">Education &amp; Global Activities</span>
              </nav>

              <div className="space-y-3">
                <Badge variant="accent">Anatomical Teaching &amp; Peer Training</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Medical Education &amp; International Activities
                </h1>
                <p className="text-sm sm:text-base text-[#222522] max-w-2xl leading-relaxed font-light">
                  In plastic surgery and injectable aesthetics, practical clinical safety depends directly on how well
                  practitioners visualize deeper vascular, neural, and fascial layers. Dr. Matt Stefanelli devotes a
                  major part of his professional work to cadaveric anatomy instruction, live surgical teaching,
                  scientific societies, and reconstructive outreach.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://iclassanatomy.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] px-5 py-3 rounded-sm text-xs font-semibold tracking-wider uppercase transition-colors shadow-subtle font-sans"
                >
                  <span>Visit iClass Anatomy</span>
                  <ExternalLink size={13} />
                </a>
                <Button href="/research-publications" variant="outline" size="md">
                  <span>View 14 Scientific Papers</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.education.src}
                  alt={SITE_IMAGES.education.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/90 px-2.5 py-1 rounded-sm border border-[#D9D0C3]/30">
                    Peer Symposiums
                  </span>
                  <p className="text-base font-serif font-normal mt-1.5 text-white">
                    iClass Anatomy &amp; International Faculty
                  </p>
                  <p className="text-[11px] text-[#D9D0C3] font-light">
                    Surgical and injectable anatomy workshops for physicians worldwide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ICLASS ANATOMY & IDISSECT */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 text-[#222522] leading-relaxed text-sm sm:text-base font-light">
              <Badge variant="accent">Co-Founded April 2014</Badge>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522] leading-tight">
                iClass Anatomy: Linking Cadaver Dissection to Everyday Clinical Safety
              </h2>
              <div className="w-16 h-0.5 bg-[#A58C6A]" />

              <p>
                In April 2014, Dr. Matt Stefanelli co-founded <strong className="font-semibold text-[#222522]">iClass Anatomy</strong>{' '}
                together with Prof. Christian Dumontier (MD, PhD), drawing upon university anatomical teaching roots in
                France (including affiliations with Paris Descartes University). The initiative grew out of a shared
                clinical observation: aesthetic practitioners routinely perform facial injections and thread placements
                without sufficient three-dimensional familiarity with underlying arterial branches and fascial compartments.
              </p>

              <p>
                Serving as <strong className="font-semibold text-[#222522]">Scientific Director</strong>, Dr. Stefanelli
                oversees structured fresh-frozen cadaveric dissection training, live demonstration courses, and educational
                programs spanning Paris, Dubai, and partner training centers internationally. Teaching modules cover
                layer-by-layer facial danger zones, thread vectors, gluteal vascular boundaries, and management of
                vascular complications.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#FAF8F5] p-5 border border-[#D9D0C3] rounded-sm">
                  <p className="font-serif font-normal text-[#222522] text-base">ISAAMS Presidency</p>
                  <p className="text-xs text-[#77766F] mt-1 font-light leading-relaxed">
                    Co-founder and President of the International Society of Anatomy for Aesthetic Medicine and Surgery (ISAAMS), dedicated to clinical anatomy standards.
                  </p>
                </div>
                <div className="bg-[#FAF8F5] p-5 border border-[#D9D0C3] rounded-sm">
                  <p className="font-serif font-normal text-[#222522] text-base">Ultrasound &amp; Cadaver Synergy</p>
                  <p className="text-xs text-[#77766F] mt-1 font-light leading-relaxed">
                    Integrates real-time ultrasound visualization alongside cadaver layers—aligning with his executive role in AESTHETICUS.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.anatomyEducation.src}
                  alt={SITE_IMAGES.anatomyEducation.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-mono text-[#F4F0E8] uppercase tracking-wider px-2.5 py-1 rounded-sm bg-[#222522]/90 border border-[#D9D0C3]/30">
                  IDISSECT Dubai Workshops
                </span>
              </div>

              <div className="bg-[#FAF8F5] text-[#222522] p-6 sm:p-7 rounded-sm shadow-subtle space-y-3 border border-[#D9D0C3]">
                <h3 className="text-xl font-serif font-normal text-[#222522]">IDISSECT Dubai</h3>
                <p className="text-xs sm:text-sm text-[#222522] leading-relaxed font-light">
                  Co-founded and directed by Dr. Stefanelli in Dubai, <strong className="font-semibold text-[#222522]">IDISSECT</strong>{' '}
                  offers intensive fresh-frozen cadaver dissection workshops paired with live-patient demonstrations
                  for plastic surgeons, dermatologists, and aesthetic doctors practicing across the Gulf region and
                  abroad.
                </p>
                <div className="pt-2 text-xs text-[#77766F] space-y-2">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>Zone-by-zone facial and body cadaver dissection</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>Live anatomical correlation and complication prevention</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>Dedicated specialty tracks including iClass Hand curricula</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL CONGRESSES */}
      <section className="py-20 lg:py-24 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="accent">Scientific Congresses &amp; Collaborations</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              International Conference Faculty &amp; Societies
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
            <p className="text-xs sm:text-sm text-[#77766F]">
              Dr. Stefanelli participates as faculty lecturer, live dissector, and society executive across leading international aesthetic and reconstructive surgery meetings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-7 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#A58C6A] bg-[#FAF8F5] px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                Paris, France
              </span>
              <h3 className="font-serif font-normal text-[#222522] text-xl">IMCAS World Congress</h3>
              <p className="text-xs text-[#77766F] leading-relaxed font-light">
                Contributes anatomy-led lectures and live cadaveric sessions covering facial danger zones, gluteal safety planes, and injectable anatomy.
              </p>
            </div>

            <div className="bg-white p-7 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#A58C6A] bg-[#FAF8F5] px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                Monte Carlo, Monaco
              </span>
              <h3 className="font-serif font-normal text-[#222522] text-xl">AMWC Aesthetic World Congress</h3>
              <p className="text-xs text-[#77766F] leading-relaxed font-light">
                Faculty presentations examining ultrasound-guided aesthetic practice, thread biology, and body-contouring anatomy.
              </p>
            </div>

            <div className="bg-white p-7 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#A58C6A] bg-[#FAF8F5] px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                Middle East &amp; Global
              </span>
              <h3 className="font-serif font-normal text-[#222522] text-xl">Regional Congresses &amp; MEGO</h3>
              <p className="text-xs text-[#77766F] leading-relaxed font-light">
                Active faculty involvement in Dubai and regional Middle Eastern aesthetic forums alongside ISGAPS, ISRAD, and AESTHETICUS society meetings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WORLDPLAST */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#222522] text-[#F4F0E8] rounded-sm p-8 sm:p-12 lg:p-14 space-y-6 border border-[#D9D0C3]/20 shadow-corporate">
            <span className="text-[10px] font-mono tracking-widest text-[#A58C6A] uppercase px-3 py-1 bg-white/5 rounded-full border border-[#A58C6A]/40 font-semibold inline-block">
              Reconstructive Outreach
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#F4F0E8] leading-tight">
              WORLDPLAST Charity Foundation
            </h2>
            <p className="text-sm sm:text-base text-[#D9D0C3] leading-relaxed max-w-3xl font-light">
              As Co-founder and General Secretary of the WORLDPLAST Charity Foundation, Dr. Matt Stefanelli helps
              coordinate volunteer reconstructive surgical missions across Africa, South America, and Asia—applying
              reconstructive training to congenital, burn, and traumatic deformities in underserved communities.
            </p>
            <div className="pt-2">
              <Button href="/about" variant="secondary" size="md">
                <span>Read Full Biography</span>
                <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
