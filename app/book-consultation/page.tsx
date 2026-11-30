'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Calendar,
  CheckCircle2,
  FileCheck2,
  HelpCircle,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Upload,
  ChevronRight,
  Clock,
  MapPin,
  Video,
  Send,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import treatmentsData from '@/data/treatments.json'

export default function BookConsultationPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    country: 'United Arab Emirates',
    preferredContactMethod: 'WhatsApp',
    preferredLanguage: 'en',
    treatmentId: '',
    consultationType: 'IN_PERSON_DUBAI',
    preferredDate: '',
    preferredTime: 'Morning (10:00 - 13:00)',
    message: '',
    consentAgreed: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Flatten all procedures for dropdown
  const allProcedures = treatmentsData.flatMap((cat) =>
    cat.procedures.map((p) => ({
      id: p.id,
      title: `${p.title} (${cat.name})`,
      categorySlug: cat.slug,
    }))
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    if (!formData.consentAgreed) {
      setErrorMessage('Please confirm your consent to proceed under UAE healthcare privacy standards.')
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry')
      }

      setIsSuccess(true)
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while submitting your request.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* Editorial Page Hero — Warm Ivory Canvas */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
            <ChevronRight size={12} className="text-[#A58C6A]" />
            <span className="text-[#222522] font-semibold">Book Consultation</span>
          </nav>

          <div className="space-y-3">
            <Badge variant="accent">Private Surgical Consultation</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
              Request a Consultation
            </h1>
            <p className="text-base sm:text-lg text-[#222522] max-w-3xl leading-relaxed font-light">
              Begin your surgical or aesthetic journey with Dr. Matt Stefanelli, MD, MBA, FEBOPRAS.
              In-person appointments take place at FMC Medical Center in Dubai, and virtual video
              consultations are coordinated for international patients.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form Section */}
      <section className="py-20 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Important Procedural Disclaimer Banner */}
          <div className="bg-[#FAF8F5] border-l-2 border-[#A58C6A] p-6 sm:p-7 rounded-sm shadow-subtle mb-10 space-y-2 border border-[#D9D0C3]">
            <div className="flex items-center gap-2.5 text-[#222522] font-serif font-normal text-lg">
              <ShieldCheck className="text-[#A58C6A] shrink-0" size={20} />
              <span>Appointment Scheduling &amp; Clinical Triage Workflow</span>
            </div>
            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed pl-7 font-light">
              Submitting this enquiry initiates confidential medical coordinator triage. It does{' '}
              <strong className="text-[#222522] font-medium">not</strong> automatically confirm a surgical appointment. Our concierge will
              contact you directly via WhatsApp or telephone to review clinical history, confirm
              consultation scheduling, and finalize your appointment date.
            </p>
          </div>

          {isSuccess ? (
            <div className="bg-white border border-[#D9D0C3] p-10 sm:p-14 rounded-sm text-center space-y-6 shadow-corporate">
              <div className="w-16 h-16 rounded-full bg-[#FAF8F5] text-[#A58C6A] flex items-center justify-center mx-auto border border-[#D9D0C3]">
                <CheckCircle2 size={36} />
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-mono font-bold text-[#A58C6A] uppercase tracking-wider">
                  Triage Initiated
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
                  Consultation Request Received
                </h2>
              </div>

              <p className="text-sm text-[#222522] leading-relaxed max-w-xl mx-auto font-light">
                Thank you, <strong className="font-semibold text-[#222522]">{formData.fullName}</strong>. Your consultation enquiry has been securely logged
                with our Dubai medical concierge team.
              </p>

              <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-6 rounded-sm text-xs text-[#222522] max-w-md mx-auto space-y-2.5 text-left font-mono">
                <div className="flex justify-between items-center border-b border-[#D9D0C3]/60 pb-2">
                  <span className="text-[#77766F]">Selected Modality:</span>
                  <span className="font-semibold text-[#222522]">
                    {formData.consultationType === 'IN_PERSON_DUBAI'
                      ? 'In-Person (FMC Medical Center, Dubai)'
                      : 'Online Video Consultation'}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-[#D9D0C3]/60 pb-2">
                  <span className="text-[#77766F]">Contact Method:</span>
                  <span className="font-semibold text-[#222522]">{formData.preferredContactMethod}</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-[#77766F]">Expected Response:</span>
                  <span className="font-semibold text-[#A58C6A]">Within 24 Hours</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button href="/" variant="primary" size="md">
                  Return to Homepage
                </Button>
                <Button
                  href={buildWhatsAppUrl({
                    consultationType:
                      formData.consultationType === 'IN_PERSON_DUBAI'
                        ? 'In-Person Dubai'
                        : 'Online Video',
                  })}
                  variant="outline"
                  size="md"
                  external
                >
                  <WhatsAppIcon size={16} color="#A58C6A" />
                  <span>Message Concierge on WhatsApp</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#D9D0C3] p-8 sm:p-12 rounded-sm shadow-subtle space-y-10">
              {errorMessage && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800 flex items-center gap-2">
                  <ShieldAlert size={16} className="text-red-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 1. Contact Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-[#D9D0C3] pb-3">
                    <span className="w-6 h-6 rounded-full bg-[#222522] text-[#F4F0E8] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <h3 className="text-sm font-bold text-[#222522] uppercase tracking-wider font-mono">
                      Patient Identification &amp; Contact Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Full Legal Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
                        placeholder="First and Last Name"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
                        placeholder="name@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
                        placeholder="+971 50 123 4567"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        WhatsApp Number (if different)
                      </label>
                      <input
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
                        placeholder="+971 52 000 0000"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Country of Residence *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Preferred Contact Method
                      </label>
                      <select
                        value={formData.preferredContactMethod}
                        onChange={(e) =>
                          setFormData({ ...formData, preferredContactMethod: e.target.value })
                        }
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors cursor-pointer"
                      >
                        <option value="WhatsApp">WhatsApp Message</option>
                        <option value="Email">Email Communication</option>
                        <option value="Phone">Telephone Call</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Preferred Language
                      </label>
                      <select
                        value={formData.preferredLanguage}
                        onChange={(e) =>
                          setFormData({ ...formData, preferredLanguage: e.target.value })
                        }
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors cursor-pointer"
                      >
                        <option value="en">English (Clinical Concierge)</option>
                        <option value="fr">French &mdash; Français</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Clinical Preferences */}
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-2.5 border-b border-[#D9D0C3] pb-3">
                    <span className="w-6 h-6 rounded-full bg-[#222522] text-[#F4F0E8] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <h3 className="text-sm font-bold text-[#222522] uppercase tracking-wider font-mono">
                      Treatment of Interest &amp; Consultation Modality
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Treatment of Interest *
                      </label>
                      <select
                        required
                        value={formData.treatmentId}
                        onChange={(e) => setFormData({ ...formData, treatmentId: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors cursor-pointer"
                      >
                        <option value="">Select a procedure from catalogue...</option>
                        {allProcedures.map((proc, pIdx) => (
                          <option key={pIdx} value={proc.id}>
                            {proc.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Consultation Type *
                      </label>
                      <select
                        value={formData.consultationType}
                        onChange={(e) =>
                          setFormData({ ...formData, consultationType: e.target.value })
                        }
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors cursor-pointer"
                      >
                        <option value="IN_PERSON_DUBAI">
                          In-Person Consultation (FMC Medical Center, Dubai)
                        </option>
                        <option value="ONLINE_VIDEO">
                          Online Video Consultation (International / Overseas Patients)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Preferred Date Window
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) =>
                          setFormData({ ...formData, preferredDate: e.target.value })
                        }
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                        Preferred Time of Day
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) =>
                          setFormData({ ...formData, preferredTime: e.target.value })
                        }
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors cursor-pointer"
                      >
                        <option value="Morning (10:00 - 13:00)">Morning (10:00 &ndash; 13:00)</option>
                        <option value="Afternoon (14:00 - 17:00)">Afternoon (14:00 &ndash; 17:00)</option>
                        <option value="Evening (17:00 - 20:00)">Evening (17:00 &ndash; 20:00)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                      Clinical Concerns / Aesthetic Objectives
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your goals, prior surgeries, or specific questions for Dr. Stefanelli..."
                      className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors leading-relaxed"
                    />
                  </div>
                </div>

                {/* 3. Consent & Data Protection */}
                <div className="pt-4 space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-[#D9D0C3] pb-3">
                    <span className="w-6 h-6 rounded-full bg-[#222522] text-[#F4F0E8] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <h3 className="text-sm font-bold text-[#222522] uppercase tracking-wider font-mono">
                      Legal Consent &amp; Privacy Acknowledgment
                    </h3>
                  </div>

                  <div className="bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] space-y-3">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="consent"
                        required
                        checked={formData.consentAgreed}
                        onChange={(e) =>
                          setFormData({ ...formData, consentAgreed: e.target.checked })
                        }
                        className="mt-1 h-4 w-4 rounded-sm border-[#D9D0C3] text-[#222522] focus:ring-[#A58C6A] cursor-pointer"
                      />
                      <label htmlFor="consent" className="text-xs text-[#222522] leading-relaxed cursor-pointer select-none font-light">
                        I hereby consent to the processing of my personal and health consultation details
                        under <strong className="font-medium text-[#222522]">UAE Federal Decree-Law No. 45 of 2021 (PDPL)</strong>. I acknowledge
                        that submitting this request initiates clinical coordinator triage rather than a binding
                        consultation booking.
                      </label>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="w-full sm:flex-1 justify-center min-h-[48px] text-[11px] font-semibold uppercase tracking-wider font-mono whitespace-nowrap shadow-subtle flex items-center justify-center gap-2 px-4"
                    disabled={isSubmitting}
                  >
                    <Calendar size={14} className="shrink-0" />
                    <span>{isSubmitting ? 'Transmitting Triage...' : 'Book Consultation'}</span>
                  </Button>

                  <Button
                    href="/contact"
                    variant="secondary"
                    size="md"
                    className="w-full sm:flex-1 justify-center min-h-[48px] text-[11px] font-semibold uppercase tracking-wider font-mono whitespace-nowrap shadow-subtle flex items-center justify-center gap-2 px-4"
                  >
                    <Send size={14} className="shrink-0" />
                    <span>Submit Confidential Query</span>
                  </Button>
                </div>

                <p className="text-[11px] text-[#77766F] text-center leading-relaxed">
                  Confidential medical triage handled directly by FMC Medical Center concierge in Dubai.
                  We never share your information with commercial third parties.
                </p>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
