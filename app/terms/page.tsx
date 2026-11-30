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
    <div className="w-full flex flex-col bg-white">
      {/* Editorial Page Hero — Mist Grey Background */}
      <section className="bg-mist text-charcoal py-16 md:py-20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center space-x-2 text-xs text-slate">
            <Link href="/" className="hover:text-teal transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-petrol font-semibold">Terms of Use</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="petrol">Legal Conditions &amp; Clinical Disclaimers</Badge>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-petrol tracking-tight">
              Terms of Use &amp; Medical Disclaimer
            </h1>
            <p className="text-xs sm:text-sm text-slate leading-relaxed pt-1">
              Important legal conditions, professional boundaries, and clinical disclaimers governing the use
              of this medical information and appointment coordination platform.
            </p>
          </div>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-border p-8 sm:p-12 rounded shadow-subtle space-y-8 text-charcoal text-xs sm:text-sm leading-relaxed">
            
            {/* Prominent Medical Disclaimer */}
            <div className="bg-amber-50/80 border-l-4 border-amber-600 p-6 rounded-r space-y-2">
              <div className="flex items-center gap-2 text-amber-950 font-serif font-bold text-sm">
                <AlertTriangle size={18} className="text-amber-700 shrink-0" />
                <span>Primary Medical Disclaimer</span>
              </div>
              <p className="text-xs text-amber-900 leading-relaxed">
                The surgical descriptions, scientific abstracts, anatomical illustrations, and clinical overviews
                on this website are published solely for informational and educational orientation. <strong>They do
                not constitute individual medical advice, formal diagnosis, or an operative recommendation, and they
                do not establish a doctor-patient relationship.</strong> A comprehensive in-person or video consultation
                with Dr. Matt Stefanelli is strictly mandatory before any treatment or surgical procedure is planned.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">01.</span>
                Consultation Request Terms
              </h2>
              <p>
                Submitting an inquiry through <code>/book-consultation</code> or <code>/contact</code> initiates clinical
                coordinator triage. It does <strong>not</strong> constitute an automatic or legally binding appointment
                confirmation. All consultations are subject to scheduling availability at FMC Medical Center in Dubai,
                pre-consultation suitability review, and formal confirmation by our administrative team.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">02.</span>
                Individual Anatomical Variations &amp; Outcomes
              </h2>
              <p>
                Surgical and aesthetic outcomes vary considerably from patient to patient based upon unique anatomical
                structures, biological healing response, tissue quality, adherence to pre- and post-operative regimens,
                and lifestyle factors. Dr. Stefanelli does not offer or imply guarantees regarding aesthetic perfection
                or identical replication of reference outcomes.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">03.</span>
                Intellectual Property &amp; Signature Techniques
              </h2>
              <p>
                All editorial texts, scientific publication summaries, procedural classifications, anatomical diagrams,
                and trademarked identifiers &mdash; including <em>#FrenchButtReshaping</em> &mdash; are the proprietary
                intellectual property of Dr. Matt Stefanelli and respective scientific publishers. Unauthorized automated
                scraping, replication, or commercial redistribution without written permission is strictly prohibited.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">04.</span>
                Jurisdiction &amp; Governing Law
              </h2>
              <p>
                These terms are governed by the laws and medical regulations of the Emirate of Dubai and the Federal
                Laws of the United Arab Emirates. Any dispute arising from the use of this website shall be subject
                to the exclusive jurisdiction of the competent courts of Dubai.
              </p>
            </div>

            <div className="pt-6 border-t border-border text-xs text-slate flex justify-between items-center">
              <span>Last Revised: November 2026</span>
              <Link href="/privacy-policy" className="text-teal font-semibold hover:underline">
                Review Privacy Policy &rarr;
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
