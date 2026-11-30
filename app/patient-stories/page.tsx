import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  FileCheck,
  Heart,
  Lock,
  ShieldCheck,
  Star,
  UserCheck,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { SITE_IMAGES } from '@/lib/images'

export const metadata = {
  title: 'Patient Stories & Verified Testimonials | Dr. Matt Stefanelli',
  description:
    'Read verified patient testimonials and understand the strict UAE PDPL photo consent standards upheld by Dr. Matt Stefanelli in Dubai.',
}

export default function PatientStoriesPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* Editorial Page Hero — Warm Ivory Canvas with Patient Care Photo */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#77766F] font-medium font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">Patient Stories</span>
              </div>

              <div className="space-y-3">
                <Badge variant="accent">Patient Care &amp; Clinical Outcomes</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Patient Stories &amp; Verified Reviews
                </h1>
                <p className="text-sm sm:text-base text-[#222522] max-w-2xl leading-relaxed font-light">
                  Every patient journey is unique. In strict accordance with Dubai Health Authority (DHA)
                  regulations and UAE Federal Decree-Law No. 45 of 2021 (PDPL), all testimonials and
                  clinical cases presented below are independently verified or documented with written
                  consent.
                </p>
              </div>
            </div>

            {/* Patient Care Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.patientCare.src}
                  alt={SITE_IMAGES.patientCare.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/90 px-2.5 py-1 rounded-sm border border-[#D9D0C3]/30">
                    Clinical Care &bull; FMC Dubai
                  </span>
                  <p className="text-base font-serif font-normal mt-1.5 text-white">
                    Attentive Recovery &amp; Personalized Follow-Up
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Verified Reviews Section (Clinics on Call) — Pure White Background */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="accent">Third-Party Verified Ratings</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              Published International Patient Reviews
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
            <p className="text-xs sm:text-sm text-[#77766F]">
              Documented on Clinics on Call (4.5 / 5 aggregate verified rating).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Sarah M. */}
            <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-8 sm:p-9 rounded-sm space-y-4 shadow-subtle hover:border-[#A58C6A] transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex text-[#A58C6A] gap-1">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                  <Star size={15} fill="none" stroke="currentColor" />
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#222522] bg-white px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                  Verified Patient
                </span>
              </div>

              <p className="text-sm text-[#222522] leading-relaxed italic font-serif">
                &ldquo;Traveled from Canada specifically to see Dr. Matt Stefanelli in Dubai. His
                anatomical explanation before surgery put all my anxieties at ease. The waist-to-hip
                contouring looks so natural and European.&rdquo;
              </p>

              <div className="pt-4 border-t border-[#D9D0C3]/60 flex justify-between items-center text-xs text-[#77766F]">
                <div>
                  <p className="font-semibold text-[#222522]">Sarah M.</p>
                  <p className="text-xs">Canada &bull; Buttock Reshaping</p>
                </div>
                <p className="font-mono text-[11px]">February 2024</p>
              </div>
            </div>

            {/* Fatimah A. */}
            <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-8 sm:p-9 rounded-sm space-y-4 shadow-subtle hover:border-[#A58C6A] transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex text-[#A58C6A] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#222522] bg-white px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                  Verified Patient
                </span>
              </div>

              <p className="text-sm text-[#222522] leading-relaxed italic font-serif">
                &ldquo;Dr. Matt has an incredible aesthetic eye. He explained where my facial fat had
                shifted and restored my cheeks and jawline without me looking overdone. True French
                Touch in Dubai.&rdquo;
              </p>

              <div className="pt-4 border-t border-[#D9D0C3]/60 flex justify-between items-center text-xs text-[#77766F]">
                <div>
                  <p className="font-semibold text-[#222522]">Fatimah A.</p>
                  <p className="text-xs">United Arab Emirates &bull; Facial Harmonization</p>
                </div>
                <p className="font-mono text-[11px]">January 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strict Consent & Before/After Compliance Section — Warm Ivory Background */}
      <section className="py-20 lg:py-24 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <Badge variant="accent">Ethical Medical Standards</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              Patient Photography &amp; Before/After Privacy Protocol
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
          </div>

          <div className="bg-white border border-[#D9D0C3] p-8 sm:p-10 rounded-sm space-y-6 shadow-subtle">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-1">
                <Lock size={18} />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-normal text-[#222522] text-xl">
                  Why We Do Not Display Public Before/After Galleries
                </h3>
                <p className="text-xs sm:text-sm text-[#222522] leading-relaxed font-light">
                  Under <strong className="font-semibold text-[#222522]">Dubai Health Authority (DHA)</strong> medical advertising
                  guidelines and the <strong className="font-semibold text-[#222522]">UAE Personal Data Protection Law (PDPL)</strong>,
                  publishing identifiable clinical images online for commercial attraction is
                  strictly regulated.
                </p>
                <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                  Clinical case results, patient progression records, and anatomical before-and-after
                  photographs are maintained in private, encrypted clinical archives and are reviewed
                  exclusively during confidential, one-on-one consultations.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#D9D0C3]/60 text-xs">
              <div className="space-y-1">
                <p className="font-semibold text-[#222522] flex items-center gap-1.5 font-mono">
                  <CheckCircle2 size={13} className="text-[#A58C6A]" />
                  Written Consent
                </p>
                <p className="text-[#77766F] font-light">Every case documentation requires formal written agreement.</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-[#222522] flex items-center gap-1.5 font-mono">
                  <CheckCircle2 size={13} className="text-[#A58C6A]" />
                  Strict Anonymity
                </p>
                <p className="text-[#77766F] font-light">Identifying facial traits and personal markers are masked.</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-[#222522] flex items-center gap-1.5 font-mono">
                  <CheckCircle2 size={13} className="text-[#A58C6A]" />
                  Revocable Consent
                </p>
                <p className="text-[#77766F] font-light">Patients may withdraw consent at any time without restriction.</p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Button href="/book-consultation" variant="primary" size="md">
                <span>Request Private Consultation</span>
                <ArrowRight size={14} />
              </Button>
              <Link href="/consent" className="text-xs font-mono font-medium text-[#A58C6A] hover:text-[#222522] transition-colors">
                Read Complete Consent Protocol &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
