import React from 'react'
import Link from 'next/link'
import { Metadata } from 'next'
import { Shield, ChevronRight, Mail } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Privacy Policy | Dr. Matt Stefanelli Dubai',
  description:
    'Draft privacy notice outlining personal and medical enquiry data practices for Dr. Matt Stefanelli under UAE Federal Decree-Law No. 45 of 2021 (PDPL).',
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
    languages: {
      'en-AE': `${SITE_URL}/privacy-policy`,
      'fr-FR': `${SITE_URL}/privacy-policy?lang=fr`,
    },
  },
}

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} className="text-[#A58C6A]" />
            <span className="text-[#222522] font-semibold">Privacy Policy</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="accent">UAE Federal Decree-Law No. 45 of 2021</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
              Privacy &amp; Data Protection Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed pt-1 font-light">
              Notice outlining how consultation enquiry details are collected, protected, and handled for visitors of
              Dr. Matt Stefanelli&apos;s practice in Dubai, UAE.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D9D0C3] p-8 sm:p-12 rounded-sm shadow-subtle space-y-8 text-[#222522] text-xs sm:text-sm leading-relaxed font-light">
            <div className="bg-[#FAF8F5] border-l-2 border-[#A58C6A] p-6 rounded-sm space-y-2 border border-[#D9D0C3]">
              <p className="font-serif font-normal text-[#222522] text-lg flex items-center gap-2">
                <Shield size={16} className="text-[#A58C6A]" />
                <span>Clinical Confidentiality &amp; Legal Review Notice</span>
              </p>
              <p className="text-xs text-[#77766F] leading-relaxed">
                This notice aligns with UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) principles
                governing patient enquiries. Formal DPO designation and final legal sign-off remain subject to review by
                clinic regulatory counsel.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">01.</span>
                <span>Practice Contact Details</span>
              </h2>
              <p>
                This website handles consultation enquiries for{' '}
                <strong className="font-semibold text-[#222522]">Dr. Matt Stefanelli, MD, MBA, FEBOPRAS</strong> at:
              </p>
              <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-1 font-mono text-xs">
                <p className="font-bold text-[#222522] font-sans text-sm">FMC Medical Center</p>
                <p className="text-[#77766F]">Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai, UAE</p>
                <p className="text-[#77766F]">Email: drmattstefanelli@gmail.com | Tel: +971 52 210 0080</p>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">02.</span>
                <span>Information You Provide</span>
              </h2>
              <p>We process only information voluntarily entered through our consultation and contact forms:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#77766F]">
                <li><strong className="font-semibold text-[#222522]">Identity Details:</strong> Full name, country of residence, and preferred consultation language.</li>
                <li><strong className="font-semibold text-[#222522]">Contact Details:</strong> Email address, telephone number, and WhatsApp contact details.</li>
                <li><strong className="font-semibold text-[#222522]">Enquiry Context:</strong> Selected procedure interest, in-person or video format preference, date window, and optional notes.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">03.</span>
                <span>Purpose &amp; Legal Basis</span>
              </h2>
              <p>
                Enquiry information is processed solely with your explicit checkbox consent for preliminary coordinator triage,
                appointment scheduling, and applicable Dubai Health Authority (DHA) clinical recordkeeping duties.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">04.</span>
                <span>Your Statutory Data Rights</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-semibold text-[#222522] font-mono">Access &amp; Copy</p>
                  <p className="text-xs text-[#77766F]">Request confirmation and a copy of submitted enquiry details.</p>
                </div>
                <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-semibold text-[#222522] font-mono">Correction</p>
                  <p className="text-xs text-[#77766F]">Ask the clinic team to amend inaccurate contact information.</p>
                </div>
                <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-semibold text-[#222522] font-mono">Deletion</p>
                  <p className="text-xs text-[#77766F]">Request erasure where retention is not legally mandated under DHA law.</p>
                </div>
                <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-semibold text-[#222522] font-mono">Consent Withdrawal</p>
                  <p className="text-xs text-[#77766F]">Withdraw communication consent at any time via email.</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">05.</span>
                <span>Data Sharing &amp; Safeguards</span>
              </h2>
              <p>
                Website communications are transmitted over encrypted HTTPS connections. Enquiry records are never sold or
                disclosed to commercial advertising brokers or unrelated third parties.
              </p>
            </div>

            <div className="pt-6 border-t border-[#D9D0C3]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#222522]">Privacy &amp; Data Access Requests</p>
                <p className="text-xs text-[#77766F]">Designated Privacy Officer contact subject to clinic legal confirmation.</p>
              </div>
              <a
                href="mailto:drmattstefanelli@gmail.com?subject=Privacy%20Enquiry"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#222522] hover:text-[#A58C6A] border border-[#D9D0C3] hover:border-[#A58C6A] px-4 py-2.5 rounded-sm transition-colors bg-[#FAF8F5]"
              >
                <Mail size={14} className="text-[#A58C6A]" />
                <span>Email Practice Privacy Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
