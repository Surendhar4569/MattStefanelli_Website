import React from 'react'
import Link from 'next/link'
import { Shield, Lock, FileText, CheckCircle2, ChevronRight, Mail, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

export const metadata = {
  title: 'Privacy Policy | Dr. Matt Stefanelli (UAE PDPL Compliance)',
  description:
    'Privacy Policy and personal data protection protocol for Dr. Matt Stefanelli website in accordance with UAE Federal Decree-Law No. 45 of 2021.',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* Editorial Page Hero — Warm Ivory Canvas */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
            <ChevronRight size={12} className="text-[#A58C6A]" />
            <span className="text-[#222522] font-semibold">Privacy Policy</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="accent">UAE Federal Decree-Law No. 45 of 2021</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
              Privacy &amp; Data Protection Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed pt-1 font-light">
              Formal privacy notice governing personal, medical, and photographic data handling for patients
              and visitors of Dr. Matt Stefanelli in Dubai, UAE.
            </p>
          </div>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D9D0C3] p-8 sm:p-12 rounded-sm shadow-subtle space-y-8 text-[#222522] text-xs sm:text-sm leading-relaxed font-light">
            
            {/* Quick Summary Callout */}
            <div className="bg-[#FAF8F5] border-l-2 border-[#A58C6A] p-6 rounded-sm space-y-2 border border-[#D9D0C3]">
              <p className="font-serif font-normal text-[#222522] text-lg flex items-center gap-2">
                <Shield size={16} className="text-[#A58C6A]" />
                <span>Commitment to Clinical Confidentiality</span>
              </p>
              <p className="text-xs text-[#77766F] leading-relaxed">
                As a French and European Board-Certified Plastic Surgeon practicing in Dubai, Dr. Matt Stefanelli
                strictly adheres to international medical secrecy standards and the UAE Personal Data Protection Law (PDPL).
                Your clinical enquiries are treated with the utmost professional discretion.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">01.</span>
                <span>Data Controller Information</span>
              </h2>
              <p>
                This website is operated on behalf of <strong className="font-semibold text-[#222522]">Dr. Matt Stefanelli, MD, MBA, FEBOPRAS</strong>,
                practicing at:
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
                <span>Categories of Data Collected</span>
              </h2>
              <p>We collect and process only the minimal data required for clinical consultation triage and scheduling:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#77766F]">
                <li><strong className="font-semibold text-[#222522]">Identity Data:</strong> Full legal name, country of residence, and preferred language.</li>
                <li><strong className="font-semibold text-[#222522]">Contact Data:</strong> Email address, mobile telephone number, and WhatsApp identifier.</li>
                <li><strong className="font-semibold text-[#222522]">Clinical Triage Data:</strong> Treatment(s) of interest, preferred consultation format (in-person in Dubai vs. international video consultation), target dates, and patient-provided medical notes.</li>
                <li><strong className="font-semibold text-[#222522]">Pre-Consultation Media (Optional):</strong> Patient-submitted photographs for surgical feasibility assessment, encrypted and stored in private clinical storage.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">03.</span>
                <span>Legal Basis &amp; Purpose of Processing</span>
              </h2>
              <p>
                Processing of health and personal data is executed pursuant to <strong className="font-semibold text-[#222522]">Article 5 and Article 6 of UAE Federal Decree-Law No. 45 of 2021</strong>,
                grounded in:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-[#77766F]">
                <li>Your explicit consent provided upon submitting the booking or contact enquiry.</li>
                <li>The necessity to perform preliminary healthcare triage and schedule consultations.</li>
                <li>Compliance with Dubai Health Authority (DHA) medical recordkeeping regulations.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">04.</span>
                <span>Patient Rights under UAE PDPL</span>
              </h2>
              <p>You have statutory rights regarding your personal and clinical data:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-semibold text-[#222522] font-mono">Right of Access</p>
                  <p className="text-xs text-[#77766F]">Obtain confirmation and copies of records held by the clinic.</p>
                </div>
                <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-semibold text-[#222522] font-mono">Right to Rectification</p>
                  <p className="text-xs text-[#77766F]">Request correction of inaccurate contact or clinical details.</p>
                </div>
                <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-semibold text-[#222522] font-mono">Right to Erasure</p>
                  <p className="text-xs text-[#77766F]">Request deletion of pre-consultation media where not required by DHA law.</p>
                </div>
                <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-1">
                  <p className="font-semibold text-[#222522] font-mono">Right to Withdraw Consent</p>
                  <p className="text-xs text-[#77766F]">Opt out of future clinical concierge communication at any moment.</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">05.</span>
                <span>Security Safeguards &amp; Zero Third-Party Advertising</span>
              </h2>
              <p>
                All data transmission across this platform utilizes 256-bit TLS encryption. We do not sell,
                rent, barter, or transfer your personal or health data to commercial third parties, ad networks,
                or unauthorized entities under any circumstances.
              </p>
            </div>

            {/* Privacy Officer Contact */}
            <div className="pt-6 border-t border-[#D9D0C3]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#222522]">Data Privacy &amp; Compliance Enquiries</p>
                <p className="text-xs text-[#77766F]">Direct questions to our clinical privacy coordinator.</p>
              </div>
              <a
                href="mailto:drmattstefanelli@gmail.com?subject=UAE%20PDPL%20Privacy%20Enquiry"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#222522] hover:text-[#A58C6A] border border-[#D9D0C3] hover:border-[#A58C6A] px-4 py-2.5 rounded-sm transition-colors bg-[#FAF8F5]"
              >
                <Mail size={14} className="text-[#A58C6A]" />
                <span>Contact Privacy Officer</span>
              </a>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
