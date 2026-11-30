import React from 'react'
import Link from 'next/link'
import { Camera, Lock, CheckCircle2, ShieldCheck, ChevronRight, FileCheck, EyeOff } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

export const metadata = {
  title: 'Patient Consent Protocol | Dr. Matt Stefanelli',
  description:
    'Informed consent standards for clinical photography and patient case documentation in Dubai.',
}

export default function ConsentPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* Editorial Page Hero — Warm Ivory Canvas */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
            <ChevronRight size={12} className="text-[#A58C6A]" />
            <span className="text-[#222522] font-semibold">Consent Protocol</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="accent">Clinical Ethics &amp; Patient Rights</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
              Patient Photography &amp; Consent Protocol
            </h1>
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed pt-1 font-light">
              Ethical standards, privacy safeguards, and informed consent governing clinical photography,
              pre-consultation assessments, and case documentation under UAE PDPL.
            </p>
          </div>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-16 md:py-20 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#D9D0C3] p-8 sm:p-12 rounded-sm shadow-subtle space-y-8 text-[#222522] text-xs sm:text-sm leading-relaxed font-light">
            
            {/* DHA Ethics Notice */}
            <div className="bg-[#FAF8F5] border-l-2 border-[#A58C6A] p-6 rounded-sm space-y-2 border border-[#D9D0C3]">
              <p className="font-serif font-normal text-[#222522] text-lg flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#A58C6A]" />
                <span>DHA Healthcare Ethics &amp; Dignity</span>
              </p>
              <p className="text-xs text-[#77766F] leading-relaxed">
                In strict adherence to Dubai Health Authority (DHA) medical advertising regulations and international
                surgical ethics, Dr. Matt Stefanelli does not publish unverified, sensationalist, or non-consented
                patient imagery. Patient dignity and absolute discretion remain paramount across all clinical practices.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">01.</span>
                <span>Written Consent Mandatory for Any Public Documentation</span>
              </h2>
              <p>
                No patient photograph, surgical transformation documentation, or identifiable clinical detail is
                ever published on this website, social media, or academic presentations without a separate, written,
                voluntary, and explicitly informed consent agreement signed directly by the patient.
              </p>
              <p className="text-[#77766F]">
                Patients retain the absolute legal right to revoke publication consent at any time without compromising
                or affecting their ongoing medical care.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">02.</span>
                <span>Pre-Consultation Media Handling &amp; Secure Storage</span>
              </h2>
              <p>
                When international or prospective patients voluntarily upload clinical photographs to assist with
                virtual pre-consultation triage:
              </p>
              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-3 bg-[#FAF8F5] p-4 rounded-sm border border-[#D9D0C3]">
                  <Lock size={16} className="text-[#A58C6A] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#222522]">
                    <strong className="font-semibold">Encrypted Private Storage:</strong> All files are placed in unlisted, access-controlled healthcare storage with zero public indexation.
                  </p>
                </div>
                <div className="flex items-start gap-3 bg-[#FAF8F5] p-4 rounded-sm border border-[#D9D0C3]">
                  <EyeOff size={16} className="text-[#A58C6A] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#222522]">
                    <strong className="font-semibold">Restricted Staff Access:</strong> Files are accessible strictly to Dr. Stefanelli and the licensed medical coordinator managing your case.
                  </p>
                </div>
                <div className="flex items-start gap-3 bg-[#FAF8F5] p-4 rounded-sm border border-[#D9D0C3]">
                  <FileCheck size={16} className="text-[#A58C6A] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#222522]">
                    <strong className="font-semibold">Zero Promotional Reuse:</strong> Pre-consultation triage images are never repurposed for marketing, education, or social media.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] flex items-center gap-2">
                <span className="text-[#A58C6A] font-mono text-sm font-bold">03.</span>
                <span>Academic Testimonials vs. Patient Reviews</span>
              </h2>
              <p>
                Dr. Stefanelli is actively involved as a global surgical educator through iClass Anatomy, IDISSECT,
                and international congresses. We maintain a strict boundary between:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#77766F]">
                <li>
                  <strong className="font-semibold text-[#222522]">Surgical Delegate Feedback:</strong> Testimonials from practicing surgeons, physicians, and
                  anatomists who participate in cadaver dissection masterclasses.
                </li>
                <li>
                  <strong className="font-semibold text-[#222522]">Verified Clinical Reviews:</strong> Feedback from actual patients treated at FMC Medical Center,
                  sourced strictly through verified third-party healthcare platforms (such as Doctify and Clinics on Call).
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-[#D9D0C3]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#77766F]">
                To request data verification or consent revocation, contact our medical coordinator.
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
