import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  ArrowRight,
  Lock,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { SITE_IMAGES, TREATMENT_CATEGORY_IMAGES } from '@/lib/images'
import { SITE_URL } from '@/lib/seo'
import { DoctorAvatar } from '@/components/ui/DoctorAvatar'
import { HomeTreatmentsExplorer } from '@/components/home/HomeTreatmentsExplorer'
import publicationsData from '@/data/publications.json'

export const metadata = {
  title: 'Dr. Matt Stefanelli, MD, MBA, FEBOPRAS | Plastic Surgeon Dubai',
  description:
    'French and European board-certified plastic, reconstructive, and aesthetic surgeon in Dubai. Scientific Director of iClass Anatomy.',
  alternates: {
    canonical: SITE_URL,
    languages: {
      'en-AE': SITE_URL,
      'fr-FR': `${SITE_URL}?lang=fr`,
    },
  },
}

export default function HomePage() {
  const featuredPublications = publicationsData.slice(8, 14).reverse()

  return (
    <div className="flex flex-col w-full overflow-hidden bg-[#F4F0E8] text-[#222522]">
      {/* SECTION 1: HERO INTRODUCTION */}
      <section className="relative bg-[#F4F0E8] py-16 md:py-24 border-b border-[#D9D0C3] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase px-3 py-1 rounded-sm bg-[#222522] text-[#F4F0E8] font-semibold border border-[#222522]">
                  Paris &bull; Dubai
                </span>
                <span className="text-[10px] font-mono tracking-[0.16em] uppercase px-3 py-1 rounded-sm bg-white text-[#A58C6A] font-semibold border border-[#D9D0C3]">
                  CFCPRE &bull; FEBOPRAS &bull; DHA Licensed
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-normal text-[#222522] leading-[1.08] tracking-tight">
                Anatomical Precision. <br />
                <span className="italic font-light text-[#A58C6A]">French Plastic Surgery in Dubai.</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#222522] leading-relaxed max-w-2xl font-light">
                <strong>Dr. Matt Stefanelli, MD, MBA, FEBOPRAS</strong> is a French and European
                board-certified plastic, reconstructive, and aesthetic surgeon and clinical anatomist.
                Consulting at FMC Medical Center in Dubai, he applies anatomical research and measured
                European aesthetic principles across facial, breast, body, intimate, and reconstructive care.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Button href="/book-consultation" variant="primary" size="lg">
                  <span>Request a Consultation</span>
                  <ArrowRight size={15} />
                </Button>
                <Button href="/treatments" variant="secondary" size="lg">
                  <span>Explore Treatments</span>
                </Button>
                <Button href={buildWhatsAppUrl()} variant="outline" size="lg" external>
                  <WhatsAppIcon size={16} color="#A58C6A" />
                  <span>WhatsApp Concierge</span>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[#77766F]">
                <ShieldCheck size={14} className="text-[#A58C6A] shrink-0" />
                <span>
                  Licensed by the Dubai Health Authority (DHA) &bull; FMC Medical Center, Umm Suqeim 3, Dubai
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="bg-white border border-[#D9D0C3] p-6 sm:p-7 rounded-sm shadow-subtle space-y-5">
                <div className="relative rounded-sm p-6 bg-gradient-to-b from-[#FAF8F5] via-[#F4F0E8] to-[#FAF8F5] border border-[#D9D0C3] flex flex-col items-center text-center space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#222522] uppercase px-3 py-1 bg-white rounded-full font-semibold border border-[#D9D0C3] shadow-sm">
                      Plastic Surgeon &amp; Anatomist
                    </span>
                  </div>

                  <div className="py-1">
                    <DoctorAvatar size="2xl" showBadge />
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522] leading-tight">
                      Dr. Matt Stefanelli
                    </h2>
                    <p className="text-xs font-mono font-semibold text-[#A58C6A] tracking-wider uppercase">
                      MD, MBA, FEBOPRAS
                    </p>
                    <p className="text-xs text-[#77766F] max-w-xs mx-auto leading-relaxed pt-0.5">
                      Registered in Paris (CDOM 75) &bull; Licensed in Dubai (DHA)
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 w-full pt-1 text-left">
                    <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                      <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">CFCPRE</span>
                      <span className="text-[11px] text-[#222522] font-medium leading-tight block">French Board Certified</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                      <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">FEBOPRAS</span>
                      <span className="text-[11px] text-[#222522] font-medium leading-tight block">European Board Fellow</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                      <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">iClass Anatomy</span>
                      <span className="text-[11px] text-[#222522] font-medium leading-tight block">Scientific Director</span>
                    </div>
                    <div className="bg-white p-2.5 rounded-sm border border-[#D9D0C3] space-y-0.5 shadow-subtle">
                      <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">PubMed</span>
                      <span className="text-[11px] text-[#222522] font-medium leading-tight block">14 Indexed Papers</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F4F0E8] border border-[#D9D0C3] p-3 rounded-sm flex flex-wrap items-center justify-between gap-2 text-xs text-[#222522]">
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin size={14} className="text-[#A58C6A] shrink-0" />
                    <span className="font-medium truncate">FMC Medical Center, Al Wasl Road, Dubai</span>
                  </div>
                  <a
                    href="tel:+971522100080"
                    className="text-[11px] font-mono text-[#A58C6A] font-bold hover:text-[#222522] transition-colors shrink-0"
                  >
                    +971 52 210 0080
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROFESSIONAL BACKGROUND OVERVIEW */}
      <section className="py-20 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.surgicalTheater.src}
                  alt={SITE_IMAGES.surgicalTheater.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/90 px-2.5 py-0.5 rounded-sm border border-[#D9D0C3]/30">
                    Surgical Standards
                  </span>
                  <p className="text-sm font-serif text-[#F4F0E8]">
                    Accredited hospital surgical practice in Dubai
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                  Clinical Background
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522] leading-tight">
                  Surgical Care Grounded in <span className="italic text-[#A58C6A]">Clinical Anatomy</span>
                </h2>
                <div className="w-16 h-0.5 bg-[#A58C6A]" />
              </div>

              <p className="text-sm sm:text-base text-[#222522] leading-relaxed font-light">
                Trained in medicine and plastic, reconstructive, and aesthetic surgery in France, Dr. Matt
                Stefanelli holds both an MD and an MBA in Health Management alongside board certifications
                from the Collège Français de Chirurgie Plastique Reconstructrice et Esthétique (CFCPRE) and the
                European Board of Plastic, Reconstructive and Aesthetic Surgery (EBOPRAS).
              </p>

              <p className="text-sm text-[#77766F] leading-relaxed">
                Alongside private consultations at FMC Medical Center and surgical privileges at accredited Dubai
                facilities such as Quttainah Specialized Hospital, he has built an international academic career
                focused on anatomical education, reconstructive facial flaps, and patient-safety protocols in fat transfer.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                <div className="bg-[#F4F0E8] p-4 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-serif text-base text-[#222522]">Measured Proportion</p>
                  <p className="text-[11px] text-[#77766F] leading-relaxed">
                    Aims for natural structural balance rather than exaggerated alteration.
                  </p>
                </div>
                <div className="bg-[#F4F0E8] p-4 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-serif text-base text-[#222522]">Ultrasound Focus</p>
                  <p className="text-[11px] text-[#77766F] leading-relaxed">
                    Uses anatomical ultrasound mapping and published safety criteria such as the GRAFT Score.
                  </p>
                </div>
                <div className="bg-[#F4F0E8] p-4 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-serif text-base text-[#222522]">Society Leadership</p>
                  <p className="text-[11px] text-[#77766F] leading-relaxed">
                    Executive secretary roles in ISGAPS, ISRAD, and AESTHETICUS; President of ISAAMS.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Button href="/about" variant="secondary" size="md">
                  <span>Read Full Biography</span>
                  <ArrowRight size={14} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TREATMENT REPERTOIRE EXPLORER */}
      <section className="py-20 md:py-24 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D0C3] pb-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                Clinical Scope &bull; 10 Treatment Categories
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522]">
                Surgical &amp; Aesthetic Procedures
              </h2>
              <p className="text-xs sm:text-sm text-[#77766F] max-w-2xl font-light">
                Browse featured procedures by anatomical category below, or open the complete treatment catalogue to read comprehensive clinical context for all ten disciplines.
              </p>
            </div>

            <Button href="/treatments" variant="secondary" size="md">
              <span>All 10 Treatment Categories</span>
              <ArrowRight size={14} />
            </Button>
          </div>

          <HomeTreatmentsExplorer />
        </div>
      </section>

      {/* SECTION 4: ANATOMICAL EDUCATION & ICLASS ANATOMY */}
      <section className="py-20 md:py-24 bg-[#222522] text-[#F4F0E8] border-b border-[#333733]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                Teaching &amp; Anatomical Science
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-white leading-tight">
                iClass Anatomy &amp; <br />
                <span className="italic text-[#A58C6A]">IDISSECT Cadaver Workshops</span>
              </h2>
              <div className="w-16 h-0.5 bg-[#A58C6A]" />

              <p className="text-sm sm:text-base text-[#D9D0C3] leading-relaxed font-light">
                Co-founded in 2014 alongside Prof. Christian Dumontier, <strong>iClass Anatomy</strong> brings
                plastic surgeons, dermatologists, and aesthetic physicians together for cadaveric dissection and
                live injection safety training in Paris, Dubai, and international congresses. Alongside{' '}
                <strong>IDISSECT Dubai</strong>, Dr. Stefanelli teaches danger-zone anatomy and complication
                prevention to medical colleagues worldwide.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="border border-[#333733] bg-[#1A1C1A] p-4 rounded-sm space-y-1">
                  <p className="text-2xl font-serif text-[#A58C6A]">2014</p>
                  <p className="text-xs text-[#D9D0C3] font-medium">Co-Founded iClass Anatomy</p>
                  <p className="text-[10px] text-[#77766F]">Scientific Director (Paris &amp; Dubai)</p>
                </div>
                <div className="border border-[#333733] bg-[#1A1C1A] p-4 rounded-sm space-y-1">
                  <p className="text-2xl font-serif text-[#A58C6A]">14</p>
                  <p className="text-xs text-[#D9D0C3] font-medium">Peer-Reviewed Papers</p>
                  <p className="text-[10px] text-[#77766F]">Indexed under Beustes-Stefanelli M</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button href="/education" variant="accent" size="md">
                  <span>Education &amp; Congresses</span>
                  <ArrowRight size={14} />
                </Button>
                <Button href="/research-publications" variant="secondary" size="md">
                  <span>Scientific Publications</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-sm overflow-hidden border border-[#333733] shadow-card aspect-[4/3]">
                <Image
                  src={SITE_IMAGES.iclassAnatomy.src}
                  alt={SITE_IMAGES.iclassAnatomy.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 550px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/90 via-[#222522]/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A] bg-[#222522]/90 px-2.5 py-0.5 rounded-sm border border-[#333733]">
                    International Faculty
                  </span>
                  <p className="text-sm font-serif text-[#F4F0E8]">
                    Anatomical dissection workshops and scientific lecturing at IMCAS, AMWC, and Dubai conferences
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: AREAS OF CLINICAL FOCUS */}
      <section className="py-20 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
              Clinical &amp; Research Focus
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522]">
              Primary Surgical &amp; Reconstructive Pillars
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                tag: 'Gluteal Safety',
                title: 'Buttock Reshaping & GRAFT Score',
                desc: 'Subcutaneous-plane gluteal contouring including #FrenchButtReshaping and implants, guided by 2026 GRAFT Score risk screening.',
                href: '/treatments/buttock-surgery',
                img: TREATMENT_CATEGORY_IMAGES['buttock-surgery'],
              },
              {
                tag: 'Facial Harmony',
                title: 'Face Surgery & Masseteric Grafting',
                desc: 'Deep structural facelifting, blepharoplasty, cervical platysmaplasty, and ultrasound-guided jawline fat transfer.',
                href: '/treatments/face-surgery',
                img: TREATMENT_CATEGORY_IMAGES['face-surgery'],
              },
              {
                tag: 'Torso & Limbs',
                title: 'Dynamic Body Contouring',
                desc: 'Liposculpture, abdominoplasty, and post-weight-loss lifting backed by published anatomical fat-transfer studies.',
                href: '/treatments/body-contouring',
                img: TREATMENT_CATEGORY_IMAGES['body-contouring'],
              },
              {
                tag: 'Oncology Repair',
                title: 'MNT & PHAT Reconstructive Flaps',
                desc: 'Single-stage nasal tip and auricular subunit reconstruction following skin tumor excision, plus breast and hand care.',
                href: '/treatments/reconstructive-surgery',
                img: TREATMENT_CATEGORY_IMAGES['reconstructive-surgery'],
              },
            ].map((card, idx) => (
              <Link
                key={idx}
                href={card.href}
                className="group bg-[#F4F0E8] rounded-sm border border-[#D9D0C3] overflow-hidden flex flex-col justify-between shadow-subtle hover:border-[#A58C6A] transition-all"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-[#D9D0C3]">
                    <Image
                      src={card.img.src}
                      alt={card.img.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A] font-semibold">
                      {card.tag}
                    </span>
                    <h3 className="text-xl font-serif font-normal text-[#222522] group-hover:text-[#A58C6A] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#77766F] leading-relaxed font-light">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3 bg-white border-t border-[#D9D0C3] flex items-center justify-between text-xs font-mono font-semibold text-[#222522] group-hover:text-[#A58C6A]">
                  <span>Explore Category</span>
                  <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: SCIENTIFIC PUBLICATIONS */}
      <section className="py-20 md:py-24 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D0C3] pb-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                Peer-Reviewed Literature
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522]">
                Recent Scientific Publications
              </h2>
              <p className="text-xs sm:text-sm text-[#77766F] max-w-xl">
                Selected from 14 peer-reviewed scientific articles published between 2005 and 2026 under{' '}
                <em>Beustes-Stefanelli M</em> and <em>Stefanelli M</em>.
              </p>
            </div>

            <Button href="/research-publications" variant="secondary" size="md">
              <span>View All 14 Publications</span>
              <ArrowRight size={13} />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredPublications.map((pub) => (
              <div
                key={pub.id}
                className="bg-white p-6 rounded-sm border border-[#D9D0C3] flex flex-col justify-between space-y-4 shadow-subtle hover:border-[#A58C6A] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#A58C6A] font-mono">
                    <span className="font-bold">PMID: {pub.pmid}</span>
                    <span className="text-[#77766F]">{pub.year}</span>
                  </div>
                  <h3 className="font-serif font-medium text-[#222522] text-base leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-[#77766F] font-mono italic">{pub.journal}</p>
                </div>

                <div className="pt-3 border-t border-[#D9D0C3] flex items-center justify-between text-xs gap-3">
                  <span className="text-[#77766F] text-[11px] truncate">{pub.authors}</span>
                  <a
                    href={pub.pubmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A58C6A] font-semibold hover:underline inline-flex items-center gap-1 text-[11px] shrink-0"
                  >
                    <span>PubMed</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: PATIENT PRIVACY & VERIFIED PROFILES */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm p-8 sm:p-10 space-y-5 shadow-subtle text-center">
            <div className="w-11 h-11 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] mx-auto">
              <Lock size={18} />
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                Patient Confidentiality &amp; Consent Standards
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                Verified Review Platforms &amp; Clinical Discretion
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light max-w-2xl mx-auto">
              In compliance with Dubai Health Authority (DHA) medical advertising standards and the UAE Personal
              Data Protection Law (PDPL), unverified patient quotes and identifiable before-and-after photographs
              are not published on this website without formal written consent. Consented clinical cases are reviewed
              privately during consultation.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4 text-xs font-mono">
              <Link
                href="/patient-stories"
                className="text-[#222522] hover:text-[#A58C6A] font-semibold inline-flex items-center gap-1 underline"
              >
                <span>Patient Review &amp; Privacy Protocol</span>
                <ArrowRight size={12} />
              </Link>
              <Link
                href="/consent"
                className="text-[#A58C6A] hover:text-[#222522] font-semibold inline-flex items-center gap-1"
              >
                <span>Photography Consent Notice</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CONSULTATION SUITE & CONTACT */}
      <section className="py-20 md:py-24 bg-[#F4F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D9D0C3] rounded-sm p-8 sm:p-12 shadow-card">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                  Dubai Practice &amp; Virtual Consultations
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522]">
                  Arrange a Private Consultation
                </h2>
                <div className="w-16 h-0.5 bg-[#A58C6A]" />
                <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed max-w-xl font-light">
                  In-person appointments take place at FMC Medical Center along Al Wasl Road in Umm Suqeim 3, Dubai,
                  with English and French language coordination and virtual pre-consultations available for international visitors.
                </p>

                <div className="space-y-2 pt-2 text-xs text-[#222522]">
                  <p className="flex items-center gap-2">
                    <MapPin size={15} className="text-[#A58C6A] shrink-0" />
                    <span>FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock size={15} className="text-[#A58C6A] shrink-0" />
                    <span>Saturday &ndash; Thursday: 10:00 &ndash; 20:00 (By appointment; confirm clinic days)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={15} className="text-[#A58C6A] shrink-0" />
                    <span className="font-mono text-[#222522] font-semibold">+971 52 210 0080</span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-[#D9D0C3] mb-2 shadow-subtle">
                  <Image
                    src={SITE_IMAGES.consultationSuite.src}
                    alt={SITE_IMAGES.consultationSuite.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-white uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#222522]/80">
                    Consultation Environment
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <Button href="/book-consultation" variant="primary" size="lg" className="w-full sm:flex-1 justify-center">
                    <span>Book Consultation</span>
                    <ArrowRight size={15} />
                  </Button>

                  <Button href="/contact" variant="secondary" size="lg" className="w-full sm:flex-1 justify-center">
                    <span>Contact Clinic</span>
                    <ArrowRight size={15} />
                  </Button>
                </div>

                <Button
                  href={buildWhatsAppUrl()}
                  variant="outline"
                  size="md"
                  className="w-full justify-center text-[#222522] hover:text-[#A58C6A]"
                  external
                >
                  <WhatsAppIcon size={16} color="#A58C6A" />
                  <span>WhatsApp Concierge (+971 52 210 0080)</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
