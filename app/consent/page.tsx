import React from 'react'
import Link from 'next/link'
import { Metadata } from 'next'
import { Lock, CheckCircle2, ShieldCheck, ChevronRight, FileCheck, EyeOff } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Patient Consent & Photography Protocol | Dr. Matt Stefanelli',
  description:
    'Standards for clinical photography consent, anonymized case privacy, and separation of physician education feedback from patient reviews in Dubai.',
  alternates: {
    canonical: `${SITE_URL}/consent`,
    languages: {
      'en-AE': `${SITE_URL}/consent`,
      'fr-FR': `${SITE_URL}/consent?lang=fr`,
    },
  },
}

export default function ConsentPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} className="text-[#A58C6A]" />
            <span className="text-[#222522] font-semibold">Consent Protocol</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="accent">Clinical Ethics &amp; Image Governance</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
              Patient Photography &amp; Consent Protocol
            </h1>
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed pt-1 font-light">
              Ethical standards governing written consent, illustrative imagery boundaries, and confidentiality under UAE data protection law.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D9D0C3] p-8 sm:p-12 rounded-sm shadow-subtle space-y-8 text-[#222522] text-xs sm:text-sm leading-relaxed font-light">
            <div className="bg-[#FAF8F5] border-l-2 border-[#A58C6A] p-6 rounded-sm space-y-2 border border-[#D9D0C3]">
              <p className="font-serif font-normal text-[#222522] text-lg flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#A58C6A]" />
                <span>DHA Ethics &amp; Stock Image Transparency</span>
              </p>
              <p className="text-xs text-[#77766F] leading-relaxed">
                Stock or editorial photographs appearing on informational pages represent clinical ambiance and artistic
                form only—they are never presented as real surgical patients, clinical outcomes, or personal portraits of
                Dr. Matt Stefanelli. Real clinical photography requires separate written consent.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">01.</span>
                <span>Written Consent Required Prior to Publication</span>
              </h2>
              <p>
                No identifiable patient photograph, outcome record, or testimonial is published on this website without a
                signed, voluntary consent authorization distinct from consent for medical treatment itself.
              </p>
              <p className="text-[#77766F]">
                Patients retain the right to decline or withdraw public image consent at any stage without affecting their clinical care.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">02.</span>
                <span>Confidential Handling of Triage Materials</span>
              </h2>
              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-3 bg-[#FAF8F5] p-4 rounded-sm border border-[#D9D0C3]">
                  <Lock size={16} className="text-[#A58C6A] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#222522]">
                    <strong className="font-semibold">Restricted Access:</strong> Clinical records are accessible solely to the surgeon and authorized clinic coordinators.
                  </p>
                </div>
                <div className="flex items-start gap-3 bg-[#FAF8F5] p-4 rounded-sm border border-[#D9D0C3]">
                  <EyeOff size={16} className="text-[#A58C6A] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#222522]">
                    <strong className="font-semibold">In-Clinic Review Only:</strong> Archived before-and-after cases are reviewed privately during medical consultations.
                  </p>
                </div>
                <div className="flex items-start gap-3 bg-[#FAF8F5] p-4 rounded-sm border border-[#D9D0C3]">
                  <FileCheck size={16} className="text-[#A58C6A] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#222522]">
                    <strong className="font-semibold">No Unauthorized Reuse:</strong> Pre-consultation materials are never repurposed for marketing or social media.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">03.</span>
                <span>Separation of Academic Feedback &amp; Patient Reviews</span>
              </h2>
              <p>
                Feedback from fellow surgeons attending iClass Anatomy or IDISSECT cadaver workshops is strictly
                distinguished from clinical patient reviews listed on verified healthcare directories.
              </p>
            </div>

            <div className="pt-6 border-t border-[#D9D0C3]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#77766F]">
                Questions regarding consent or record removal may be directed to our coordinator.
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs text-[#A58C6A] hover:text-[#222522] font-mono font-semibold transition-colors"
              >
                <span>Contact Coordinator</span>
                <ChevronRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
