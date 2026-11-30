import React from 'react'
import Link from 'next/link'
import { ShieldAlert, FileText, CheckCircle2, ChevronRight, AlertTriangle } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

export const metadata = {
  title: 'Terms of Use & Medical Disclaimer | Dr. Matt Stefanelli',
  description:
    'Terms of use, clinical disclaimers, and consultation conditions for Dr. Matt Stefanelli website in Dubai.',
}

export default function TermsPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* Editorial Page Hero — Warm Ivory Canvas */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
            <ChevronRight size={12} className="text-[#A58C6A]" />
            <span className="text-[#222522] font-semibold">Terms of Use</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="accent">Legal Conditions &amp; Clinical Disclaimers</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
              Terms of Use &amp; Medical Disclaimer
            </h1>
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed pt-1 font-light">
              Important legal conditions, professional boundaries, and clinical disclaimers governing the use
              of this medical information and appointment coordination platform.
            </p>
          </div>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D9D0C3] p-8 sm:p-12 rounded-sm shadow-subtle space-y-8 text-[#222522] text-xs sm:text-sm leading-relaxed font-light">
            
            {/* Prominent Medical Disclaimer */}
            <div className="bg-[#FAF8F5] border-l-2 border-[#A58C6A] p-6 rounded-sm space-y-2 border border-[#D9D0C3]">
              <div className="flex items-center gap-2 text-[#222522] font-serif font-normal text-lg">
                <AlertTriangle size={18} className="text-[#A58C6A] shrink-0" />
                <span>Primary Medical Disclaimer</span>
              </div>
              <p className="text-xs text-[#77766F] leading-relaxed">
                The surgical descriptions, scientific abstracts, anatomical illustrations, and clinical overviews
                on this website are published solely for informational and educational orientation. <strong className="text-[#222522] font-semibold">They do
                not constitute individual medical advice, formal diagnosis, or an operative recommendation, and they
                do not establish a doctor-patient relationship.</strong> A comprehensive in-person or video consultation
                with Dr. Matt Stefanelli is strictly mandatory before any treatment or surgical procedure is planned.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">01.</span>
                <span>Consultation Request Terms</span>
              </h2>
              <p>
                Submitting an inquiry through <code className="bg-[#FAF8F5] border border-[#D9D0C3] px-1.5 py-0.5 rounded text-[11px] font-mono text-[#222522]">/book-consultation</code> or <code className="bg-[#FAF8F5] border border-[#D9D0C3] px-1.5 py-0.5 rounded text-[11px] font-mono text-[#222522]">/contact</code> initiates clinical
                coordinator triage. It does <strong className="text-[#222522] font-semibold">not</strong> constitute an automatic or legally binding appointment
                confirmation. All consultations are subject to scheduling availability at FMC Medical Center in Dubai,
                pre-consultation suitability review, and formal confirmation by our administrative team.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">02.</span>
                <span>Individual Anatomical Variations &amp; Outcomes</span>
              </h2>
              <p>
                Surgical and aesthetic outcomes vary considerably from patient to patient based upon unique anatomical
                structures, biological healing response, tissue quality, adherence to pre- and post-operative regimens,
                and lifestyle factors. Dr. Stefanelli does not offer or imply guarantees regarding aesthetic perfection
                or identical replication of reference outcomes.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">03.</span>
                <span>Intellectual Property &amp; Signature Techniques</span>
              </h2>
              <p>
                All editorial texts, scientific publication summaries, procedural classifications, anatomical diagrams,
                and trademarked identifiers &mdash; including <em className="text-[#222522] font-serif">#FrenchButtReshaping</em> &mdash; are the proprietary
                intellectual property of Dr. Matt Stefanelli and respective scientific publishers. Unauthorized automated
                scraping, replication, or commercial redistribution without written permission is strictly prohibited.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">04.</span>
                <span>Jurisdiction &amp; Governing Law</span>
              </h2>
              <p>
                These terms are governed by the laws and medical regulations of the Emirate of Dubai and the Federal
                Laws of the United Arab Emirates. Any dispute arising from the use of this website shall be subject
                to the exclusive jurisdiction of the competent courts of Dubai.
              </p>
            </div>

            <div className="pt-6 border-t border-[#D9D0C3]/60 text-xs text-[#77766F] flex justify-between items-center font-mono">
              <span>Last Revised: November 2026</span>
              <Link href="/privacy-policy" className="text-[#A58C6A] hover:text-[#222522] font-semibold transition-colors">
                Review Privacy Policy &rarr;
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
