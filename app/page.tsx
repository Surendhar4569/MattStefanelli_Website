import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Globe2,
  GraduationCap,
  Heart,
  MapPin,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  ArrowRight,
  Building2,
  Layers,
  Scissors,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { SITE_IMAGES, TREATMENT_CATEGORY_IMAGES } from '@/lib/images'
import { DoctorAvatar } from '@/components/ui/DoctorAvatar'
import publicationsData from '@/data/publications.json'
import treatmentsData from '@/data/treatments.json'

export default function HomePage() {
  const featuredPublications = publicationsData.slice(6, 14).reverse()

  return (
    <div className="flex flex-col w-full overflow-hidden bg-[#F4F0E8] text-[#222522]">
      
      {/* =========================================================================
          SECTION 1: HERO SECTION — EDITORIAL AESOP & DRAPESOS COMPOSITION
          Warm Ivory background, large Cormorant Garamond typography, clinical authority
          ========================================================================= */}
      <section className="relative bg-[#F4F0E8] py-16 md:py-28 border-b border-[#D9D0C3] overflow-hidden">
        {/* Subtle architectural ambient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/80 via-[#F4F0E8] to-[#EAE4DC]/50 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* Left Column (7 cols): Editorial Clinical Headline & Positioning */}
            <div className="lg:col-span-7 space-y-7">
              
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase px-3 py-1 rounded-sm bg-[#222522] text-[#F4F0E8] font-semibold border border-[#222522]">
                  French Touch in Dubai
                </span>
                <span className="text-[10px] font-mono tracking-[0.16em] uppercase px-3 py-1 rounded-sm bg-white text-[#A58C6A] font-semibold border border-[#D9D0C3]">
                  In-Person &amp; VIP Consultations
                </span>
              </div>

              {/* Main Headline in Cormorant Garamond with italic bronze accent */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-normal text-[#222522] leading-[1.08] tracking-tight">
                Anatomical Precision. <br />
                <span className="italic font-light text-[#A58C6A]">French Surgical Mastery.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base lg:text-lg text-[#222522] leading-relaxed max-w-2xl font-light">
                <strong>Dr. Matt Stefanelli, MD, MBA, FEBOPRAS</strong> is a French and European
                board-certified plastic, reconstructive, and aesthetic surgeon and dedicated anatomist based in
                Dubai. As Scientific Director of iClass Anatomy, he harmonizes deep surgical
                science with understated European elegance.
              </p>

              {/* Quick Credentials Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-1">
                <div className="bg-white border border-[#D9D0C3] p-3 rounded-sm shadow-subtle space-y-1">
                  <p className="text-xs text-[#A58C6A] font-mono font-bold tracking-wider">CFCPRE</p>
                  <p className="text-[11px] text-[#222522] leading-tight font-medium">French Board Certified</p>
                </div>
                <div className="bg-white border border-[#D9D0C3] p-3 rounded-sm shadow-subtle space-y-1">
                  <p className="text-xs text-[#A58C6A] font-mono font-bold tracking-wider">FEBOPRAS</p>
                  <p className="text-[11px] text-[#222522] leading-tight font-medium">European Board Fellow</p>
                </div>
                <div className="bg-white border border-[#D9D0C3] p-3 rounded-sm shadow-subtle space-y-1">
                  <p className="text-xs text-[#A58C6A] font-mono font-bold tracking-wider">iClass Anatomy</p>
                  <p className="text-[11px] text-[#222522] leading-tight font-medium">Scientific Director</p>
                </div>
                <div className="bg-white border border-[#D9D0C3] p-3 rounded-sm shadow-subtle space-y-1">
                  <p className="text-xs text-[#A58C6A] font-mono font-bold tracking-wider">14 Papers</p>
                  <p className="text-[11px] text-[#222522] leading-tight font-medium">PubMed Indexed</p>
                </div>
              </div>

              {/* Action CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Button href="/book-consultation" variant="primary" size="lg">
                  <span>Request a Consultation</span>
                  <ArrowRight size={15} />
                </Button>
                <Button href="/treatments" variant="secondary" size="lg">
                  <span>Explore Treatments</span>
                </Button>
                <Button
                  href={buildWhatsAppUrl()}
                  variant="outline"
                  size="lg"
                  external
                >
                  <WhatsAppIcon size={16} color="#A58C6A" />
                  <span>WhatsApp Concierge</span>
                </Button>
              </div>

              {/* Regulatory Notice */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[#77766F]">
                <ShieldCheck size={14} className="text-[#A58C6A] shrink-0" />
                <span>
                  Licensed by Dubai Health Authority (DHA) &bull; FMC Medical Center, Umm Suqeim 3, Dubai
                </span>
              </div>
            </div>

            {/* Right Column (5 cols): Editorial Doctor Profile Suite with Avatar */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="bg-white border border-[#D9D0C3] p-6 sm:p-7 rounded-sm shadow-subtle space-y-5">
                  
                  {/* Doctor Profile Showcase Card */}
                  <div className="relative rounded-sm p-6 bg-gradient-to-b from-[#FAF8F5] via-[#F4F0E8] to-[#FAF8F5] border border-[#D9D0C3] flex flex-col items-center text-center space-y-4">
                    
                    {/* Top Credentials Pill */}
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono tracking-widest text-[#222522] uppercase px-3 py-1 bg-white rounded-full font-semibold border border-[#D9D0C3] shadow-sm">
                        Paris &bull; Dubai
                      </span>
                      <span className="text-[10px] font-mono tracking-wider text-[#A58C6A] uppercase px-2.5 py-1 bg-white rounded-full font-semibold border border-[#D9D0C3]">
                        DHA Licensed
                      </span>
                    </div>

                    {/* Prominent Doctor Avatar */}
                    <div className="py-1">
                      <DoctorAvatar size="2xl" showBadge />
                    </div>

                    {/* Name & Academic Degrees in Cormorant Garamond */}
                    <div className="space-y-1">
                      <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522] leading-tight">
                        Dr. Matt Stefanelli
                      </h2>
                      <p className="text-xs font-mono font-semibold text-[#A58C6A] tracking-wider uppercase">
                        MD, MBA, FEBOPRAS
                      </p>
                      <p className="text-xs text-[#77766F] max-w-xs mx-auto leading-relaxed pt-0.5">
                        French &amp; European Board-Certified Plastic, Reconstructive &amp; Aesthetic Surgeon
                      </p>
                    </div>

                    {/* Key Certifications Strip */}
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
                        <span className="text-[10px] font-mono text-[#A58C6A] font-bold block">DHA Dubai</span>
                        <span className="text-[11px] text-[#222522] font-medium leading-tight block">Specialist Surgeon</span>
                      </div>
                    </div>
                  </div>

                  {/* Practice Venue Card */}
                  <div className="bg-[#F4F0E8] border border-[#D9D0C3] p-3 rounded-sm flex flex-wrap items-center justify-between gap-2 text-xs text-[#222522]">
                    <div className="flex items-center gap-2 min-w-0">
                      <MapPin size={14} className="text-[#A58C6A] shrink-0" />
                      <span className="font-medium truncate">FMC Medical Center, Umm Suqeim 3, Dubai</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#A58C6A] font-bold uppercase bg-white px-2 py-0.5 rounded-sm border border-[#D9D0C3] shrink-0">
                      Sat&ndash;Thu
                    </span>
                  </div>

                  {/* Direct Contact Bar */}
                  <div className="pt-1 flex items-center justify-between text-xs border-t border-[#D9D0C3]">
                    <span className="text-[#77766F]">Private Concierge Desk:</span>
                    <a href="tel:+971522100080" className="text-[#222522] font-mono font-bold hover:text-[#A58C6A] transition-colors">
                      +971 52 210 0080
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: DOCTOR INTRODUCTION — SURGICAL MASTERY & FRENCH PEDIGREE
          Pure White background, split editorial layout, Cormorant Garamond typography
          ========================================================================= */}
      <section className="py-20 md:py-28 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual Frame (5 cols): Doctor Profile & Avatar Showcase */}
            <div className="lg:col-span-5">
              <div className="bg-[#F4F0E8] border border-[#D9D0C3] p-6 sm:p-7 rounded-sm shadow-subtle space-y-5">
                
                {/* Doctor Avatar Profile Banner */}
                <div className="bg-white border border-[#D9D0C3] p-5 rounded-sm flex items-center gap-4 shadow-subtle">
                  <DoctorAvatar size="lg" showBadge />
                  <div className="space-y-1 min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A] font-bold bg-[#F4F0E8] px-2 py-0.5 rounded-sm border border-[#D9D0C3]">
                      Specialist Plastic Surgeon
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] truncate">
                      Dr. Matt Stefanelli
                    </h3>
                    <p className="text-xs text-[#77766F] font-serif italic">
                      MD, MBA, FEBOPRAS &bull; French Board Certified
                    </p>
                  </div>
                </div>

                {/* Clinical Practice Standards */}
                <div className="bg-white border border-[#D9D0C3] p-4 rounded-sm text-xs text-[#222522] space-y-1.5 shadow-subtle">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58C6A] font-bold">
                    Surgical Dissection &amp; Safety Protocol
                  </span>
                  <p className="text-xs text-[#77766F] leading-relaxed">
                    Operating exclusively with real-time ultrasound guidance, deep plane sub-SMAS repositioning, and meticulous anatomical ligament preservation.
                  </p>
                </div>

                <div className="space-y-2.5 pt-1 text-xs text-[#222522] border-t border-[#D9D0C3]">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>Collège Français de Chirurgie Plastique (CFCPRE)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>Fellow of the European Board (FEBOPRAS / EBOPRAS)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>Registered with Conseil National de l&apos;Ordre des Médecins (Paris)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#A58C6A] shrink-0" />
                    <span>DHA Licensed Specialist Plastic Surgeon in Dubai</span>
                  </p>
                </div>

                <div className="pt-2">
                  <Button href="/about" variant="primary" size="sm" className="w-full justify-center">
                    <span>Read Complete Biography &amp; Credentials</span>
                    <ArrowRight size={13} />
                  </Button>
                </div>
              </div>
            </div>

            {/* Editorial Text (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                  Surgeon &amp; Clinical Anatomist
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522] leading-tight">
                  Surgical Artistry Grounded in <br />
                  <span className="italic text-[#A58C6A]">Deep Human Anatomy</span>
                </h2>
                <div className="w-16 h-0.5 bg-[#A58C6A]" />
              </div>

              <p className="text-sm sm:text-base text-[#222522] leading-relaxed font-light">
                Trained in the demanding public university hospitals of Paris &mdash; including Hôpital Saint-Louis,
                Henri Mondor, and Cochin &mdash; Dr. Matt Stefanelli acquired deep reconstructive expertise before
                refining his private aesthetic practice.
              </p>

              <p className="text-sm text-[#77766F] leading-relaxed">
                His dual identity as a board-certified plastic surgeon and dedicated clinical anatomist shapes
                every procedure. By prioritizing deep tissue repositioning over skin tension, Dr. Stefanelli achieves
                natural, harmonious results that endure &mdash; eliminating the pulled or over-treated appearance common
                in cosmetic surgery.
              </p>

              {/* Three Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                <div className="bg-[#F4F0E8] p-4 rounded-sm border border-[#D9D0C3] space-y-1.5">
                  <p className="font-medium text-[#222522] text-xs font-serif text-base">The French Touch</p>
                  <p className="text-[11px] text-[#77766F] leading-relaxed">Natural elegance, anatomical proportion, and understated refinement.</p>
                </div>
                <div className="bg-[#F4F0E8] p-4 rounded-sm border border-[#D9D0C3] space-y-1.5">
                  <p className="font-medium text-[#222522] text-xs font-serif text-base">Anatomical Safety</p>
                  <p className="text-[11px] text-[#77766F] leading-relaxed">Subcutaneous plane preservation and real-time ultrasound guidance.</p>
                </div>
                <div className="bg-[#F4F0E8] p-4 rounded-sm border border-[#D9D0C3] space-y-1.5">
                  <p className="font-medium text-[#222522] text-xs font-serif text-base">Academic Rigor</p>
                  <p className="text-[11px] text-[#77766F] leading-relaxed">14 PubMed papers and global surgical faculty directorship.</p>
                </div>
              </div>

              <div className="pt-2">
                <Button href="/about" variant="secondary" size="md">
                  <span>Explore Dr. Stefanelli&apos;s Curriculum Vitae</span>
                  <ArrowRight size={14} />
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: TREATMENT CATEGORIES — 10 ANATOMICAL DISCIPLINES
          Warm Ivory background, architectural cards, local photography
          ========================================================================= */}
      <section className="py-20 md:py-28 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D0C3] pb-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                Clinical Repertoire
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522]">
                Ten Disciplines of Surgical Excellence
              </h2>
              <p className="text-xs sm:text-sm text-[#77766F] max-w-xl">
                48 specialized surgical and non-surgical procedures organized across 10 anatomical clinical disciplines.
              </p>
            </div>

            <Button href="/treatments" variant="secondary" size="md">
              <span>View Full Treatment Directory</span>
              <ArrowRight size={14} />
            </Button>
          </div>

          {/* Grid of Treatment Category Cards with Local Photography */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {treatmentsData.map((category) => {
              const categoryImage = TREATMENT_CATEGORY_IMAGES[category.slug] || SITE_IMAGES.homeHero

              return (
                <Link
                  key={category.id}
                  href={`/treatments/${category.slug}`}
                  className="group rounded-sm border border-[#D9D0C3] bg-white overflow-hidden hover:border-[#A58C6A] transition-all flex flex-col justify-between shadow-subtle hover:shadow-card"
                >
                  {/* Category Image Header */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F0E8]">
                    <Image
                      src={categoryImage.src}
                      alt={categoryImage.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/80 via-[#222522]/20 to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-[#F4F0E8] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#222522]/80 backdrop-blur-sm">
                      {category.procedures.length} Procedures
                    </span>
                  </div>

                  {/* Content Body */}
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h3 className="font-serif font-medium text-[#222522] text-base group-hover:text-[#A58C6A] transition-colors leading-snug">
                        {category.name}
                      </h3>
                      <p className="text-[11px] text-[#77766F] leading-relaxed line-clamp-2">
                        {category.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#D9D0C3] flex items-center justify-between text-[11px] mt-2">
                      <span className="font-semibold text-[#A58C6A] group-hover:underline">
                        Explore
                      </span>
                      <ArrowRight size={12} className="text-[#A58C6A] transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: ANATOMICAL LEADERSHIP & ICLASS ANATOMY (DEDICATED DARK EDITORIAL)
          Deep Charcoal background, scientific credibility, international masterclasses
          ========================================================================= */}
      <section className="py-20 md:py-28 bg-[#222522] text-[#F4F0E8] border-b border-[#333733]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column (6 cols): Scientific Leadership Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                Anatomical Leadership
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-white leading-tight">
                Scientific Directorship &amp; <br />
                <span className="italic text-[#A58C6A]">Anatomical Education</span>
              </h2>
              <div className="w-16 h-0.5 bg-[#A58C6A]" />

              <p className="text-sm sm:text-base text-[#D9D0C3] leading-relaxed font-light">
                As Co-founder and Scientific Director of <strong>iClass Anatomy</strong> and <strong>IDISSECT Dubai</strong>,
                Dr. Matt Stefanelli leads world-renowned cadaveric dissection courses and clinical workshops.
                His curriculum trains thousands of plastic surgeons, dermatologists, and aesthetic physicians globally
                in ultrasound-guided facial anatomy and complication prevention.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="border border-[#333733] bg-[#1A1C1A] p-4 rounded-sm space-y-1">
                  <p className="text-2xl font-serif text-[#A58C6A]">5,000+</p>
                  <p className="text-xs text-[#D9D0C3] font-medium">Surgeons Trained Globally</p>
                  <p className="text-[10px] text-[#77766F]">Across Europe, Middle East &amp; Asia</p>
                </div>
                <div className="border border-[#333733] bg-[#1A1C1A] p-4 rounded-sm space-y-1">
                  <p className="text-2xl font-serif text-[#A58C6A]">14</p>
                  <p className="text-xs text-[#D9D0C3] font-medium">PubMed Publications</p>
                  <p className="text-[10px] text-[#77766F]">Peer-reviewed surgical research</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button href="/education" variant="accent" size="md">
                  <span>Explore Education &amp; Symposiums</span>
                  <ArrowRight size={14} />
                </Button>
                <Button href="/research-publications" variant="secondary" size="md">
                  <span>Scientific Papers</span>
                </Button>
              </div>
            </div>

            {/* Right Column (6 cols): Local Photographic Imagery */}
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
                    iClass Anatomy Global Faculty
                  </span>
                  <p className="text-sm font-serif text-[#F4F0E8]">
                    Mastering facial danger zones &amp; ultrasound-guided subcutaneous planes
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: FEATURED SURGICAL INNOVATIONS — BENTO SHOWCASES
          Pure White background, #FrenchButtReshaping, Facelift, HD Liposculpture, Intimate
          ========================================================================= */}
      <section className="py-20 md:py-28 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
              Signature Innovations
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522]">
              Featured Surgical Treatments
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
            <p className="text-xs sm:text-sm text-[#77766F] pt-1">
              Recognized worldwide for proprietary surgical protocols combining ultrasound guidance, anatomical tissue preservation, and harmonious aesthetic outcomes.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Bento Card 1: #FrenchButtReshaping (8 cols) */}
            <div className="md:col-span-8 bg-[#F4F0E8] rounded-sm border border-[#D9D0C3] overflow-hidden flex flex-col justify-between shadow-subtle hover:border-[#A58C6A] transition-all">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 p-6 sm:p-8">
                <div className="sm:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#222522] uppercase tracking-widest px-3 py-1 rounded-sm bg-white border border-[#D9D0C3]">
                      Proprietary Protocol
                    </span>
                    <span className="text-xs text-[#77766F] font-mono">Ultrasound Guided &bull; GRAFT Score</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                    #FrenchButtReshaping
                  </h3>

                  <p className="text-xs sm:text-sm text-[#222522] leading-relaxed font-light">
                    An internationally registered surgical protocol engineered by Dr. Stefanelli. Combining
                    high-definition liposculpture with intraoperative ultrasound-guided subcutaneous fat grafting,
                    strictly respecting anatomical tissue planes to guarantee maximum hemodynamic safety.
                  </p>

                  <div className="grid grid-cols-3 gap-2.5 pt-2">
                    <div className="bg-white p-3 rounded-sm border border-[#D9D0C3] text-xs">
                      <p className="font-bold text-[#222522] font-mono">100%</p>
                      <p className="text-[10px] text-[#77766F]">Subcutaneous</p>
                    </div>
                    <div className="bg-white p-3 rounded-sm border border-[#D9D0C3] text-xs">
                      <p className="font-bold text-[#222522] font-mono">Ultrasound</p>
                      <p className="text-[10px] text-[#77766F]">Guided Cannula</p>
                    </div>
                    <div className="bg-white p-3 rounded-sm border border-[#D9D0C3] text-xs">
                      <p className="font-bold text-[#222522] font-mono">GRAFT</p>
                      <p className="text-[10px] text-[#77766F]">Safety Index</p>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto rounded-sm overflow-hidden border border-[#D9D0C3]">
                  <Image
                    src={TREATMENT_CATEGORY_IMAGES['buttock-surgery'].src}
                    alt={TREATMENT_CATEGORY_IMAGES['buttock-surgery'].alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                </div>
              </div>

              <div className="px-6 sm:px-8 py-3.5 bg-white border-t border-[#D9D0C3] flex items-center justify-between">
                <span className="text-xs text-[#77766F]">Buttock Reshaping &amp; Implants</span>
                <Link
                  href="/treatments/buttock-surgery/french-butt-reshaping-dubai"
                  className="text-xs font-semibold text-[#A58C6A] hover:text-[#222522] inline-flex items-center gap-1.5"
                >
                  <span>Explore Procedure Guide</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Bento Card 2: Deep Plane Facelift (4 cols) */}
            <div className="md:col-span-4 bg-[#F4F0E8] rounded-sm border border-[#D9D0C3] overflow-hidden flex flex-col justify-between shadow-subtle hover:border-[#A58C6A] transition-all">
              <div className="p-6 space-y-4">
                <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-[#D9D0C3]">
                  <Image
                    src={TREATMENT_CATEGORY_IMAGES['face-surgery'].src}
                    alt={TREATMENT_CATEGORY_IMAGES['face-surgery'].alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono font-bold text-[#222522] uppercase tracking-widest px-2.5 py-0.5 rounded-sm bg-white border border-[#D9D0C3]">
                    Facial Architecture
                  </span>
                  <h3 className="text-xl font-serif font-normal text-[#222522]">
                    Deep Plane Facelift &amp; Neck Lift
                  </h3>
                  <p className="text-xs text-[#77766F] leading-relaxed">
                    Composite sub-SMAS release of facial retaining ligaments, repositioning deeper structural
                    tissues rather than pulling skin for a refreshed, unoperated outcome.
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-white border-t border-[#D9D0C3] flex items-center justify-between">
                <span className="text-[11px] text-[#77766F]">Sub-SMAS &bull; Neck Contour</span>
                <Link
                  href="/treatments/face-surgery/facelift-dubai"
                  className="text-xs font-semibold text-[#A58C6A] hover:text-[#222522] inline-flex items-center gap-1"
                >
                  <span>Procedure Guide</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Bento Card 3: Dynamic HD Liposculpture (6 cols) */}
            <div className="md:col-span-6 bg-[#F4F0E8] rounded-sm border border-[#D9D0C3] overflow-hidden flex flex-col justify-between shadow-subtle hover:border-[#A58C6A] transition-all">
              <div className="p-6 space-y-4">
                <div className="relative aspect-[16/9] rounded-sm overflow-hidden border border-[#D9D0C3]">
                  <Image
                    src={TREATMENT_CATEGORY_IMAGES['body-contouring'].src}
                    alt={TREATMENT_CATEGORY_IMAGES['body-contouring'].alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 450px"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono font-bold text-[#222522] uppercase tracking-widest px-2.5 py-0.5 rounded-sm bg-white border border-[#D9D0C3]">
                    Body Contouring
                  </span>
                  <h3 className="text-xl font-serif font-normal text-[#222522]">
                    Dynamic HD Liposculpture
                  </h3>
                  <p className="text-xs text-[#77766F] leading-relaxed">
                    Total Definer certified technique revealing natural muscular anatomy while preserving smooth,
                    soft tissue transitions and athletic definition.
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-white border-t border-[#D9D0C3] flex items-center justify-between">
                <span className="text-[11px] text-[#77766F]">Total Definer &bull; VASER</span>
                <Link
                  href="/treatments/body-contouring/high-definition-liposculpture-dubai"
                  className="text-xs font-semibold text-[#A58C6A] hover:text-[#222522] inline-flex items-center gap-1"
                >
                  <span>Procedure Guide</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Bento Card 4: Intimate Rejuvenation (6 cols) */}
            <div className="md:col-span-6 bg-[#F4F0E8] rounded-sm border border-[#D9D0C3] overflow-hidden flex flex-col justify-between shadow-subtle hover:border-[#A58C6A] transition-all">
              <div className="p-6 space-y-4">
                <div className="relative aspect-[16/9] rounded-sm overflow-hidden border border-[#D9D0C3]">
                  <Image
                    src={TREATMENT_CATEGORY_IMAGES['female-intimate-surgery'].src}
                    alt={TREATMENT_CATEGORY_IMAGES['female-intimate-surgery'].alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 450px"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono font-bold text-[#222522] uppercase tracking-widest px-2.5 py-0.5 rounded-sm bg-white border border-[#D9D0C3]">
                    Sub-Specialty
                  </span>
                  <h3 className="text-xl font-serif font-normal text-[#222522]">
                    Intimate Aesthetic Surgery
                  </h3>
                  <p className="text-xs text-[#77766F] leading-relaxed">
                    Active member of ISGAPS (International Society of Genital Aesthetics &amp; Plastic Surgery).
                    Discreet, compassionate surgical and non-surgical rejuvenation.
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-white border-t border-[#D9D0C3] flex items-center justify-between">
                <span className="text-[11px] text-[#77766F]">ISGAPS &bull; Absolute Discretion</span>
                <Link
                  href="/treatments/female-intimate-surgery/labiaplasty-dubai"
                  className="text-xs font-semibold text-[#A58C6A] hover:text-[#222522] inline-flex items-center gap-1"
                >
                  <span>Procedure Guide</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: SCIENTIFIC RESEARCH & 14 PUBMED PUBLICATIONS
          Warm Ivory background, journal editorial layout
          ========================================================================= */}
      <section className="py-20 md:py-28 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D9D0C3] pb-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                NLM &bull; PubMed Indexed
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522]">
                Scientific Research &amp; Publications
              </h2>
              <p className="text-xs sm:text-sm text-[#77766F] max-w-xl">
                14 peer-reviewed scientific articles published in international plastic surgery journals under{' '}
                <em>Beustes-Stefanelli M</em> / <em>Stefanelli M</em>.
              </p>
            </div>

            <Button href="/research-publications" variant="secondary" size="md">
              <span>View All 14 Publications</span>
              <ExternalLink size={13} />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredPublications.map((pub, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-sm border border-[#D9D0C3] flex flex-col justify-between space-y-4 shadow-subtle hover:border-[#A58C6A] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#A58C6A] font-mono">
                    <span className="font-bold">PMID: {pub.pmid}</span>
                    <span className="text-[#77766F]">{pub.year}</span>
                  </div>
                  <h3 className="font-serif font-medium text-[#222522] text-base line-clamp-2 leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-[#77766F] font-mono italic">{pub.journal}</p>
                </div>

                <div className="pt-3 border-t border-[#D9D0C3] flex items-center justify-between text-xs">
                  <span className="text-[#77766F] text-[11px]">{pub.authors[0]} et al.</span>
                  <a
                    href={pub.pubmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A58C6A] font-semibold hover:underline inline-flex items-center gap-1 text-[11px]"
                  >
                    <span>Read on PubMed</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 7: PATIENT STORIES & CLINICAL DISCRETION
          Pure White background, verified reviews, UAE PDPL privacy
          ========================================================================= */}
      <section className="py-20 md:py-28 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
              Verified Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522]">
              Patient Experiences &amp; Discretion
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
            <p className="text-xs sm:text-sm text-[#77766F] pt-1">
              Reviews verified independently through Clinics on Call. We maintain strict adherence to DHA medical advertising bylaws &mdash; patient confidentiality and dignity remain our core foundation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#F4F0E8] p-8 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex text-[#A58C6A] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[11px] font-mono text-[#222522] bg-white px-2.5 py-0.5 rounded-sm font-bold border border-[#D9D0C3]">
                  Verified Patient &bull; Clinics on Call
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#222522] leading-relaxed italic font-light">
                &ldquo;Dr. Stefanelli is exceptionally precise and calm. He explained the anatomical details of the procedure
                thoroughly, and the post-operative follow-up at FMC Medical Center in Dubai was truly five-star.&rdquo;
              </p>
              <div className="pt-2 border-t border-[#D9D0C3] flex justify-between items-center text-xs">
                <span className="font-semibold text-[#222522]">Sarah M.</span>
                <span className="text-[#77766F]">Dubai, UAE</span>
              </div>
            </div>

            <div className="bg-[#F4F0E8] p-8 rounded-sm border border-[#D9D0C3] shadow-subtle space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex text-[#A58C6A] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[11px] font-mono text-[#222522] bg-white px-2.5 py-0.5 rounded-sm font-bold border border-[#D9D0C3]">
                  Verified Patient &bull; Clinics on Call
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#222522] leading-relaxed italic font-light">
                &ldquo;Traveled from Europe for my consultation and treatment. The French aesthetic philosophy really shines
                through &mdash; natural harmony without any exaggerated appearance. Highest recommendation.&rdquo;
              </p>
              <div className="pt-2 border-t border-[#D9D0C3] flex justify-between items-center text-xs">
                <span className="font-semibold text-[#222522]">Fatimah A.</span>
                <span className="text-[#77766F]">International Patient</span>
              </div>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/patient-stories"
              className="text-xs text-[#A58C6A] font-semibold hover:underline inline-flex items-center gap-1"
            >
              <span>View All Verified Patient Stories &amp; Testimonials</span>
              <ArrowRight size={13} />
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 8: CONSULTATION SUITE & APPOINTMENT CTAs
          Warm Ivory background, full-width consultation suite photography
          ========================================================================= */}
      <section className="py-20 md:py-28 bg-[#F4F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D9D0C3] rounded-sm p-8 sm:p-12 shadow-card space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                  Private Appointments
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522]">
                  Schedule a Consultation with Dr. Matt Stefanelli
                </h2>
                <div className="w-16 h-0.5 bg-[#A58C6A]" />
                <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed max-w-xl font-light">
                  In-person clinical evaluations are held at FMC Medical Center in Umm Suqeim 3, Al Wasl Road, Dubai.
                  Each appointment includes comprehensive anatomical examination, ultrasound tissue mapping, and personalized surgical design.
                </p>

                <div className="space-y-2 pt-2 text-xs text-[#222522]">
                  <p className="flex items-center gap-2">
                    <MapPin size={15} className="text-[#A58C6A] shrink-0" />
                    <span>FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock size={15} className="text-[#A58C6A] shrink-0" />
                    <span>Saturday &ndash; Thursday: 10:00 &ndash; 20:00 (Friday Closed)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={15} className="text-[#A58C6A] shrink-0" />
                    <span className="font-mono text-[#222522] font-semibold">+971 52 210 0080</span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                {/* Local Consultation Suite Photography Frame */}
                <div className="relative aspect-[16/9] rounded-sm overflow-hidden border border-[#D9D0C3] mb-2 shadow-subtle">
                  <Image
                    src={SITE_IMAGES.consultationSuite.src}
                    alt={SITE_IMAGES.consultationSuite.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-white uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#222522]/80">
                    FMC Consultation Suite
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <Button
                    href="/book-consultation"
                    variant="primary"
                    size="lg"
                    className="w-full sm:flex-1 justify-center"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight size={15} />
                  </Button>

                  <Button
                    href="/contact"
                    variant="secondary"
                    size="lg"
                    className="w-full sm:flex-1 justify-center"
                  >
                    <span>Submit Query</span>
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
                  <span>WhatsApp Concierge Triage (+971 52 210 0080)</span>
                </Button>

                <a
                  href="https://www.google.com/maps?q=25.1379751,55.203172"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-[#D9D0C3] bg-[#F4F0E8] text-xs font-semibold text-[#222522] hover:text-[#A58C6A] hover:border-[#A58C6A] transition-colors shadow-subtle text-center max-w-full"
                >
                  <MapPin size={14} className="text-[#A58C6A] shrink-0" />
                  <span className="truncate">GPS: 25.1379751, 55.203172 (FMC Medical Center)</span>
                  <ExternalLink size={12} className="shrink-0" />
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
