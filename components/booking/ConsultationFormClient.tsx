'use client'

import React, { useState } from 'react'
import {
  Calendar,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Send,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import treatmentsData from '@/data/treatments.json'

export const ConsultationFormClient: React.FC = () => {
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
    website: '', // Anti-spam honeypot
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [referenceCode, setReferenceCode] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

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

      setReferenceCode(data.referenceCode || '')
      setIsSuccess(true)
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while submitting your request.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#D9D0C3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Helpful pre-form guidance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-5 rounded-sm space-y-1.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#A58C6A]">Step 01</span>
            <h2 className="font-serif text-lg text-[#222522]">Share Your Enquiry Details</h2>
            <p className="text-[#77766F] leading-relaxed font-light">
              Provide your preferred procedure category, consultation format (in-person in Dubai or online video), and preferred language (English or French).
            </p>
          </div>
          <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-5 rounded-sm space-y-1.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#A58C6A]">Step 02</span>
            <h2 className="font-serif text-lg text-[#222522]">Coordinator Triage Review</h2>
            <p className="text-[#77766F] leading-relaxed font-light">
              Your submission is reviewed by the clinic coordinator to check physician availability and prepare relevant clinical intake questions.
            </p>
          </div>
          <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-5 rounded-sm space-y-1.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#A58C6A]">Step 03</span>
            <h2 className="font-serif text-lg text-[#222522]">Direct Confirmation</h2>
            <p className="text-[#77766F] leading-relaxed font-light">
              Our concierge contacts you via WhatsApp, email, or phone to propose available consultation dates and discuss applicable consultation fee policies.
            </p>
          </div>
        </div>

        <div className="bg-[#FAF8F5] border-l-2 border-[#A58C6A] p-6 sm:p-7 rounded-sm shadow-subtle space-y-2 border border-[#D9D0C3]">
          <div className="flex items-center gap-2.5 text-[#222522] font-serif font-normal text-lg">
            <ShieldCheck className="text-[#A58C6A] shrink-0" size={20} />
            <span>Scheduling &amp; Triage Policy</span>
          </div>
          <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed pl-7 font-light">
            Submitting this form initiates a coordinator review and does{' '}
            <strong className="text-[#222522] font-medium">not</strong> constitute an instant or guaranteed appointment booking. Final appointment slots depend on clinical schedule confirmation at FMC Medical Center in Dubai.
          </p>
        </div>

        {isSuccess ? (
          <div className="bg-white border border-[#D9D0C3] p-10 sm:p-14 rounded-sm text-center space-y-6 shadow-corporate">
            <div className="w-16 h-16 rounded-full bg-[#FAF8F5] text-[#A58C6A] flex items-center justify-center mx-auto border border-[#D9D0C3]">
              <CheckCircle2 size={36} />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold text-[#A58C6A] uppercase tracking-wider">
                Enquiry Logged {referenceCode ? `• ${referenceCode}` : ''}
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
                Consultation Request Received
              </h2>
            </div>

            <p className="text-sm text-[#222522] leading-relaxed max-w-xl mx-auto font-light">
              Thank you, <strong className="font-semibold text-[#222522]">{formData.fullName}</strong>. Our coordinator will review your enquiry and follow up via your selected communication preference.
            </p>

            <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-6 rounded-sm text-xs text-[#222522] max-w-md mx-auto space-y-2.5 text-left font-mono">
              <div className="flex justify-between items-center border-b border-[#D9D0C3]/60 pb-2">
                <span className="text-[#77766F]">Format:</span>
                <span className="font-semibold text-[#222522]">
                  {formData.consultationType === 'IN_PERSON_DUBAI'
                    ? 'In-Person (FMC Medical Center, Dubai)'
                    : 'Online Video Consultation'}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-[#D9D0C3]/60 pb-2">
                <span className="text-[#77766F]">Language:</span>
                <span className="font-semibold text-[#222522]">
                  {formData.preferredLanguage === 'fr' ? 'Français' : 'English'}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[#77766F]">Contact Method:</span>
                <span className="font-semibold text-[#222522]">{formData.preferredContactMethod}</span>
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
                  language: formData.preferredLanguage === 'fr' ? 'fr' : 'en',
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
              <div className="hidden" aria-hidden="true">
                <label htmlFor="consult-website">Website</label>
                <input
                  id="consult-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 border-b border-[#D9D0C3] pb-3">
                  <span className="w-6 h-6 rounded-full bg-[#222522] text-[#F4F0E8] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h3 className="text-sm font-bold text-[#222522] uppercase tracking-wider font-mono">
                    Contact Details &amp; Language Preference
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
                      WhatsApp Number (Optional)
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
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Email">Email</option>
                      <option value="Phone">Telephone</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                      Consultation Language
                    </label>
                    <select
                      value={formData.preferredLanguage}
                      onChange={(e) =>
                        setFormData({ ...formData, preferredLanguage: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors cursor-pointer"
                    >
                      <option value="en">English</option>
                      <option value="fr">French &mdash; Français</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-2.5 border-b border-[#D9D0C3] pb-3">
                  <span className="w-6 h-6 rounded-full bg-[#222522] text-[#F4F0E8] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h3 className="text-sm font-bold text-[#222522] uppercase tracking-wider font-mono">
                    Clinical Interest &amp; Format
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
                      <option value="">Select a procedure...</option>
                      {allProcedures.map((proc, pIdx) => (
                        <option key={pIdx} value={proc.id}>
                          {proc.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                      Consultation Format *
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
                        Online Video Consultation (International Patients)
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
                    Questions, Medical Context &amp; Goals
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Optional notes on your treatment interest, relevant medical history, or travel dates in Dubai..."
                    className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors leading-relaxed"
                  />
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <div className="flex items-center gap-2.5 border-b border-[#D9D0C3] pb-3">
                  <span className="w-6 h-6 rounded-full bg-[#222522] text-[#F4F0E8] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <h3 className="text-sm font-bold text-[#222522] uppercase tracking-wider font-mono">
                    Data Protection Consent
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
                      I consent to the clinic processing my contact and clinical enquiry information under{' '}
                      <strong className="font-medium text-[#222522]">UAE Federal Decree-Law No. 45 of 2021 (PDPL)</strong> for
                      consultation coordination. I understand that submitting this form does not guarantee an immediate appointment slot.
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
                  <span>{isSubmitting ? 'Submitting Request...' : 'Book Consultation'}</span>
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
            </form>
          </div>
        )}
      </div>
    </section>
  )
}
