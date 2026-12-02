import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Award,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  Globe,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { DoctorAvatar } from '@/components/ui/DoctorAvatar'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { SITE_IMAGES } from '@/lib/images'
import { SITE_URL } from '@/lib/seo'
import timelineData from '@/data/timeline.json'

export const metadata = {
  title: 'About Dr. Matt Stefanelli | French Plastic Surgeon & Anatomist Dubai',
  description:
    'Biography, French and European boards (CFCPRE, FEBOPRAS), Paris Descartes teaching, societies, and WORLDPLAST service of Dr. Matt Stefanelli.',
  alternates: {
    canonical: `${SITE_URL}/about`,
    languages: {
      'en-AE': `${SITE_URL}/about`,
      'fr-FR': `${SITE_URL}/about?lang=fr`,
    },
  },
}

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* HERO */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#77766F] font-medium font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">About Dr. Matt Stefanelli</span>
              </nav>

              <div className="space-y-3">
                <Badge variant="accent">Medical Biography &amp; Qualifications</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Dr. Matt Stefanelli
                </h1>
                <p className="text-base sm:text-lg text-[#A58C6A] font-medium font-sans">
                  MD (France), MBA in Health Management, FEBOPRAS
                  <br />
                  <span className="text-xs sm:text-sm text-[#77766F] font-normal">
                    Specialist Plastic, Reconstructive &amp; Aesthetic Surgeon &bull; Clinical Anatomist &bull; Bilingual (French &amp; English)
                  </span>
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#222522] leading-relaxed max-w-xl font-light">
                Dividing his clinical work between Paris and Dubai, Dr. Stefanelli combines French and European
                specialist plastic surgery credentials with international anatomical teaching, peer-reviewed surgical
                research, and humanitarian reconstructive service.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button href="/book-consultation" variant="primary" size="md">
                  <span>Request Consultation</span>
                  <ArrowRight size={14} />
                </Button>
                <Button href={buildWhatsAppUrl()} variant="secondary" size="md" external>
                  <span>WhatsApp Concierge</span>
                </Button>
                <Button href="/research-publications" variant="outline" size="md">
                  <span>14 Scientific Papers</span>
                </Button>
              </div>

              <div className="flex items-center gap-2 pt-2 text-xs text-[#77766F]">
                <ShieldCheck size={14} className="text-[#A58C6A] shrink-0" />
                <span>Registered in Paris (CDOM 75) &bull; Licensed by Dubai Health Authority (DHA)</span>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="bg-white border border-[#D9D0C3] p-6 sm:p-8 rounded-sm shadow-subtle space-y-5">
                <div className="p-6 rounded-sm bg-gradient-to-b from-[#FAF8F5] via-[#F4F0E8] to-[#FAF8F5] border border-[#D9D0C3] flex flex-col items-center text-center space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#222522] uppercase px-3 py-1 bg-white rounded-full font-semibold border border-[#D9D0C3] shadow-sm">
                      Paris &bull; Dubai
                    </span>
                    <span className="text-[10px] font-mono tracking-wider text-[#A58C6A] uppercase px-2.5 py-1 bg-white rounded-full font-semibold border border-[#D9D0C3]">
                      FR &bull; EN
                    </span>
                  </div>

                  <div className="py-1">
                    <DoctorAvatar size="2xl" showBadge />
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-2xl font-serif font-normal text-[#222522] leading-tight">
                      Dr. Matt Stefanelli
                    </h2>
                    <p className="text-xs font-mono font-semibold text-[#A58C6A] tracking-wider uppercase">
                      CFCPRE &bull; FEBOPRAS &bull; MBA
                    </p>
                    <p className="text-xs text-[#77766F] max-w-xs mx-auto leading-relaxed pt-0.5">
                      Scientific Director, iClass Anatomy
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 w-full pt-1 text-left">
                    <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                      <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">ISGAPS</span>
                      <span className="text-[11px] text-[#222522] font-medium leading-tight block">Secretary</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                      <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">ISAAMS</span>
                      <span className="text-[11px] text-[#222522] font-medium leading-tight block">President &amp; Co-founder</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                      <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">ISRAD</span>
                      <span className="text-[11px] text-[#222522] font-medium leading-tight block">Secretary</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                      <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">WORLDPLAST</span>
                      <span className="text-[11px] text-[#222522] font-medium leading-tight block">General Secretary</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COHESIVE PROFESSIONAL BIOGRAPHY */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 text-[#222522] leading-relaxed text-sm sm:text-base font-light">
              <Badge variant="accent">Medical &amp; Surgical Profile</Badge>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522] leading-tight">
                French Surgical Training, European Board Recognition &amp; Anatomical Scholarship
              </h2>
              <div className="w-16 h-0.5 bg-[#A58C6A]" />

              <p>
                <strong className="font-semibold text-[#222522]">Dr. Matt Stefanelli</strong> (publishing in peer-reviewed
                medical journals as <em>Matthieu Beustes-Stefanelli</em> or <em>M. Stefanelli</em>) is a French and European
                board-certified plastic, reconstructive, and aesthetic surgeon practicing in Dubai and France. His
                clinical practice spans facial rejuvenation, breast surgery, buttock reshaping, dynamic body
                contouring, intimate surgery, and reconstructive procedures.
              </p>

              <p>
                Dr. Stefanelli earned his Doctor of Medicine (MD) degree in France alongside a Master of Business
                Administration (MBA) in Health Management. His early surgical research began in French plastic and
                hand surgery units—reflected in co-authored publications linked to Saint-Avold, Tours, and Strasbourg
                between 2005 and 2008—before expanding into auricular and nasal reconstruction in collaboration with
                European colleagues in Switzerland and London.
              </p>

              <p>
                He holds specialist qualification through the{' '}
                <strong className="font-semibold text-[#222522]">
                  Collège Français de Chirurgie Plastique Reconstructrice et Esthétique (CFCPRE)
                </strong>{' '}
                and is a Fellow of the{' '}
                <strong className="font-semibold text-[#222522]">
                  European Board of Plastic, Reconstructive and Aesthetic Surgery (FEBOPRAS / EBOPRAS)
                </strong>
                . He maintains medical council registration in Paris (CDOM 75) and practices in Dubai under Dubai Health
                Authority (DHA) specialist licensing at FMC Medical Center, with surgical hospital privileges including
                Quttainah Specialized Hospital.
              </p>

              <p>
                Beyond clinical operating suites, Dr. Stefanelli has taught anatomy in affiliation with Paris Descartes
                University and co-founded <strong className="font-semibold text-[#222522]">iClass Anatomy</strong> in 2014
                with Prof. Christian Dumontier, as well as the Dubai cadaver-training platform{' '}
                <strong className="font-semibold text-[#222522]">IDISSECT</strong>. Conducting consultations fluently in
                both French and English, he welcomes local UAE residents and visiting international patients.
              </p>

              {/* Transparent verification note */}
              <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-5 rounded-sm text-xs text-[#77766F] space-y-2">
                <p className="font-semibold text-[#222522] flex items-center gap-1.5 uppercase tracking-wider text-[11px] font-mono">
                  <ShieldCheck size={14} className="text-[#A58C6A]" />
                  Academic Attribution &amp; Curriculum Details
                </p>
                <p className="leading-relaxed">
                  Specific university graduation dates, complete hospital residency rotations, board-examination dates,
                  DHA license number, and RPPS registration ID are retained for direct publication upon formal client
                  sign-off. In scientific databases, Dr. Stefanelli publishes as{' '}
                  <em className="text-[#222522]">Matthieu Beustes-Stefanelli</em> and should not be confused with
                  unrelated professionals sharing the surname Stefanelli (including musician Matthieu Stefanelli or
                  U.S.-based neurosurgeons).
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.surgicalTheater.src}
                  alt={SITE_IMAGES.surgicalTheater.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-mono text-[#F4F0E8] uppercase tracking-wider px-2.5 py-1 rounded-sm bg-[#222522]/90 border border-[#D9D0C3]/30">
                  Surgical Practice &bull; Dubai
                </span>
              </div>

              <div className="bg-[#FAF8F5] text-[#222522] p-7 sm:p-8 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-6">
                <h3 className="text-xl font-serif font-normal text-[#222522] border-b border-[#D9D0C3] pb-3">
                  Confirmed Credentials &amp; Languages
                </h3>

                <ul className="space-y-4 text-xs sm:text-sm">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F4F0E8] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-0.5">
                      <GraduationCap size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#222522]">MD &amp; MBA in Health Management</p>
                      <p className="text-[#77766F] text-xs">French Faculty of Medicine; Paris Descartes Anatomy Teaching Affiliation</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F4F0E8] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-0.5">
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#222522]">CFCPRE &amp; FEBOPRAS Certifications</p>
                      <p className="text-[#77766F] text-xs">French College &amp; European Board of Plastic Surgery</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F4F0E8] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-0.5">
                      <Award size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#222522]">Medical Licensing &amp; Registration</p>
                      <p className="text-[#77766F] text-xs">Dubai Health Authority (DHA) &bull; CDOM 75 (Paris)</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F4F0E8] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-0.5">
                      <Globe size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#222522]">Consultation Languages</p>
                      <p className="text-[#77766F] text-xs">French (Native) &bull; English (Fluent)</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-[#D9D0C3] p-7 rounded-sm shadow-subtle space-y-4">
                <h4 className="font-serif font-normal text-[#222522] text-xl">
                  Scientific Societies &amp; Executive Roles
                </h4>
                <div className="space-y-3.5 text-xs text-[#222522]">
                  <div className="border-b border-[#D9D0C3]/60 pb-2.5">
                    <p className="font-semibold text-[#222522]">Secretary</p>
                    <p className="text-[#77766F]">ISGAPS &mdash; International Society of Genital Aesthetic Plastic Surgery</p>
                  </div>
                  <div className="border-b border-[#D9D0C3]/60 pb-2.5">
                    <p className="font-semibold text-[#222522]">Secretary</p>
                    <p className="text-[#77766F]">ISRAD &mdash; International Society of Reconstructive &amp; Aesthetic Dermatology</p>
                  </div>
                  <div className="border-b border-[#D9D0C3]/60 pb-2.5">
                    <p className="font-semibold text-[#222522]">Executive / Secretary</p>
                    <p className="text-[#77766F]">AESTHETICUS &mdash; International Society of UltraSound in Aesthetics &amp; Plastic Surgery</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#222522]">Co-founder &amp; President</p>
                    <p className="text-[#77766F]">ISAAMS &mdash; International Society of Anatomy for Aesthetic Medicine &amp; Surgery</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOCUMENTED TIMELINE 2005 - 2026 */}
      <section className="py-20 lg:py-24 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="accent">Published &amp; Academic Record</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              Documented Career Milestones (2005&ndash;2026)
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
            <p className="text-xs sm:text-sm text-[#77766F]">
              Chronological overview grounded in indexed medical literature, society roles, and international faculty records.
            </p>
          </div>

          <div className="relative border-l-2 border-[#D9D0C3] ml-4 sm:ml-32 space-y-10 pl-6 sm:pl-8 py-4">
            {timelineData.map((milestone, idx) => (
              <div key={idx} className="relative group">
                <span className="hidden sm:block absolute -left-36 top-1 text-xs font-bold font-mono text-[#A58C6A] text-right w-24">
                  {milestone.year}
                </span>

                <div className="absolute -left-[31px] top-2 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#A58C6A] group-hover:scale-125 transition-transform" />

                <div className="bg-white border border-[#D9D0C3] p-6 sm:p-7 rounded-sm shadow-subtle space-y-2 group-hover:border-[#A58C6A] transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="sm:hidden text-xs font-bold font-mono text-[#222522] bg-[#F4F0E8] px-2 py-0.5 rounded border border-[#D9D0C3]">
                      {milestone.year}
                    </span>
                    <span className="text-xs font-bold font-mono text-[#A58C6A] uppercase tracking-wider">
                      {milestone.organization}
                    </span>
                    <span className="text-[11px] text-[#77766F]">{milestone.location}</span>
                  </div>

                  <h3 className="font-serif font-normal text-xl text-[#222522]">{milestone.title}</h3>

                  <p className="text-xs sm:text-sm text-[#222522] font-light leading-relaxed">
                    {milestone.description}
                  </p>

                  <div className="pt-2 flex items-center gap-1.5 text-[11px] text-[#A58C6A] font-medium font-mono">
                    <CheckCircle2 size={12} />
                    <span>Documented Academic / Clinical Record</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORLDPLAST HUMANITARIAN SERVICE */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#222522] text-[#F4F0E8] rounded-sm p-8 sm:p-12 lg:p-14 space-y-10 border border-[#D9D0C3]/20 shadow-corporate">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#A58C6A] uppercase px-3 py-1 bg-white/5 rounded-full border border-[#A58C6A]/40 font-semibold">
                    Humanitarian Service
                  </span>
                  <span className="text-xs text-[#D9D0C3]/30">&bull;</span>
                  <span className="text-xs text-[#D9D0C3] uppercase tracking-wider font-semibold font-mono">
                    WORLDPLAST Charity Foundation
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#F4F0E8] leading-tight">
                  Reconstructive Surgical Missions Worldwide
                </h2>

                <p className="text-sm sm:text-base text-[#D9D0C3] leading-relaxed font-light">
                  As Co-founder and General Secretary of the <strong className="text-white font-medium">WORLDPLAST Charity Foundation</strong>,
                  Dr. Matt Stefanelli participates in volunteer plastic and reconstructive missions delivering surgical care
                  and collaborative training in <strong className="text-white font-medium">Africa</strong>,{' '}
                  <strong className="text-white font-medium">South America</strong>, and <strong className="text-white font-medium">Asia</strong>.
                </p>
              </div>

              <div className="lg:col-span-4 relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3]/30">
                <Image
                  src={SITE_IMAGES.anatomyEducation.src}
                  alt={SITE_IMAGES.anatomyEducation.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 350px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/90 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono uppercase text-[#F4F0E8] bg-[#222522]/90 px-2.5 py-1 rounded-sm border border-[#D9D0C3]/30">
                  Reconstructive Anatomy
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#D9D0C3]/20 text-xs">
              <div className="space-y-1.5 bg-white/5 p-4 rounded-sm border border-white/5">
                <p className="font-semibold uppercase tracking-wider text-sm font-mono text-[#A58C6A]">Africa</p>
                <p className="text-[#D9D0C3] font-light leading-relaxed">
                  Volunteer reconstructive surgery for congenital anomalies and post-burn contractures.
                </p>
              </div>
              <div className="space-y-1.5 bg-white/5 p-4 rounded-sm border border-white/5">
                <p className="font-semibold uppercase tracking-wider text-sm font-mono text-[#A58C6A]">South America</p>
                <p className="text-[#D9D0C3] font-light leading-relaxed">
                  Facial and extremity reconstructive collaborations alongside regional teams.
                </p>
              </div>
              <div className="space-y-1.5 bg-white/5 p-4 rounded-sm border border-white/5">
                <p className="font-semibold uppercase tracking-wider text-sm font-mono text-[#A58C6A]">Asia</p>
                <p className="text-[#D9D0C3] font-light leading-relaxed">
                  Pro bono reconstructive procedures and peer surgical knowledge exchange.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
