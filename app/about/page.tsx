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
  Stethoscope,
  BookOpen,
  Globe,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { DoctorAvatar } from '@/components/ui/DoctorAvatar'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { SITE_IMAGES } from '@/lib/images'
import timelineData from '@/data/timeline.json'

export const metadata = {
  title: 'About Dr. Matt Stefanelli | French Plastic Surgeon & Anatomist Dubai',
  description:
    'Biography and curriculum vitae of Dr. Matt Stefanelli, MD, MBA, FEBOPRAS. French and European board-certified plastic surgeon, anatomist, Scientific Director of iClass Anatomy.',
}

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* Editorial Page Hero — Warm Ivory Canvas with Doctor Profile Avatar Suite */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-[#77766F] font-medium font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">About Dr. Matt</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="accent">Curriculum Vitae &amp; Professional Background</Badge>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Dr. Matt Stefanelli
                </h1>
                <p className="text-base sm:text-lg text-[#A58C6A] font-medium font-sans">
                  MD (France), MBA in Health Management, FEBOPRAS
                  <br />
                  <span className="text-xs sm:text-sm text-[#77766F] font-normal">
                    Specialist Plastic, Reconstructive &amp; Aesthetic Surgeon &bull; Anatomist &amp; Scientific Director
                  </span>
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#222522] leading-relaxed max-w-xl font-light">
                Practicing in Paris and Dubai, Dr. Stefanelli brings over two decades of surgical rigor, anatomical research, and European aesthetic refinement to patient care at FMC Medical Center.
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
                  <span>14 PubMed Papers</span>
                </Button>
              </div>

              {/* Regulatory assurance */}
              <div className="flex items-center gap-2 pt-2 text-xs text-[#77766F]">
                <ShieldCheck size={14} className="text-[#A58C6A] shrink-0" />
                <span>DHA Licensed Specialist Plastic Surgeon &bull; CFCPRE &amp; FEBOPRAS Board Certified</span>
              </div>
            </div>

            {/* Doctor Profile Card with Avatar */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="bg-white border border-[#D9D0C3] p-6 sm:p-8 rounded-sm shadow-subtle space-y-5">
                  <div className="p-6 rounded-sm bg-gradient-to-b from-[#FAF8F5] via-[#F4F0E8] to-[#FAF8F5] border border-[#D9D0C3] flex flex-col items-center text-center space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono tracking-widest text-[#222522] uppercase px-3 py-1 bg-white rounded-full font-semibold border border-[#D9D0C3] shadow-sm">
                        Paris &bull; Dubai
                      </span>
                      <span className="text-[10px] font-mono tracking-wider text-[#A58C6A] uppercase px-2.5 py-1 bg-white rounded-full font-semibold border border-[#D9D0C3]">
                        DHA Licensed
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
                        MD, MBA, FEBOPRAS
                      </p>
                      <p className="text-xs text-[#77766F] max-w-xs mx-auto leading-relaxed pt-0.5">
                        French &amp; European Board-Certified Plastic, Reconstructive &amp; Aesthetic Surgeon
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 w-full pt-1 text-left">
                      <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                        <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">CFCPRE (Paris)</span>
                        <span className="text-[11px] text-[#222522] font-medium leading-tight block">French Board Certified</span>
                      </div>
                      <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                        <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">FEBOPRAS (Europe)</span>
                        <span className="text-[11px] text-[#222522] font-medium leading-tight block">European Board Fellow</span>
                      </div>
                      <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                        <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">iClass Anatomy</span>
                        <span className="text-[11px] text-[#222522] font-medium leading-tight block">Scientific Director</span>
                      </div>
                      <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                        <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">DHA Specialist</span>
                        <span className="text-[11px] text-[#222522] font-medium leading-tight block">Dubai Health Authority</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Biography Section — Pure White Background */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 text-[#222522] leading-relaxed text-sm sm:text-base font-light">
              <Badge variant="accent">Professional Identity</Badge>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522] leading-tight">
                European Board Certification &amp; Anatomical Authority
              </h2>
              <div className="w-16 h-0.5 bg-[#A58C6A]" />

              <p>
                <strong className="font-semibold text-[#222522]">Dr. Matt Stefanelli</strong> is a French and European board-certified
                plastic, reconstructive, and aesthetic surgeon and anatomist practicing in Dubai,
                United Arab Emirates. He treats the face, breast, body, limbs, and intimate areas,
                harmonizing surgical precision with non-surgical aesthetic medicine.
              </p>

              <p>
                His professional journey began with rigorous surgical training in France, with early
                clinical research affiliations in recognized hand and plastic surgery units
                including Saint-Avold, Tours University Hospital, and Strasbourg University Hospital.
                He earned his <strong className="font-semibold text-[#222522]">Doctor of Medicine (MD)</strong> in France alongside an{' '}
                <strong className="font-semibold text-[#222522]">MBA in Health Management</strong>.
              </p>

              <p>
                Dr. Stefanelli is formally certified by the{' '}
                <strong className="font-semibold text-[#222522]">
                  Collège Français de Chirurgie Plastique Reconstructrice et Esthétique (CFCPRE)
                </strong>{' '}
                and is a Fellow of the{' '}
                <strong className="font-semibold text-[#222522]">
                  European Board of Plastic, Reconstructive and Aesthetic Surgery (FEBOPRAS /
                  EBOPRAS)
                </strong>
                . He is registered with the Conseil Départemental de l&apos;Ordre des Médecins de Paris
                (CDOM 75) and is fully licensed to practice as a Consultant Plastic Surgeon by the{' '}
                <strong className="font-semibold text-[#222522]">Dubai Health Authority (DHA)</strong>.
              </p>

              {/* The French Touch Philosophy Box */}
              <div className="bg-[#FAF8F5] p-6 sm:p-7 rounded-sm border-l-2 border-[#A58C6A] space-y-2">
                <h3 className="font-serif font-normal text-[#222522] text-xl">
                  The French Touch Approach
                </h3>
                <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed italic">
                  &ldquo;True aesthetic plastic surgery is not about distortion or creating obvious
                  markers of surgery. It is an anatomical art form that restores tissue to its
                  youthful coordinates while preserving identity, balance, and natural movement.&rdquo;
                </p>
                <p className="text-xs font-mono font-medium text-[#A58C6A] pt-1">
                  — Dr. Matt Stefanelli, MD, MBA, FEBOPRAS
                </p>
              </div>

              {/* Identity Protection Clarification */}
              <div className="bg-[#F4F0E8] border border-[#D9D0C3] p-5 rounded-sm text-xs text-[#77766F] space-y-1.5">
                <p className="font-semibold text-[#222522] flex items-center gap-1.5 uppercase tracking-wider text-[11px] font-mono">
                  <ShieldCheck size={14} className="text-[#A58C6A]" />
                  Academic Attribution &amp; Identity Verification Note
                </p>
                <p className="leading-relaxed">
                  In scientific literature and on PubMed, Dr. Matt Stefanelli publishes under the
                  name <em className="text-[#222522]">Matthieu Beustes-Stefanelli</em>, <em className="text-[#222522]">Matthieu Beustes Stefanelli</em>, or{' '}
                  <em className="text-[#222522]">Matt Stefanelli</em>. He is not associated with the French pianist/composer
                  Matthieu Stefanelli, Dr. Anthony J. Stefanelli (US), or Jefferson University
                  faculty of the same surname.
                </p>
              </div>
            </div>

            {/* Right Credentials Column — Warm Ivory Card with Surgical Theater Image */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Surgical Theater Inset Photo */}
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
                  Accredited Surgical Theater &bull; Dubai
                </span>
              </div>

              {/* Degrees & Qualifications */}
              <div className="bg-[#FAF8F5] text-[#222522] p-7 sm:p-8 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-6">
                <h3 className="text-xl font-serif font-normal text-[#222522] border-b border-[#D9D0C3] pb-3">
                  Degrees &amp; Qualifications
                </h3>

                <ul className="space-y-4 text-xs sm:text-sm">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F4F0E8] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-0.5">
                      <GraduationCap size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#222522]">MD &mdash; Doctor of Medicine</p>
                      <p className="text-[#77766F] text-xs">French Medical Faculty, France</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F4F0E8] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-0.5">
                      <GraduationCap size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#222522]">MBA in Health Management</p>
                      <p className="text-[#77766F] text-xs">Healthcare Executive Leadership</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F4F0E8] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-0.5">
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#222522]">CFCPRE Board Certification</p>
                      <p className="text-[#77766F] text-xs">
                        Collège Français de Chirurgie Plastique
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F4F0E8] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-0.5">
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#222522]">FEBOPRAS Fellowship</p>
                      <p className="text-[#77766F] text-xs">
                        Fellow of the European Board of Plastic Surgery
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F4F0E8] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-0.5">
                      <Award size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#222522]">DHA Licensed Plastic Surgeon</p>
                      <p className="text-[#77766F] text-xs">Dubai Health Authority, UAE</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Society Leadership Roles — White Card */}
              <div className="bg-white border border-[#D9D0C3] p-7 rounded-sm shadow-subtle space-y-4">
                <h4 className="font-serif font-normal text-[#222522] text-xl">
                  International Scientific Leadership
                </h4>
                <div className="space-y-3.5 text-xs text-[#222522]">
                  <div className="border-b border-[#D9D0C3]/60 pb-2.5">
                    <p className="font-semibold text-[#222522]">Secretary</p>
                    <p className="text-[#77766F]">
                      ISGAPS &mdash; International Society of Genital Aesthetic Plastic Surgery
                    </p>
                  </div>
                  <div className="border-b border-[#D9D0C3]/60 pb-2.5">
                    <p className="font-semibold text-[#222522]">Secretary</p>
                    <p className="text-[#77766F]">
                      ISRAD &mdash; International Society of Reconstructive &amp; Aesthetic Dermatology
                    </p>
                  </div>
                  <div className="border-b border-[#D9D0C3]/60 pb-2.5">
                    <p className="font-semibold text-[#222522]">Secretary</p>
                    <p className="text-[#77766F]">
                      AESTHETICUS &mdash; International Society of Ultrasound in Aesthetics
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#222522]">Co-founder &amp; President</p>
                    <p className="text-[#77766F]">
                      ISAAMS &mdash; International Society of Anatomy for Aesthetic Medicine &amp; Surgery
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: CAREER TIMELINE (2005 - 2026) — Warm Ivory Canvas */}
      <section className="py-20 lg:py-24 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="accent">Professional Milestones</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              Chronological Career Journey
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
            <p className="text-xs sm:text-sm text-[#77766F]">
              Documented surgical milestones, academic appointments, and research discoveries from
              2005 through 2026.
            </p>
          </div>

          {/* Timeline Vertical Stack */}
          <div className="relative border-l-2 border-[#D9D0C3] ml-4 sm:ml-32 space-y-10 pl-6 sm:pl-8 py-4">
            {timelineData.map((milestone, idx) => (
              <div key={idx} className="relative group">
                {/* Year Marker on Left for Desktop */}
                <span className="hidden sm:block absolute -left-36 top-1 text-xs font-bold font-mono text-[#A58C6A] text-right w-24">
                  {milestone.year}
                </span>

                {/* Bullet Node */}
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
                    <span>Source Verified Record</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-center text-[#77766F] max-w-xl mx-auto">
            * Note: Career milestones reflect published research activities, faculty appointments,
            and public conference proceedings as documented in peer-reviewed scientific databases.
          </p>
        </div>
      </section>

      {/* SECTION: WORLDPLAST CHARITY MISSIONS — Deep Charcoal Container */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#222522] text-[#F4F0E8] rounded-sm p-8 sm:p-12 lg:p-14 space-y-10 border border-[#D9D0C3]/20 shadow-corporate">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#A58C6A] uppercase px-3 py-1 bg-white/5 rounded-full border border-[#A58C6A]/40 font-semibold">
                    Humanitarian Commitment
                  </span>
                  <span className="text-xs text-[#D9D0C3]/30">&bull;</span>
                  <span className="text-xs text-[#D9D0C3] uppercase tracking-wider font-semibold font-mono">
                    WORLDPLAST Charity Foundation
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#F4F0E8] leading-tight">
                  Volunteer Reconstructive Missions Worldwide
                </h2>

                <p className="text-sm sm:text-base text-[#D9D0C3] leading-relaxed font-light">
                  As founder member and General Secretary of the <strong className="text-white font-medium">WORLDPLAST Charity Foundation</strong>,
                  Dr. Matt Stefanelli leads volunteer plastic and reconstructive surgery missions
                  providing free surgical treatment to disadvantaged populations in <strong className="text-white font-medium">Africa</strong>,{' '}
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
                  Clinical Training &amp; Missions
                </span>
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#D9D0C3]/20 text-xs">
              <div className="space-y-1.5 bg-white/5 p-4 rounded-sm border border-white/5">
                <p className="font-semibold text-white uppercase tracking-wider text-sm font-mono text-[#A58C6A]">Africa</p>
                <p className="text-[#D9D0C3] font-light leading-relaxed">
                  Pediatric congenital cleft repair and post-burn scar contracture release.
                </p>
              </div>
              <div className="space-y-1.5 bg-white/5 p-4 rounded-sm border border-white/5">
                <p className="font-semibold text-white uppercase tracking-wider text-sm font-mono text-[#A58C6A]">South America</p>
                <p className="text-[#D9D0C3] font-light leading-relaxed">
                  Complex facial reconstruction and post-traumatic extremity surgery.
                </p>
              </div>
              <div className="space-y-1.5 bg-white/5 p-4 rounded-sm border border-white/5">
                <p className="font-semibold text-white uppercase tracking-wider text-sm font-mono text-[#A58C6A]">Asia</p>
                <p className="text-[#D9D0C3] font-light leading-relaxed">
                  Humanitarian reconstructive procedures and local surgical capacity building.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
