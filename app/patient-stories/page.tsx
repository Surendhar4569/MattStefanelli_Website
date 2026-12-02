import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { CheckCircle2, ChevronRight, Lock, ExternalLink, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SITE_IMAGES } from '@/lib/images'
import { SITE_URL, generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Patient Stories, Consent Standards & Reviews | Dr. Matt Stefanelli',
  description:
    'Patient confidentiality policy, third-party verified platforms (Clinics on Call, Doctify), and written consent standards for Dr. Matt Stefanelli in Dubai.',
  alternates: {
    canonical: `${SITE_URL}/patient-stories`,
    languages: {
      'en-AE': `${SITE_URL}/patient-stories`,
      'fr-FR': `${SITE_URL}/patient-stories?lang=fr`,
    },
  },
}

export default function PatientStoriesPage() {
  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Patient Stories', url: '/patient-stories' },
  ])

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#77766F] font-medium font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">
                  Home
                </Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">Patient Stories &amp; Privacy</span>
              </nav>

              <div className="space-y-3">
                <Badge variant="accent">Medical Ethics &amp; Patient Discretion</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Patient Stories &amp; Verified Platforms
                </h1>
                <p className="text-sm sm:text-base text-[#222522] max-w-2xl leading-relaxed font-light">
                  In accordance with Dubai Health Authority (DHA) medical advertising guidelines and UAE Federal
                  Decree-Law No. 45 of 2021 (PDPL), direct patient testimonials and clinical photographs are published
                  only after formal written patient authorization and clinician approval.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.patientCare.src}
                  alt={SITE_IMAGES.patientCare.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/90 px-2.5 py-1 rounded-sm border border-[#D9D0C3]/30">
                    Confidential Care
                  </span>
                  <p className="text-base font-serif font-normal mt-1.5 text-white">
                    Private Consultation &amp; Attentive Follow-Up
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THIRD-PARTY VERIFIED PLATFORMS STATUS */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="accent">Independent Healthcare Directories</Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              Third-Party Patient Review Platforms
            </h2>
            <div className="w-16 h-0.5 bg-[#A58C6A] mx-auto" />
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed">
              We do not publish synthetic quotes or unapproved testimonials on this website. Below is the verified status of Dr. Matt Stefanelli&apos;s third-party healthcare profiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-8 rounded-sm space-y-4 shadow-subtle">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A58C6A]">
                Clinics on Call Directory
              </span>
              <h3 className="text-2xl font-serif font-normal text-[#222522]">
                Verified Third-Party Entries
              </h3>
              <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                Dr. Stefanelli&apos;s profile on Clinics on Call records two 5-star patient entries from early 2024
                (Sarah, Canada, February 2024 regarding buttock reshaping; Fatimah, United Arab Emirates, January 2024
                regarding facial fillers). Exact review text remains hosted on the independent platform pending formal
                domain republication approval.
              </p>
              <a
                href="https://clinicsoncall.com/en/doctors/matt-stefanelli/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#222522] hover:text-[#A58C6A]"
              >
                <span>View Clinics on Call Profile</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-8 rounded-sm space-y-4 shadow-subtle">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#A58C6A]">
                Doctify UAE &amp; Approved Cases
              </span>
              <h3 className="text-2xl font-serif font-normal text-[#222522]">
                Awaiting Consented Domain Stories
              </h3>
              <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                Dr. Stefanelli&apos;s public Doctify UAE physician listing is active and currently awaiting initial
                verified patient submissions. First-party patient narratives and clinical photographs will appear on this
                page only once signed UAE PDPL release forms are archived with clinic management.
              </p>
              <span className="inline-block text-[11px] font-mono text-[#77766F]">
                Status: Placeholder Pending Written Patient &amp; Physician Approval
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE/AFTER PRIVACY PROTOCOL */}
      <section className="py-20 lg:py-24 bg-[#F4F0E8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white border border-[#D9D0C3] p-8 sm:p-10 rounded-sm space-y-6 shadow-subtle">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#D9D0C3] flex items-center justify-center text-[#A58C6A] shrink-0 mt-1">
                <Lock size={18} />
              </div>
              <div className="space-y-2">
                <h2 className="font-serif font-normal text-[#222522] text-2xl">
                  Why Clinical Before-and-After Galleries Are Reviewed in Clinic Only
                </h2>
                <p className="text-xs sm:text-sm text-[#222522] leading-relaxed font-light">
                  Under Dubai Health Authority (DHA) advertising standards and UAE Personal Data Protection Law (PDPL),
                  displaying public patient images or unconsented visual outcomes requires strict authorization and risks
                  misrepresenting individual surgical variability.
                </p>
                <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                  Consented reference documentation is therefore reviewed exclusively during confidential, one-on-one
                  medical consultations alongside discussion of realistic anatomical limitations.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#D9D0C3]/60 text-xs">
              <div className="space-y-1">
                <p className="font-semibold text-[#222522] flex items-center gap-1.5 font-mono">
                  <CheckCircle2 size={13} className="text-[#A58C6A]" />
                  Written Consent
                </p>
                <p className="text-[#77766F] font-light">Explicit separate authorization is required for any case sharing.</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-[#222522] flex items-center gap-1.5 font-mono">
                  <CheckCircle2 size={13} className="text-[#A58C6A]" />
                  No Fictional Cases
                </p>
                <p className="text-[#77766F] font-light">Stock photographs are never presented as surgical outcomes.</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-[#222522] flex items-center gap-1.5 font-mono">
                  <CheckCircle2 size={13} className="text-[#A58C6A]" />
                  Revocable Rights
                </p>
                <p className="text-[#77766F] font-light">Patients may withdraw sharing permission at any time.</p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Button href="/book-consultation" variant="primary" size="md">
                <span>Request Private Consultation</span>
                <ArrowRight size={14} />
              </Button>
              <Link href="/consent" className="text-xs font-mono font-medium text-[#A58C6A] hover:text-[#222522] transition-colors">
                Read Complete Consent Protocol &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
