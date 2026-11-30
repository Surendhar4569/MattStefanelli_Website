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
    <div className="w-full flex flex-col bg-white">
      {/* Editorial Page Hero — Mist Grey Background */}
      <section className="bg-mist text-charcoal py-16 md:py-20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center space-x-2 text-xs text-slate">
            <Link href="/" className="hover:text-teal transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-petrol font-semibold">Consent Protocol</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="petrol">Clinical Ethics &amp; Patient Rights</Badge>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-petrol tracking-tight">
              Patient Photography &amp; Consent Protocol
            </h1>
            <p className="text-xs sm:text-sm text-slate leading-relaxed pt-1">
              Ethical standards, privacy safeguards, and informed consent governing clinical photography,
              pre-consultation assessments, and case documentation under UAE PDPL.
            </p>
          </div>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-border p-8 sm:p-12 rounded shadow-subtle space-y-8 text-charcoal text-xs sm:text-sm leading-relaxed">
            
            {/* DHA Ethics Notice */}
            <div className="bg-mist border-l-4 border-teal p-6 rounded-r space-y-2">
              <p className="font-serif font-bold text-petrol text-sm flex items-center gap-2">
                <ShieldCheck size={18} className="text-teal" />
                DHA Healthcare Ethics &amp; Dignity
              </p>
              <p className="text-xs text-slate leading-relaxed">
                In strict adherence to Dubai Health Authority (DHA) medical advertising regulations and international
                surgical ethics, Dr. Matt Stefanelli does not publish unverified, sensationalist, or non-consented
                patient imagery. Patient dignity and absolute discretion remain paramount across all clinical practices.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">01.</span>
                Written Consent Mandatory for Any Public Documentation
              </h2>
              <p>
                No patient photograph, surgical transformation documentation, or identifiable clinical detail is
                ever published on this website, social media, or academic presentations without a separate, written,
                voluntary, and explicitly informed consent agreement signed directly by the patient.
              </p>
              <p className="text-slate">
                Patients retain the absolute legal right to revoke publication consent at any time without compromising
                or affecting their ongoing medical care.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">02.</span>
                Pre-Consultation Media Handling &amp; Secure Storage
              </h2>
              <p>
                When international or prospective patients voluntarily upload clinical photographs to assist with
                virtual pre-consultation triage:
              </p>
              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-3 bg-mist p-3.5 rounded border border-border">
                  <Lock size={16} className="text-teal shrink-0 mt-0.5" />
                  <p className="text-xs text-charcoal">
                    <strong>Encrypted Private Storage:</strong> All files are placed in unlisted, access-controlled healthcare storage with zero public indexation.
                  </p>
                </div>
                <div className="flex items-start gap-3 bg-mist p-3.5 rounded border border-border">
                  <EyeOff size={16} className="text-teal shrink-0 mt-0.5" />
                  <p className="text-xs text-charcoal">
                    <strong>Restricted Staff Access:</strong> Files are accessible strictly to Dr. Stefanelli and the licensed medical coordinator managing your case.
                  </p>
                </div>
                <div className="flex items-start gap-3 bg-mist p-3.5 rounded border border-border">
                  <FileCheck size={16} className="text-teal shrink-0 mt-0.5" />
                  <p className="text-xs text-charcoal">
                    <strong>Zero Promotional Reuse:</strong> Pre-consultation triage images are never repurposed for marketing, education, or social media.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-petrol flex items-center gap-2">
                <span className="text-teal font-sans text-sm">03.</span>
                Academic Testimonials vs. Patient Reviews
              </h2>
              <p>
                Dr. Stefanelli is actively involved as a global surgical educator through iClass Anatomy, IDISSECT,
                and international congresses. We maintain a strict boundary between:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate">
                <li>
                  <strong>Surgical Delegate Feedback:</strong> Testimonials from practicing surgeons, physicians, and
                  anatomists who participate in cadaver dissection masterclasses.
                </li>
                <li>
                  <strong>Verified Clinical Reviews:</strong> Feedback from actual patients treated at FMC Medical Center,
                  sourced strictly through verified third-party healthcare platforms (such as Doctify and Clinics on Call).
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate">
                To request data verification or consent revocation, contact our medical coordinator.
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs text-teal font-semibold hover:underline"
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
