import React from 'react'
import Link from 'next/link'
import { Metadata } from 'next'
import { ChevronRight, AlertTriangle } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Terms of Use & Medical Disclaimer | Dr. Matt Stefanelli',
  description:
    'Terms of use, educational medical disclaimer, and appointment request conditions for Dr. Matt Stefanelli in Dubai, UAE.',
  alternates: {
    canonical: `${SITE_URL}/terms`,
    languages: {
      'en-AE': `${SITE_URL}/terms`,
      'fr-FR': `${SITE_URL}/terms?lang=fr`,
    },
  },
}

export default function TermsPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} className="text-[#A58C6A]" />
            <span className="text-[#222522] font-semibold">Terms of Use</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="accent">Legal Terms &amp; Clinical Boundaries</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
              Terms of Use &amp; Medical Disclaimer
            </h1>
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed pt-1 font-light">
              Conditions governing educational clinical content and consultation enquiry submissions on this platform.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D9D0C3] p-8 sm:p-12 rounded-sm shadow-subtle space-y-8 text-[#222522] text-xs sm:text-sm leading-relaxed font-light">
            <div className="bg-[#FAF8F5] border-l-2 border-[#A58C6A] p-6 rounded-sm space-y-2 border border-[#D9D0C3]">
              <div className="flex items-center gap-2 text-[#222522] font-serif font-normal text-lg">
                <AlertTriangle size={18} className="text-[#A58C6A] shrink-0" />
                <span>Medical Information Disclaimer</span>
              </div>
              <p className="text-xs text-[#77766F] leading-relaxed">
                All treatment descriptions and scientific summaries on this website serve general educational purposes
                only.{' '}
                <strong className="text-[#222522] font-semibold">
                  They do not constitute medical advice, clinical diagnosis, or an individualized surgical recommendation,
                  and browsing this site does not establish a doctor-patient relationship.
                </strong>{' '}
                A direct consultation and clinical examination with a licensed surgeon are required before any procedure is planned.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">01.</span>
                <span>Consultation Request Conditions</span>
              </h2>
              <p>
                Submitting a request via <code className="bg-[#FAF8F5] border border-[#D9D0C3] px-1.5 py-0.5 rounded text-[11px] font-mono text-[#222522]">/book-consultation</code> or{' '}
                <code className="bg-[#FAF8F5] border border-[#D9D0C3] px-1.5 py-0.5 rounded text-[11px] font-mono text-[#222522]">/contact</code> initiates clinical
                coordinator review. It does{' '}
                <strong className="text-[#222522] font-semibold">not</strong> create an immediate or guaranteed appointment.
                Dates remain subject to physician schedule availability and formal confirmation from clinic staff.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">02.</span>
                <span>Individual Clinical Variability</span>
              </h2>
              <p>
                Surgical and aesthetic outcomes vary across individuals according to bone framework, tissue elasticity,
                healing response, general health, and adherence to post-operative care. No guarantee of specific outcomes
                is stated or implied.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">03.</span>
                <span>Editorial Content &amp; Attribution</span>
              </h2>
              <p>
                Original written copy on this website is prepared for Dr. Matt Stefanelli&apos;s practice, while scientific
                citation abstracts remain subject to their respective medical journal publishers. Unauthorized commercial
                reproduction of website content is prohibited.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">04.</span>
                <span>Governing Framework &amp; Regulatory Review</span>
              </h2>
              <p>
                Terms are framed around practice operations in the Emirate of Dubai, United Arab Emirates. Final regulatory
                wording and DHA advertising approvals remain subject to confirmation by the clinic&apos;s legal advisor.
              </p>
            </div>

            <div className="pt-6 border-t border-[#D9D0C3]/60 text-xs text-[#77766F] flex justify-between items-center font-mono">
              <span>Draft Updated: December 2026</span>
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
