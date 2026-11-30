import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Globe,
  GraduationCap,
  Heart,
  HelpCircle,
  MapPin,
  Microscope,
  ShieldCheck,
  Stethoscope,
  ChevronRight,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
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
    <div className="w-full flex flex-col bg-white">
      {/* Editorial Page Hero — Mist Grey Background with Local Doctor Photo */}
      <section className="bg-[#F2F6F6] text-[#263B42] py-16 md:py-20 border-b border-[#E7EEEE] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-[#71818A] font-medium">
                <Link href="/" className="hover:text-[#347F7C] transition-colors">Home</Link>
                <ChevronRight size={12} />
                <span className="text-[#153C46] font-semibold">About Dr. Matt</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="primary">Curriculum Vitae &amp; Professional Background</Badge>
                </div>
                <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#153C46] tracking-tight">
                  Dr. Matt Stefanelli
                </h1>
                <p className="text-base sm:text-lg text-[#347F7C] font-medium max-w-2xl">
                  MD (France), MBA in Health Management, FEBOPRAS
                  <br />
                  <span className="text-xs sm:text-sm text-[#71818A] font-normal">
                    Specialist Plastic, Reconstructive &amp; Aesthetic Surgeon &bull; Anatomist &amp; Scientific Director
                  </span>
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#263B42] leading-relaxed max-w-xl">
                Practicing in Paris and Dubai, Dr. Stefanelli brings over two decades of surgical rigor, anatomical research, and European aesthetic refinement to patient care at FMC Medical Center.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/book-consultation" variant="primary" size="sm">
                  Request Consultation
                </Button>
                <Button href={buildWhatsAppUrl()} variant="secondary" size="sm" external>
                  WhatsApp Concierge
                </Button>
              </div>
            </div>

            {/* Doctor Profile Photo Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-[#E7EEEE] shadow-corporate group">
                <Image
                  src={SITE_IMAGES.aboutProfile.src}
                  alt={SITE_IMAGES.aboutProfile.alt}
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#DCEBE9] bg-[#153C46]/80 px-2 py-0.5 rounded">
                    Paris &bull; Dubai
                  </span>
                  <p className="text-sm font-serif font-bold mt-1 text-white">
                    Dr. Matt Stefanelli, MD, MBA, FEBOPRAS
                  </p>
                  <p className="text-[11px] text-[#E7EEEE]">
                    Scientific Director of iClass Anatomy &amp; IDISSECT Dubai
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Biography Section — Pure White Background */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 text-[#263B42] leading-relaxed text-sm sm:text-base font-normal">
              <Badge variant="accent">Professional Identity</Badge>
              <h2 className="text-3xl font-serif font-bold text-[#153C46] leading-tight">
                European Board Certification &amp; Anatomical Authority
              </h2>
              <div className="w-16 h-0.5 bg-[#347F7C]" />

              <p>
                <strong>Dr. Matt Stefanelli</strong> is a French and European board-certified
                plastic, reconstructive, and aesthetic surgeon and anatomist practicing in Dubai,
                United Arab Emirates. He treats the face, breast, body, limbs, and intimate areas,
                harmonizing surgical precision with non-surgical aesthetic medicine.
              </p>

              <p>
                His professional journey began with surgical training in France, with early
                clinical research affiliations in recognized hand and plastic surgery units
                including Saint-Avold, Tours University Hospital, and Strasbourg University Hospital.
                He earned his <strong>Doctor of Medicine (MD)</strong> in France alongside an{' '}
                <strong>MBA in Health Management</strong>.
              </p>

              <p>
                Dr. Stefanelli is formally certified by the{' '}
                <strong>
                  Collège Français de Chirurgie Plastique Reconstructrice et Esthétique (CFCPRE)
                </strong>{' '}
                and is a Fellow of the{' '}
                <strong>
                  European Board of Plastic, Reconstructive and Aesthetic Surgery (FEBOPRAS /
                  EBOPRAS)
                </strong>
                . He is registered with the Conseil Départemental de l&apos;Ordre des Médecins de Paris
                (CDOM 75) and is fully licensed to practice as a Consultant Plastic Surgeon by the{' '}
                <strong>Dubai Health Authority (DHA)</strong>.
              </p>

              <div className="bg-[#F2F6F6] p-6 rounded-lg border-l-4 border-[#347F7C] space-y-2">
                <h3 className="font-serif font-bold text-[#153C46] text-base">
                  The French Touch Approach
                </h3>
                <p className="text-xs sm:text-sm text-[#263B42] leading-relaxed">
                  &ldquo;True aesthetic plastic surgery is not about distortion or creating obvious
                  markers of surgery. It is an anatomical art form that restores tissue to its
                  youthful coordinates while preserving identity, balance, and natural movement.&rdquo;
                </p>
              </div>

              {/* Identity Protection Clarification */}
              <div className="bg-[#F2F6F6] border border-[#E7EEEE] p-4 rounded-lg text-xs text-[#71818A] space-y-1">
                <p className="font-semibold text-[#153C46] flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                  <ShieldCheck size={14} className="text-[#347F7C]" />
                  Academic Attribution &amp; Identity Verification Note:
                </p>
                <p>
                  In scientific literature and on PubMed, Dr. Matt Stefanelli publishes under the
                  name <em>Matthieu Beustes-Stefanelli</em>, <em>Matthieu Beustes Stefanelli</em>, or{' '}
                  <em>Matt Stefanelli</em>. He is not associated with the French pianist/composer
                  Matthieu Stefanelli, Dr. Anthony J. Stefanelli (US), or Jefferson University
                  faculty of the same surname.
                </p>
              </div>
            </div>

            {/* Right Credentials Column — Mist Grey Card */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Surgical Theater Inset Photo */}
              <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-[#E7EEEE] shadow-subtle">
                <Image
                  src={SITE_IMAGES.surgicalTheater.src}
                  alt={SITE_IMAGES.surgicalTheater.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-white uppercase tracking-wider px-2 py-0.5 rounded bg-[#153C46]/80">
                  Accredited Surgical Theater
                </span>
              </div>

              <div className="bg-[#F2F6F6] text-[#263B42] p-8 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-6">
                <h3 className="text-xl font-serif font-bold text-[#153C46] border-b border-[#E7EEEE] pb-4">
                  Degrees &amp; Qualifications
                </h3>

                <ul className="space-y-4 text-xs sm:text-sm">
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46] shrink-0 mt-0.5">
                      <GraduationCap size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-[#153C46]">MD &mdash; Doctor of Medicine</p>
                      <p className="text-[#71818A] text-xs">French Medical Faculty</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46] shrink-0 mt-0.5">
                      <GraduationCap size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-[#153C46]">MBA in Health Management</p>
                      <p className="text-[#71818A] text-xs">Healthcare Executive Management</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46] shrink-0 mt-0.5">
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-[#153C46]">CFCPRE Board Certification</p>
                      <p className="text-[#71818A] text-xs">
                        Collège Français de Chirurgie Plastique
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46] shrink-0 mt-0.5">
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-[#153C46]">FEBOPRAS Fellowship</p>
                      <p className="text-[#71818A] text-xs">
                        Fellow of the European Board of Plastic Surgery
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46] shrink-0 mt-0.5">
                      <Award size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-[#153C46]">DHA Licensed Plastic Surgeon</p>
                      <p className="text-[#71818A] text-xs">Dubai Health Authority, UAE</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Society Leadership Roles — White Card */}
              <div className="bg-white border border-[#E7EEEE] p-6 rounded-lg shadow-subtle space-y-4">
                <h4 className="font-serif font-bold text-[#153C46] text-base">
                  International Society Roles
                </h4>
                <div className="space-y-3 text-xs text-[#263B42]">
                  <div className="border-b border-[#E7EEEE] pb-2">
                    <p className="font-bold text-[#153C46]">Secretary</p>
                    <p className="text-[#71818A]">
                      ISGAPS &mdash; International Society of Genital Aesthetic Plastic Surgery
                    </p>
                  </div>
                  <div className="border-b border-[#E7EEEE] pb-2">
                    <p className="font-bold text-[#153C46]">Secretary</p>
                    <p className="text-[#71818A]">
                      ISRAD &mdash; International Society of Reconstructive &amp; Aesthetic Dermatology
                    </p>
                  </div>
                  <div className="border-b border-[#E7EEEE] pb-2">
                    <p className="font-bold text-[#153C46]">Secretary</p>
                    <p className="text-[#71818A]">
                      AESTHETICUS &mdash; International Society of Ultrasound in Aesthetics
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#153C46]">Co-founder &amp; President</p>
                    <p className="text-[#71818A]">
                      ISAAMS &mdash; International Society of Anatomy for Aesthetic Medicine &amp; Surgery
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: CAREER TIMELINE (2005 - 2026) — Mist Grey Background */}
      <section className="py-20 lg:py-24 bg-[#F2F6F6] border-b border-[#E7EEEE]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <Badge variant="accent">Professional Milestones</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#153C46]">
              Chronological Career Journey
            </h2>
            <div className="w-16 h-0.5 bg-[#347F7C] mx-auto" />
            <p className="text-xs sm:text-sm text-[#71818A]">
              Documented surgical milestones, academic appointments, and research discoveries from
              2005 through 2026.
            </p>
          </div>

          {/* Timeline Vertical Stack */}
          <div className="relative border-l-2 border-[#347F7C]/40 ml-4 sm:ml-32 space-y-10 pl-6 sm:pl-8 py-4">
            {timelineData.map((milestone, idx) => (
              <div key={idx} className="relative group">
                {/* Year Marker on Left for Desktop */}
                <span className="hidden sm:block absolute -left-36 top-0 text-xs font-bold font-mono text-[#347F7C] text-right w-24">
                  {milestone.year}
                </span>

                {/* Bullet Node */}
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#347F7C] group-hover:scale-125 transition-transform" />

                <div className="bg-white border border-[#E7EEEE] p-6 rounded-lg shadow-subtle space-y-2 group-hover:border-[#347F7C]/60 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="sm:hidden text-xs font-bold font-mono text-[#153C46] bg-[#DCEBE9] px-2 py-0.5 rounded">
                      {milestone.year}
                    </span>
                    <span className="text-xs font-bold text-[#153C46] uppercase tracking-wider">
                      {milestone.organization}
                    </span>
                    <span className="text-[11px] text-[#71818A]">{milestone.location}</span>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-[#153C46]">{milestone.title}</h3>

                  <p className="text-xs sm:text-sm text-[#263B42] leading-relaxed">
                    {milestone.description}
                  </p>

                  <div className="pt-2 flex items-center gap-1.5 text-[11px] text-[#347F7C] font-medium">
                    <CheckCircle2 size={12} />
                    <span>Source Verified Record</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-center text-[#71818A] max-w-xl mx-auto">
            * Note: Career milestones reflect published research activities, faculty appointments,
            and public conference proceedings as documented in peer-reviewed scientific databases.
          </p>
        </div>
      </section>

      {/* SECTION: WORLDPLAST CHARITY MISSIONS — Deep Petrol Container with Anatomy Photo */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#153C46] text-white rounded-lg p-8 sm:p-12 space-y-8 shadow-corporate">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="accent">Humanitarian Commitment</Badge>
                  <span className="text-xs text-white/30">&bull;</span>
                  <span className="text-xs text-[#DCEBE9] uppercase tracking-wider font-semibold">
                    WORLDPLAST Charity Foundation
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                  Volunteer Reconstructive Missions Worldwide
                </h2>

                <p className="text-sm sm:text-base text-[#E7EEEE] leading-relaxed font-light">
                  As founder member and General Secretary of the <strong>WORLDPLAST Charity Foundation</strong>,
                  Dr. Matt Stefanelli leads volunteer plastic and reconstructive surgery missions
                  providing free surgical treatment to disadvantaged populations in <strong>Africa</strong>,{' '}
                  <strong>South America</strong>, and <strong>Asia</strong>.
                </p>
              </div>

              <div className="lg:col-span-4 relative aspect-[4/3] rounded overflow-hidden border border-white/20">
                <Image
                  src={SITE_IMAGES.anatomyEducation.src}
                  alt={SITE_IMAGES.anatomyEducation.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 350px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/85 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2 text-[10px] font-mono uppercase text-white bg-[#153C46]/80 px-2 py-0.5 rounded">
                  Clinical Training &amp; Missions
                </span>
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10 text-xs">
              <div className="space-y-1">
                <p className="font-bold text-white uppercase tracking-wider text-sm">Africa</p>
                <p className="text-[#E7EEEE] font-light leading-relaxed">
                  Pediatric congenital cleft repair and post-burn scar contracture release.
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white uppercase tracking-wider text-sm">South America</p>
                <p className="text-[#E7EEEE] font-light leading-relaxed">
                  Complex facial reconstruction and post-traumatic extremity surgery.
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white uppercase tracking-wider text-sm">Asia</p>
                <p className="text-[#E7EEEE] font-light leading-relaxed">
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
