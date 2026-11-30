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
    <div className="w-full flex flex-col bg-white">
      {/* Editorial Page Hero — Mist Grey Background with Local Patient Care Photo */}
      <section className="bg-[#F2F6F6] text-[#263B42] py-16 md:py-20 border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#71818A] font-medium">
                <Link href="/" className="hover:text-[#347F7C] transition-colors">Home</Link>
                <ChevronRight size={12} />
                <span className="text-[#153C46] font-semibold">Patient Stories</span>
              </div>

              <div className="space-y-3">
                <Badge variant="primary">Patient Care &amp; Clinical Outcomes</Badge>
                <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#153C46] tracking-tight">
                  Patient Stories &amp; Verified Reviews
                </h1>
                <p className="text-sm sm:text-base text-[#263B42] max-w-2xl leading-relaxed">
                  Every patient journey is unique. In strict accordance with Dubai Health Authority (DHA)
                  regulations and UAE Federal Decree-Law No. 45 of 2021 (PDPL), all testimonials and
                  clinical cases presented below are independently verified or documented with written
                  consent.
                </p>
              </div>
            </div>

            {/* Patient Care Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#E7EEEE] shadow-corporate group">
                <Image
                  src={SITE_IMAGES.patientCare.src}
                  alt={SITE_IMAGES.patientCare.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#DCEBE9] bg-[#153C46]/80 px-2 py-0.5 rounded">
                    Clinical Care &bull; FMC Dubai
                  </span>
                  <p className="text-sm font-serif font-bold mt-1 text-white">
                    Attentive Recovery &amp; Personalized Follow-Up
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Verified Reviews Section (Clinics on Call) — Pure White Background */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="accent">Third-Party Verified Ratings</Badge>
            <h2 className="text-3xl font-serif font-bold text-[#153C46]">
              Published International Patient Reviews
            </h2>
            <div className="w-16 h-0.5 bg-[#347F7C] mx-auto" />
            <p className="text-xs sm:text-sm text-[#71818A]">
              Documented on Clinics on Call (4.5 / 5 aggregate verified rating).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Sarah M. */}
            <div className="bg-[#F2F6F6] border border-[#E7EEEE] p-8 rounded-lg space-y-4 shadow-subtle hover:border-[#347F7C]/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex text-[#347F7C] gap-1">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                  <Star size={16} fill="none" stroke="currentColor" />
                </div>
                <span className="text-[11px] font-semibold text-[#153C46] bg-[#DCEBE9] px-2.5 py-0.5 rounded border border-[#347F7C]/20">
                  Verified Patient
                </span>
              </div>

              <p className="text-sm text-[#263B42] leading-relaxed italic">
                &ldquo;Traveled from Canada specifically to see Dr. Matt Stefanelli in Dubai. His
                anatomical explanation before surgery put all my anxieties at ease. The waist-to-hip
                contouring looks so natural and European.&rdquo;
              </p>

              <div className="pt-4 border-t border-[#E7EEEE] flex justify-between items-center text-xs text-[#71818A]">
                <div>
                  <p className="font-bold text-[#153C46]">Sarah M.</p>
                  <p>Canada &bull; Buttock Reshaping</p>
                </div>
                <p className="font-mono text-[11px]">February 2024</p>
              </div>
            </div>

            {/* Fatimah A. */}
            <div className="bg-[#F2F6F6] border border-[#E7EEEE] p-8 rounded-lg space-y-4 shadow-subtle hover:border-[#347F7C]/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex text-[#347F7C] gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#153C46] bg-[#DCEBE9] px-2.5 py-0.5 rounded border border-[#347F7C]/20">
                  Verified Patient
                </span>
              </div>

              <p className="text-sm text-[#263B42] leading-relaxed italic">
                &ldquo;Dr. Matt has an incredible aesthetic eye. He explained where my facial fat had
                shifted and restored my cheeks and jawline without me looking overdone. True French
                Touch in Dubai.&rdquo;
              </p>

              <div className="pt-4 border-t border-[#E7EEEE] flex justify-between items-center text-xs text-[#71818A]">
                <div>
                  <p className="font-bold text-[#153C46]">Fatimah A.</p>
                  <p>United Arab Emirates &bull; Facial Harmonization</p>
                </div>
                <p className="font-mono text-[11px]">January 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strict Consent & Before/After Compliance Section — Mist Grey Background */}
      <section className="py-20 lg:py-24 bg-[#F2F6F6] border-b border-[#E7EEEE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <Badge variant="accent">Ethical Medical Standards</Badge>
            <h2 className="text-3xl font-serif font-bold text-[#153C46]">
              Patient Photography &amp; Before/After Privacy Protocol
            </h2>
            <div className="w-16 h-0.5 bg-[#347F7C] mx-auto" />
          </div>

          <div className="bg-white border border-[#E7EEEE] p-8 rounded-lg space-y-6 shadow-subtle">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded bg-[#DCEBE9] flex items-center justify-center text-[#153C46] shrink-0 mt-1">
                <Lock size={20} />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-bold text-[#153C46] text-lg">
                  Why We Do Not Display Public Before/After Galleries
                </h3>
                <p className="text-xs sm:text-sm text-[#263B42] leading-relaxed">
                  Under <strong>Dubai Health Authority (DHA)</strong> medical advertising
                  guidelines and the <strong>UAE Personal Data Protection Law (PDPL)</strong>,
                  publishing identifiable clinical images online for commercial attraction is
                  strictly regulated.
                </p>
                <p className="text-xs sm:text-sm text-[#71818A] leading-relaxed">
                  Clinical case results, patient progression records, and anatomical before-and-after
                  photographs are maintained in private, encrypted clinical archives and are reviewed
                  exclusively during confidential, one-on-one consultations.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E7EEEE] text-xs">
              <div className="space-y-1">
                <p className="font-bold text-[#153C46] flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#347F7C]" />
                  Written Consent
                </p>
                <p className="text-[#71818A]">Every case documentation requires formal written agreement.</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-[#153C46] flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#347F7C]" />
                  Strict Anonymity
                </p>
                <p className="text-[#71818A]">Identifying facial traits and personal markers are masked.</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-[#153C46] flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#347F7C]" />
                  Revocable Consent
                </p>
                <p className="text-[#71818A]">Patients may withdraw consent at any time without restriction.</p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Button href="/book-consultation" variant="primary" size="sm">
                Request Private Consultation
              </Button>
              <Link href="/consent" className="text-xs font-semibold text-[#347F7C] hover:underline">
                Read Complete Consent Protocol &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
