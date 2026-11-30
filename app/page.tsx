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
    <div className="flex flex-col w-full overflow-hidden bg-white">
      
      {/* =========================================================================
          SECTION 1: HERO SECTION — IMAGE-LED EDITORIAL COMPOSITION
          Inspired by drapesos.com: Crisp typography, verified credentials, local photography
          ========================================================================= */}
      <section className="relative bg-[#F2F6F6] py-16 md:py-24 border-b border-[#E7EEEE] overflow-hidden">
        {/* Subtle architectural background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-[#F2F6F6]/95 to-[#EBF2F1]/80 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            
            {/* Left Column (7 cols): Clinical Authority & Headline */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary">
                  French Touch in Dubai
                </Badge>
                <Badge variant="accent">
                  In-Person Consultations
                </Badge>
              </div>

              {/* Main Headline */}
              <h1 className="text-2xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#153C46] leading-[1.15] tracking-tight break-words">
                Anatomical Precision.{' '}
                <span className="block mt-1 text-[#347F7C]">
                  French Aesthetic Mastery.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base lg:text-lg text-[#263B42] leading-relaxed max-w-2xl font-normal">
                <strong>Dr. Matt Stefanelli, MD, MBA, FEBOPRAS</strong> is a French and European
                board-certified plastic, reconstructive, and aesthetic surgeon and anatomist based in
                Dubai. As Scientific Director of iClass Anatomy, he harmonizes deep anatomical
                science with understated European elegance.
              </p>

              {/* Quick Credentials Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-2">
                <div className="bg-white border border-[#E7EEEE] p-2.5 sm:p-3.5 rounded shadow-subtle space-y-1">
                  <p className="text-xs text-[#347F7C] font-mono font-bold tracking-wider">CFCPRE</p>
                  <p className="text-[11px] text-[#263B42] leading-tight font-medium">French Board Certified</p>
                </div>
                <div className="bg-white border border-[#E7EEEE] p-2.5 sm:p-3.5 rounded shadow-subtle space-y-1">
                  <p className="text-xs text-[#347F7C] font-mono font-bold tracking-wider">FEBOPRAS</p>
                  <p className="text-[11px] text-[#263B42] leading-tight font-medium">European Board Fellow</p>
                </div>
                <div className="bg-white border border-[#E7EEEE] p-2.5 sm:p-3.5 rounded shadow-subtle space-y-1">
                  <p className="text-xs text-[#347F7C] font-mono font-bold tracking-wider">iClass Anatomy</p>
                  <p className="text-[11px] text-[#263B42] leading-tight font-medium">Scientific Director</p>
                </div>
                <div className="bg-white border border-[#E7EEEE] p-2.5 sm:p-3.5 rounded shadow-subtle space-y-1">
                  <p className="text-xs text-[#347F7C] font-mono font-bold tracking-wider">14 Papers</p>
                  <p className="text-[11px] text-[#263B42] leading-tight font-medium">PubMed Indexed</p>
                </div>
              </div>

              {/* Dual Action CTAs: Deep Petrol Primary, Pure White Secondary */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-3">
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
                  <WhatsAppIcon size={16} color="#25D366" />
                  <span>WhatsApp Concierge</span>
                </Button>
              </div>

              {/* Regulatory Notice */}
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-[#71818A]">
                <ShieldCheck size={14} className="text-[#347F7C] shrink-0" />
                <span>
                  Licensed by Dubai Health Authority (DHA) &bull; FMC Medical Center, Umm Suqeim 3
                </span>
              </div>
            </div>

            {/* Right Column (5 cols): Doctor Avatar & Clinical Authority Profile Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="bg-white border border-[#E7EEEE] p-5 sm:p-6 rounded-lg shadow-corporate space-y-5">
                  
                  {/* Doctor Avatar Showcase Card */}
                  <div className="relative rounded-lg p-5 sm:p-6 bg-gradient-to-b from-[#F2F6F6] via-white to-[#F2F6F6] border border-[#E7EEEE] flex flex-col items-center text-center space-y-4">
                    
                    {/* Top Credentials Pill */}
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono tracking-widest text-[#153C46] uppercase px-3 py-1 bg-white rounded-full font-semibold border border-[#E7EEEE] shadow-sm">
                        Paris &bull; Dubai
                      </span>
                      <span className="text-[10px] font-mono tracking-wider text-[#347F7C] uppercase px-2.5 py-1 bg-[#DCEBE9] rounded-full font-semibold">
                        DHA Licensed
                      </span>
                    </div>

                    {/* Prominent Doctor Avatar */}
                    <div className="py-1">
                      <DoctorAvatar size="2xl" showBadge />
                    </div>

                    {/* Name & Academic Credentials */}
                    <div className="space-y-1">
                      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#153C46] leading-tight">
                        Dr. Matt Stefanelli
                      </h2>
                      <p className="text-xs font-mono font-semibold text-[#347F7C] tracking-wide">
                        MD, MBA, FEBOPRAS
                      </p>
                      <p className="text-xs text-[#263B42] max-w-xs mx-auto leading-relaxed pt-0.5">
                        French &amp; European Board-Certified Plastic, Reconstructive &amp; Aesthetic Surgeon
                      </p>
                    </div>

                    {/* Key Certifications Strip */}
                    <div className="grid grid-cols-2 gap-2 w-full pt-1 text-left">
                      <div className="bg-white p-2.5 rounded border border-[#E7EEEE] space-y-0.5 shadow-subtle">
                        <span className="text-[10px] font-mono text-[#347F7C] font-bold block">CFCPRE (Paris)</span>
                        <span className="text-[11px] text-[#263B42] font-medium leading-tight block">French Board Certified</span>
                      </div>
                      <div className="bg-white p-2.5 rounded border border-[#E7EEEE] space-y-0.5 shadow-subtle">
                        <span className="text-[10px] font-mono text-[#347F7C] font-bold block">FEBOPRAS (Europe)</span>
                        <span className="text-[11px] text-[#263B42] font-medium leading-tight block">European Board Fellow</span>
                      </div>
                      <div className="bg-white p-2.5 rounded border border-[#E7EEEE] space-y-0.5 shadow-subtle">
                        <span className="text-[10px] font-mono text-[#347F7C] font-bold block">iClass Anatomy</span>
                        <span className="text-[11px] text-[#263B42] font-medium leading-tight block">Scientific Director</span>
                      </div>
                      <div className="bg-white p-2.5 rounded border border-[#E7EEEE] space-y-0.5 shadow-subtle">
                        <span className="text-[10px] font-mono text-[#347F7C] font-bold block">DHA Dubai</span>
                        <span className="text-[11px] text-[#263B42] font-medium leading-tight block">Specialist Surgeon</span>
                      </div>
                    </div>
                  </div>

                  {/* Practice Venue Card */}
                  <div className="bg-[#F2F6F6] border border-[#E7EEEE] p-3 rounded flex flex-wrap items-center justify-between gap-2 text-xs text-[#263B42]">
                    <div className="flex items-center gap-2 min-w-0">
                      <MapPin size={14} className="text-[#347F7C] shrink-0" />
                      <span className="font-medium truncate">FMC Medical Center, Umm Suqeim 3, Dubai</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#347F7C] font-bold uppercase bg-white px-2 py-0.5 rounded border border-[#E7EEEE] shrink-0">
                      Sat&ndash;Thu
                    </span>
                  </div>

                  {/* Direct Contact Bar */}
                  <div className="pt-1 flex items-center justify-between text-xs border-t border-[#E7EEEE]">
                    <span className="text-[#71818A]">Private Concierge Desk:</span>
                    <a href="tel:+971522100080" className="text-[#153C46] font-mono font-bold hover:text-[#347F7C] transition-colors">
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
          SECTION 2: DOCTOR INTRODUCTION
          "Meet Dr. Matt Stefanelli" — Surgical Mastery & French Hospital Pedigree
          ========================================================================= */}
      <section className="py-20 md:py-24 bg-white border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Frame (5 cols): Doctor Profile & Avatar Showcase */}
            <div className="lg:col-span-5">
              <div className="bg-[#F2F6F6] border border-[#E7EEEE] p-5 sm:p-6 rounded-lg shadow-subtle space-y-5">
                
                {/* Doctor Avatar Profile Banner */}
                <div className="bg-white border border-[#E7EEEE] p-5 rounded-lg flex items-center gap-4 shadow-subtle">
                  <DoctorAvatar size="lg" showBadge />
                  <div className="space-y-1 min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#347F7C] font-bold bg-[#DCEBE9] px-2 py-0.5 rounded">
                      Specialist Plastic Surgeon
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#153C46] truncate">
                      Dr. Matt Stefanelli
                    </h3>
                    <p className="text-xs text-[#71818A] font-serif italic">
                      MD, MBA, FEBOPRAS &bull; French Board Certified
                    </p>
                  </div>
                </div>

                {/* Clinical Practice Standards */}
                <div className="bg-white border border-[#E7EEEE] p-3.5 rounded text-xs text-[#263B42] space-y-1.5 shadow-subtle">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#153C46] font-bold">
                    Surgical Dissection &amp; Safety Protocol
                  </span>
                  <p className="text-[11px] text-[#71818A] leading-relaxed">
                    Operating exclusively with real-time ultrasound guidance, deep plane sub-SMAS repositioning, and meticulous anatomical ligament preservation.
                  </p>
                </div>

                <div className="space-y-2.5 pt-1 text-xs text-[#263B42] border-t border-[#E7EEEE]">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#347F7C] shrink-0" />
                    <span>Collège Français de Chirurgie Plastique (CFCPRE)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#347F7C] shrink-0" />
                    <span>Fellow of the European Board (FEBOPRAS / EBOPRAS)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#347F7C] shrink-0" />
                    <span>Registered with Conseil National de l&apos;Ordre des Médecins (Paris)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-[#347F7C] shrink-0" />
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
              <div className="space-y-2">
                <Badge variant="accent">Surgeon &amp; Anatomist</Badge>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#153C46]">
                  Surgical Artistry Grounded in Deep Human Anatomy
                </h2>
                <div className="w-20 h-0.5 bg-[#347F7C]" />
              </div>

              <p className="text-sm text-[#263B42] leading-relaxed">
                Trained in the demanding public university hospitals of Paris &mdash; including Hôpital Saint-Louis,
                Henri Mondor, and Cochin &mdash; Dr. Matt Stefanelli acquired deep reconstructive expertise before
                refining his private aesthetic practice.
              </p>

              <p className="text-sm text-[#71818A] leading-relaxed">
                His dual identity as a board-certified plastic surgeon and dedicated clinical anatomist shapes
                every procedure. By prioritizing deep tissue repositioning over skin tension, Dr. Stefanelli achieves
                natural, harmonious results that endure &mdash; eliminating the pulled or over-treated appearance common
                in cosmetic surgery.
              </p>

              {/* Three Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                <div className="bg-[#F2F6F6] p-4 rounded border border-[#E7EEEE] space-y-1.5">
                  <p className="font-bold text-[#153C46] text-xs font-serif">The French Touch</p>
                  <p className="text-[11px] text-[#71818A] leading-relaxed">Natural elegance, anatomical proportion, and understated refinement.</p>
                </div>
                <div className="bg-[#F2F6F6] p-4 rounded border border-[#E7EEEE] space-y-1.5">
                  <p className="font-bold text-[#153C46] text-xs font-serif">Anatomical Safety</p>
                  <p className="text-[11px] text-[#71818A] leading-relaxed">Subcutaneous plane preservation and real-time ultrasound guidance.</p>
                </div>
                <div className="bg-[#F2F6F6] p-4 rounded border border-[#E7EEEE] space-y-1.5">
                  <p className="font-bold text-[#153C46] text-xs font-serif">Academic Rigor</p>
                  <p className="text-[11px] text-[#71818A] leading-relaxed">14 PubMed papers and global surgical faculty directorship.</p>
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
          SECTION 3: TREATMENT CATEGORIES — IMAGE-LED BENTO GRID
          10 Specialized Disciplines featuring local photography cards
          ========================================================================= */}
      <section className="py-20 md:py-24 bg-[#F2F6F6] border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E7EEEE] pb-6">
            <div className="space-y-2">
              <Badge variant="primary">Clinical Specialties</Badge>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#153C46]">
                Treatment Categories
              </h2>
              <p className="text-xs sm:text-sm text-[#71818A] max-w-xl">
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
                  className="group rounded-lg border border-[#E7EEEE] bg-white overflow-hidden hover:border-[#347F7C]/60 transition-all flex flex-col justify-between shadow-subtle hover:shadow-corporate"
                >
                  {/* Category Image Header */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F2F6F6]">
                    <Image
                      src={categoryImage.src}
                      alt={categoryImage.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/80 via-[#153C46]/20 to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-white font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#153C46]/80 backdrop-blur-sm">
                      {category.procedures.length} Procedures
                    </span>
                  </div>

                  {/* Content Body */}
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h3 className="font-serif font-bold text-[#153C46] text-sm group-hover:text-[#347F7C] transition-colors leading-snug">
                        {category.name}
                      </h3>
                      <p className="text-[11px] text-[#71818A] leading-relaxed line-clamp-2">
                        {category.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E7EEEE] flex items-center justify-between text-[11px] mt-2">
                      <span className="font-semibold text-[#347F7C] group-hover:underline">
                        Explore
                      </span>
                      <ArrowRight size={12} className="text-[#347F7C] transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: PROFESSIONAL EXPERIENCE & ACADEMIC TRACK RECORD
          ========================================================================= */}
      <section className="py-20 md:py-24 bg-white border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="accent">International Track Record</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#153C46]">
              Professional Experience &amp; Academic Leadership
            </h2>
            <div className="w-24 h-0.5 bg-[#347F7C] mx-auto" />
            <p className="text-xs sm:text-sm text-[#71818A] pt-1">
              Combining 20+ years of clinical surgical practice in Paris and Dubai with international academic directorship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#F2F6F6] p-6 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <div className="w-10 h-10 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46]">
                <GraduationCap size={20} />
              </div>
              <h3 className="font-serif font-bold text-[#153C46] text-base">Paris Medical School &amp; Board</h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Doctor of Medicine (MD) from University of Paris. French Board Certified in Plastic, Reconstructive and Aesthetic Surgery (CFCPRE).
              </p>
            </div>

            <div className="bg-[#F2F6F6] p-6 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <div className="w-10 h-10 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46]">
                <Award size={20} />
              </div>
              <h3 className="font-serif font-bold text-[#153C46] text-base">European Fellowship (EBOPRAS)</h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Fellow of the European Board of Plastic, Reconstructive and Aesthetic Surgery (FEBOPRAS). Executive MBA in Healthcare Management.
              </p>
            </div>

            <div className="bg-[#F2F6F6] p-6 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <div className="w-10 h-10 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46]">
                <Microscope size={20} />
              </div>
              <h3 className="font-serif font-bold text-[#153C46] text-base">iClass Anatomy &amp; IDISSECT</h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Co-founder &amp; Scientific Director of iClass Anatomy and IDISSECT Dubai. Training thousands of international aesthetic doctors annually.
              </p>
            </div>

            <div className="bg-[#F2F6F6] p-6 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <div className="w-10 h-10 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46]">
                <Heart size={20} />
              </div>
              <h3 className="font-serif font-bold text-[#153C46] text-base">WORLDPLAST Foundation</h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Humanitarian plastic surgery missions providing pro bono reconstructive care for children with clefts and traumatic injuries worldwide.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5: COMMITMENT TO PATIENTS & ETHICAL CODE
          ========================================================================= */}
      <section className="py-20 md:py-24 bg-[#F2F6F6] border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <Badge variant="primary">Clinical Philosophy</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#153C46]">
              Our Commitment to Patients
            </h2>
            <div className="w-24 h-0.5 bg-[#347F7C] mx-auto" />
            <p className="text-xs sm:text-sm text-[#71818A] pt-1">
              Ethical, patient-first care rooted in anatomical science and the understated French aesthetic tradition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white p-7 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <div className="w-9 h-9 rounded bg-[#DCEBE9] text-[#153C46] flex items-center justify-center font-bold text-sm font-mono">
                01
              </div>
              <h3 className="font-serif font-bold text-[#153C46] text-base">
                Thorough Consultation
              </h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Every consultation begins with careful listening, clinical photography, and ultrasound mapping when indicated. No rushed assessments.
              </p>
            </div>

            <div className="bg-white p-7 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <div className="w-9 h-9 rounded bg-[#DCEBE9] text-[#153C46] flex items-center justify-center font-bold text-sm font-mono">
                02
              </div>
              <h3 className="font-serif font-bold text-[#153C46] text-base">
                Natural-Looking Results
              </h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                We prioritize restoring anatomical vectors and volume balance rather than pulling or inflating tissues, preserving individual character.
              </p>
            </div>

            <div className="bg-white p-7 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <div className="w-9 h-9 rounded bg-[#DCEBE9] text-[#153C46] flex items-center justify-center font-bold text-sm font-mono">
                03
              </div>
              <h3 className="font-serif font-bold text-[#153C46] text-base">
                Anatomical Precision &amp; Safety
              </h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Deep knowledge of facial danger zones and subcutaneous planes ensures procedures are performed with the highest safety thresholds.
              </p>
            </div>

            <div className="bg-white p-7 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-3">
              <div className="w-9 h-9 rounded bg-[#DCEBE9] text-[#153C46] flex items-center justify-center font-bold text-sm font-mono">
                04
              </div>
              <h3 className="font-serif font-bold text-[#153C46] text-base">
                No Over-Treatment Philosophy
              </h3>
              <p className="text-xs text-[#71818A] leading-relaxed">
                Dr. Stefanelli adheres to conservative recommendations. If a procedure is not clinically justified, he will advise against it.
              </p>
            </div>

          </div>

          <div className="bg-white border border-[#E7EEEE] p-6 rounded-lg max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs shadow-subtle">
            <div className="flex items-center gap-3">
              <ShieldCheck size={20} className="text-[#347F7C] shrink-0" />
              <p className="text-[#263B42]">
                <strong>Patient Consent &amp; Privacy Protocol:</strong> Full compliance with UAE Federal Decree-Law No. 45 of 2021 regarding Personal Data Protection.
              </p>
            </div>
            <Link href="/consent" className="text-[#347F7C] font-semibold hover:underline shrink-0">
              Read Consent Protocol &rarr;
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 6: FEATURED SURGICAL TREATMENTS — IMAGE-LED BENTO CARDS
          ========================================================================= */}
      <section className="py-20 md:py-24 bg-white border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="accent">Signature Innovations</Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#153C46]">
              Featured Surgical Treatments
            </h2>
            <div className="w-24 h-0.5 bg-[#347F7C] mx-auto" />
            <p className="text-xs sm:text-sm text-[#71818A] pt-1">
              Recognized worldwide for proprietary surgical protocols combining ultrasound guidance, anatomical tissue preservation, and harmonious aesthetic outcomes.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Bento Card 1: #FrenchButtReshaping (8 cols) with Local Image */}
            <div className="md:col-span-8 bg-[#F2F6F6] rounded-lg border border-[#E7EEEE] overflow-hidden flex flex-col justify-between shadow-subtle">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 p-6 sm:p-8">
                <div className="sm:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#153C46] uppercase tracking-widest px-3 py-1 rounded bg-[#DCEBE9]">
                      Proprietary Protocol
                    </span>
                    <span className="text-xs text-[#71818A] font-mono">Ultrasound Guided &bull; GRAFT Score</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#153C46]">
                    #FrenchButtReshaping
                  </h3>

                  <p className="text-xs sm:text-sm text-[#263B42] leading-relaxed">
                    An internationally registered surgical protocol engineered by Dr. Stefanelli. Combining
                    high-definition liposculpture with intraoperative ultrasound-guided subcutaneous fat grafting,
                    strictly respecting anatomical tissue planes to guarantee maximum hemodynamic safety.
                  </p>

                  <div className="grid grid-cols-3 gap-2.5 pt-2">
                    <div className="bg-white p-3 rounded border border-[#E7EEEE] text-xs">
                      <p className="font-bold text-[#153C46] font-mono">100%</p>
                      <p className="text-[10px] text-[#71818A]">Subcutaneous</p>
                    </div>
                    <div className="bg-white p-3 rounded border border-[#E7EEEE] text-xs">
                      <p className="font-bold text-[#153C46] font-mono">Ultrasound</p>
                      <p className="text-[10px] text-[#71818A]">Guided Cannula</p>
                    </div>
                    <div className="bg-white p-3 rounded border border-[#E7EEEE] text-xs">
                      <p className="font-bold text-[#153C46] font-mono">GRAFT</p>
                      <p className="text-[10px] text-[#71818A]">Safety Index</p>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto rounded overflow-hidden border border-[#E7EEEE]">
                  <Image
                    src={TREATMENT_CATEGORY_IMAGES['buttock-surgery'].src}
                    alt={TREATMENT_CATEGORY_IMAGES['buttock-surgery'].alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 300px"
                  />
                </div>
              </div>

              <div className="px-6 sm:px-8 py-3.5 bg-white border-t border-[#E7EEEE] flex items-center justify-between">
                <span className="text-xs text-[#71818A]">Buttock Reshaping &amp; Implants</span>
                <Link
                  href="/treatments/buttock-surgery/french-butt-reshaping-dubai"
                  className="text-xs font-semibold text-[#347F7C] hover:text-[#153C46] inline-flex items-center gap-1.5"
                >
                  <span>Explore Procedure Guide</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Bento Card 2: Deep Plane Facelift (4 cols) with Local Image */}
            <div className="md:col-span-4 bg-[#F2F6F6] rounded-lg border border-[#E7EEEE] overflow-hidden flex flex-col justify-between shadow-subtle">
              <div className="p-6 space-y-4">
                <div className="relative aspect-[16/10] rounded overflow-hidden border border-[#E7EEEE]">
                  <Image
                    src={TREATMENT_CATEGORY_IMAGES['face-surgery'].src}
                    alt={TREATMENT_CATEGORY_IMAGES['face-surgery'].alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono font-bold text-[#153C46] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#DCEBE9]">
                    Facial Architecture
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#153C46]">
                    Deep Plane Facelift &amp; Neck Lift
                  </h3>
                  <p className="text-xs text-[#263B42] leading-relaxed">
                    Composite sub-SMAS release of facial retaining ligaments, repositioning deeper structural
                    tissues rather than pulling skin for a refreshed, unoperated outcome.
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-white border-t border-[#E7EEEE] flex items-center justify-between">
                <span className="text-[11px] text-[#71818A]">Sub-SMAS &bull; Neck Contour</span>
                <Link
                  href="/treatments/face-surgery/facelift-dubai"
                  className="text-xs font-semibold text-[#347F7C] hover:text-[#153C46] inline-flex items-center gap-1"
                >
                  <span>Procedure Guide</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Bento Card 3: Dynamic HD Liposculpture (6 cols) with Local Image */}
            <div className="md:col-span-6 bg-[#F2F6F6] rounded-lg border border-[#E7EEEE] overflow-hidden flex flex-col justify-between shadow-subtle">
              <div className="p-6 space-y-4">
                <div className="relative aspect-[16/9] rounded overflow-hidden border border-[#E7EEEE]">
                  <Image
                    src={TREATMENT_CATEGORY_IMAGES['body-contouring'].src}
                    alt={TREATMENT_CATEGORY_IMAGES['body-contouring'].alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 450px"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono font-bold text-[#153C46] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#DCEBE9]">
                    Body Contouring
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#153C46]">
                    Dynamic HD Liposculpture
                  </h3>
                  <p className="text-xs text-[#263B42] leading-relaxed">
                    Total Definer certified technique revealing natural muscular anatomy while preserving smooth,
                    soft tissue transitions and athletic definition.
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-white border-t border-[#E7EEEE] flex items-center justify-between">
                <span className="text-[11px] text-[#71818A]">Total Definer &bull; VASER</span>
                <Link
                  href="/treatments/body-contouring/high-definition-liposculpture-dubai"
                  className="text-xs font-semibold text-[#347F7C] hover:text-[#153C46] inline-flex items-center gap-1"
                >
                  <span>Procedure Guide</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            {/* Bento Card 4: Intimate Rejuvenation (6 cols) with Local Image */}
            <div className="md:col-span-6 bg-[#F2F6F6] rounded-lg border border-[#E7EEEE] overflow-hidden flex flex-col justify-between shadow-subtle">
              <div className="p-6 space-y-4">
                <div className="relative aspect-[16/9] rounded overflow-hidden border border-[#E7EEEE]">
                  <Image
                    src={TREATMENT_CATEGORY_IMAGES['female-intimate-surgery'].src}
                    alt={TREATMENT_CATEGORY_IMAGES['female-intimate-surgery'].alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 450px"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono font-bold text-[#153C46] uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#DCEBE9]">
                    Sub-Specialty
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#153C46]">
                    Intimate Aesthetic Surgery
                  </h3>
                  <p className="text-xs text-[#263B42] leading-relaxed">
                    Active member of ISGAPS (International Society of Genital Aesthetics &amp; Plastic Surgery).
                    Discreet, compassionate surgical and non-surgical rejuvenation.
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-white border-t border-[#E7EEEE] flex items-center justify-between">
                <span className="text-[11px] text-[#71818A]">ISGAPS &bull; Absolute Discretion</span>
                <Link
                  href="/treatments/female-intimate-surgery/labiaplasty-dubai"
                  className="text-xs font-semibold text-[#347F7C] hover:text-[#153C46] inline-flex items-center gap-1"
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
          SECTION 7: SCIENTIFIC RESEARCH & 14 PUBMED PUBLICATIONS
          ========================================================================= */}
      <section className="py-20 md:py-24 bg-[#F2F6F6] border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E7EEEE] pb-6">
            <div className="space-y-2">
              <Badge variant="accent">NLM &bull; PubMed Indexed</Badge>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#153C46]">
                Scientific Research &amp; Publications
              </h2>
              <p className="text-xs sm:text-sm text-[#71818A] max-w-xl">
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
                className="bg-white p-6 rounded-lg border border-[#E7EEEE] flex flex-col justify-between space-y-4 shadow-subtle hover:border-[#347F7C]/50 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#347F7C] font-mono">
                    <span className="font-bold">PMID: {pub.pmid}</span>
                    <span className="text-[#71818A]">{pub.year}</span>
                  </div>
                  <h3 className="font-serif font-bold text-[#153C46] text-sm line-clamp-2 leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-[#71818A] font-mono italic">{pub.journal}</p>
                </div>

                <div className="pt-3 border-t border-[#E7EEEE] flex items-center justify-between text-xs">
                  <span className="text-[#71818A] text-[11px]">{pub.authors[0]} et al.</span>
                  <a
                    href={pub.pubmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#347F7C] font-semibold hover:underline inline-flex items-center gap-1 text-[11px]"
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
          SECTION 8: PATIENT STORIES / TESTIMONIALS & ETHICAL DISCRETION
          ========================================================================= */}
      <section className="py-20 md:py-24 bg-white border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="accent">Verified Patient Feedback</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#153C46]">
              Patient Experiences &amp; Surgical Discretion
            </h2>
            <div className="w-24 h-0.5 bg-[#347F7C] mx-auto" />
            <p className="text-xs sm:text-sm text-[#71818A] pt-1">
              Reviews verified independently through Clinics on Call. We maintain strict adherence to DHA medical advertising rules &mdash; patient confidentiality and dignity remain our core foundation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#F2F6F6] p-8 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex text-[#347F7C] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[11px] font-mono text-[#153C46] bg-[#DCEBE9] px-2.5 py-0.5 rounded font-bold">
                  Verified Patient &bull; Clinics on Call
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#263B42] leading-relaxed italic">
                &ldquo;Dr. Stefanelli is exceptionally precise and calm. He explained the anatomical details of the procedure
                thoroughly, and the post-operative follow-up at FMC Medical Center in Dubai was truly five-star.&rdquo;
              </p>
              <div className="pt-2 border-t border-[#E7EEEE] flex justify-between items-center text-xs">
                <span className="font-bold text-[#153C46]">Sarah M.</span>
                <span className="text-[#71818A]">Dubai, UAE</span>
              </div>
            </div>

            <div className="bg-[#F2F6F6] p-8 rounded-lg border border-[#E7EEEE] shadow-subtle space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex text-[#347F7C] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[11px] font-mono text-[#153C46] bg-[#DCEBE9] px-2.5 py-0.5 rounded font-bold">
                  Verified Patient &bull; Clinics on Call
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#263B42] leading-relaxed italic">
                &ldquo;Traveled from Europe for my consultation and treatment. The French aesthetic philosophy really shines
                through &mdash; natural harmony without any exaggerated appearance. Highest recommendation.&rdquo;
              </p>
              <div className="pt-2 border-t border-[#E7EEEE] flex justify-between items-center text-xs">
                <span className="font-bold text-[#153C46]">Fatimah A.</span>
                <span className="text-[#71818A]">International Patient</span>
              </div>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/patient-stories"
              className="text-xs text-[#347F7C] font-semibold hover:underline inline-flex items-center gap-1"
            >
              <span>View All Verified Patient Stories &amp; Testimonials</span>
              <ArrowRight size={13} />
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 9: CONSULTATION CALL TO ACTION SUITE
          Featuring local consultation suite photography
          ========================================================================= */}
      <section className="py-20 md:py-24 bg-[#F2F6F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E7EEEE] rounded-lg p-8 sm:p-12 shadow-corporate space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-4">
                <Badge variant="primary">Private Appointments</Badge>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#153C46]">
                  Schedule a Consultation with Dr. Matt Stefanelli
                </h2>
                <div className="w-20 h-0.5 bg-[#347F7C]" />
                <p className="text-xs sm:text-sm text-[#263B42] leading-relaxed max-w-xl font-normal">
                  In-person clinical evaluations are held at FMC Medical Center in Umm Suqeim 3, Al Wasl Road, Dubai.
                  Each appointment includes comprehensive anatomical examination, ultrasound tissue mapping, and personalized surgical design.
                </p>

                <div className="space-y-2 pt-2 text-xs text-[#263B42]">
                  <p className="flex items-center gap-2">
                    <MapPin size={15} className="text-[#347F7C] shrink-0" />
                    <span>FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock size={15} className="text-[#347F7C] shrink-0" />
                    <span>Saturday &ndash; Thursday: 10:00 &ndash; 20:00 (Friday Closed)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={15} className="text-[#347F7C] shrink-0" />
                    <span className="font-mono text-[#153C46] font-semibold">+971 52 210 0080</span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                {/* Local Consultation Suite Photography Frame */}
                <div className="relative aspect-[16/9] rounded overflow-hidden border border-[#E7EEEE] mb-2 shadow-subtle">
                  <Image
                    src={SITE_IMAGES.consultationSuite.src}
                    alt={SITE_IMAGES.consultationSuite.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-white uppercase tracking-wider px-2 py-0.5 rounded bg-[#153C46]/80">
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
                  className="w-full justify-center text-[#347F7C]"
                  external
                >
                  <WhatsAppIcon size={16} color="#25D366" />
                  <span>WhatsApp Concierge Triage (+971 52 210 0080)</span>
                </Button>

                <a
                  href="https://www.google.com/maps?q=25.1379751,55.203172"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-[#E7EEEE] bg-[#F2F6F6] text-xs font-semibold text-[#153C46] hover:text-[#347F7C] hover:border-[#347F7C] transition-colors shadow-subtle text-center max-w-full"
                >
                  <MapPin size={14} className="text-[#347F7C] shrink-0" />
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
