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
    <div className="w-full flex flex-col bg-white">
      {/* Editorial Page Hero — Mist Grey Background */}
      <section className="bg-mist text-charcoal py-16 md:py-20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center space-x-2 text-xs text-slate">
            <Link href="/" className="hover:text-teal transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-petrol font-semibold">Privacy Policy</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="petrol">UAE Federal Decree-Law No. 45 of 2021</Badge>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-petrol tracking-tight">
              Privacy &amp; Data Protection Policy
            </h1>
            <p className="text-xs sm:text-sm text-slate leading-relaxed pt-1">
              Formal privacy notice governing personal, medical, and photographic data handling for patients
              and visitors of Dr. Matt Stefanelli in Dubai, UAE.
            </p>
          </div>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-border p-8 sm:p-12 rounded shadow-subtle space-y-8 text-charcoal text-xs sm:text-sm leading-relaxed">
            
            {/* Quick Summary Callout */}
            <div className="bg-mist border-l-4 border-teal p-6 rounded-r space-y-2">
              <p className="font-serif font-bold text-petrol text-sm flex items-center gap-2">
                <Shield size={16} className="text-teal" />
                Commitment to Clinical Confidentiality
              </p>
              <p className="text-xs text-slate leading-relaxed">
                As a French and European Board-Certified Plastic Surgeon practicing in Dubai, Dr. Matt Stefanelli
                strictly adheres to international medical secrecy standards and the UAE Personal Data Protection Law (PDPL).
                Your clinical enquiries are treated with the utmost professional discretion.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">01.</span>
                Data Controller Information
              </h2>
              <p>
                This website is operated on behalf of <strong>Dr. Matt Stefanelli, MD, MBA, FEBOPRAS</strong>,
                practicing at:
              </p>
              <div className="bg-mist p-4 rounded border border-border space-y-1 font-mono text-xs">
                <p className="font-bold text-petrol font-sans">FMC Medical Center</p>
                <p>Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai, UAE</p>
                <p>Email: drmattstefanelli@gmail.com | Tel: +971 52 210 0080</p>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">02.</span>
                Categories of Data Collected
              </h2>
              <p>We collect and process only the minimal data required for clinical consultation triage and scheduling:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate">
                <li><strong>Identity Data:</strong> Full legal name, country of residence, and preferred language.</li>
                <li><strong>Contact Data:</strong> Email address, mobile telephone number, and WhatsApp identifier.</li>
                <li><strong>Clinical Triage Data:</strong> Treatment(s) of interest, preferred consultation format (in-person in Dubai vs. international video consultation), target dates, and patient-provided medical notes.</li>
                <li><strong>Pre-Consultation Media (Optional):</strong> Patient-submitted photographs for surgical feasibility assessment, encrypted and stored in private clinical storage.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">03.</span>
                Legal Basis &amp; Purpose of Processing
              </h2>
              <p>
                Processing of health and personal data is executed pursuant to <strong>Article 5 and Article 6 of UAE Federal Decree-Law No. 45 of 2021</strong>,
                grounded in:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-slate">
                <li>Your explicit consent provided upon submitting the booking or contact enquiry.</li>
                <li>The necessity to perform preliminary healthcare triage and schedule consultations.</li>
                <li>Compliance with Dubai Health Authority (DHA) medical recordkeeping regulations.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">04.</span>
                Patient Rights under UAE PDPL
              </h2>
              <p>You have statutory rights regarding your personal and clinical data:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-mist p-4 rounded border border-border space-y-1">
                  <p className="font-bold text-petrol">Right of Access</p>
                  <p className="text-xs text-slate">Obtain confirmation and copies of records held by the clinic.</p>
                </div>
                <div className="bg-mist p-4 rounded border border-border space-y-1">
                  <p className="font-bold text-petrol">Right to Rectification</p>
                  <p className="text-xs text-slate">Request correction of inaccurate contact or clinical details.</p>
                </div>
                <div className="bg-mist p-4 rounded border border-border space-y-1">
                  <p className="font-bold text-petrol">Right to Erasure</p>
                  <p className="text-xs text-slate">Request deletion of pre-consultation media where not required by DHA law.</p>
                </div>
                <div className="bg-mist p-4 rounded border border-border space-y-1">
                  <p className="font-bold text-petrol">Right to Withdraw Consent</p>
                  <p className="text-xs text-slate">Opt out of future clinical concierge communication at any moment.</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">05.</span>
                Security Safeguards &amp; Zero Third-Party Advertising
              </h2>
              <p>
                All data transmission across this platform utilizes 256-bit TLS encryption. We do not sell,
                rent, barter, or transfer your personal or health data to commercial third parties, ad networks,
                or unauthorized entities under any circumstances.
              </p>
            </div>

            {/* Privacy Officer Contact */}
            <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-bold text-petrol">Data Privacy &amp; Compliance Enquiries</p>
                <p className="text-xs text-slate">Direct questions to our clinical privacy coordinator.</p>
              </div>
              <a
                href="mailto:drmattstefanelli@gmail.com?subject=UAE%20PDPL%20Privacy%20Enquiry"
                className="inline-flex items-center gap-2 text-xs font-semibold text-petrol hover:text-teal border border-border px-4 py-2 rounded transition-colors"
              >
                <Mail size={14} className="text-teal" />
                <span>Contact Privacy Officer</span>
              </a>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
