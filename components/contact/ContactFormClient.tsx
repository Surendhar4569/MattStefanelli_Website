'use client'

import React, { useState } from 'react'
import { Send, ShieldCheck, Calendar, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const ContactFormClient: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    enquiryType: 'CONFIDENTIAL_QUERY' as 'CONFIDENTIAL_QUERY' | 'GENERAL_CONTACT',
    subject: '',
    message: '',
    consentAgreed: false,
    website: '', // Anti-spam honeypot
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [referenceCode, setReferenceCode] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (formData.phone.trim().length < 5) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.')
      return
    }

    if (!formData.consentAgreed) {
      setErrorMsg('Please confirm your consent under UAE data protection standards before sending.')
      return
    }

    setSubmitting(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Unable to deliver your enquiry at this moment.')
      }
      setReferenceCode(data.referenceCode || '')
      setSubmitted(true)
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'A network issue prevented submission. Please verify your connection or use clinic telephone/WhatsApp.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="lg:col-span-7 bg-white border border-[#D9D0C3] p-8 sm:p-12 rounded-sm shadow-subtle space-y-8">
      <div className="space-y-2 border-b border-[#D9D0C3]/60 pb-6">
        <span className="text-xs font-mono font-bold text-[#A58C6A] uppercase tracking-wider block">
          General &amp; Clinical Enquiries
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
          Send a Confidential Message
        </h2>
        <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
          Use this form for confidential clinical questions, scheduling clarification, or academic conference
          correspondence. Our practice concierge responds in English or French following enquiry review.
        </p>
      </div>

      {submitted ? (
        <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-8 sm:p-10 rounded-sm text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-white text-[#A58C6A] flex items-center justify-center mx-auto border border-[#D9D0C3]">
            <ShieldCheck size={32} />
          </div>
          <h3 className="font-serif font-normal text-2xl text-[#222522]">Message Received</h3>
          {referenceCode && (
            <p className="text-xs font-mono text-[#A58C6A] font-semibold">
              Reference: {referenceCode}
            </p>
          )}
          <p className="text-xs sm:text-sm text-[#222522] leading-relaxed max-w-md mx-auto font-light">
            Thank you. Your{' '}
            {formData.enquiryType === 'CONFIDENTIAL_QUERY' ? 'confidential query' : 'general enquiry'}{' '}
            has been stored securely for review by the clinic team, who will respond via email or telephone.
          </p>
          <div className="pt-4">
            <button
              onClick={() => {
                setSubmitted(false)
                setReferenceCode('')
                setFormData({
                  fullName: '',
                  email: '',
                  phone: '',
                  enquiryType: 'CONFIDENTIAL_QUERY',
                  subject: '',
                  message: '',
                  consentAgreed: false,
                  website: '',
                })
              }}
              className="text-xs text-[#222522] font-semibold hover:text-[#A58C6A] underline transition-colors font-mono"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {errorMsg && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-sm text-xs text-red-800 flex items-center gap-2">
              <ShieldAlert size={16} className="text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Subtle honeypot field hidden from human visitors */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
              Enquiry Classification *
            </label>
            <select
              value={formData.enquiryType}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  enquiryType: e.target.value as 'CONFIDENTIAL_QUERY' | 'GENERAL_CONTACT',
                })
              }
              className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors cursor-pointer"
            >
              <option value="CONFIDENTIAL_QUERY">Confidential Patient / Clinical Query (Private Access Only)</option>
              <option value="GENERAL_CONTACT">General Practice, Logistics or Academic Enquiry</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                Full Name *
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
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
                placeholder="+971 50 000 0000"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                Subject *
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
                placeholder="Consultation question, appointment dates..."
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
              Message *
            </label>
            <textarea
              rows={5}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors leading-relaxed"
              placeholder="Share your questions or preferred consultation timeframe..."
            />
          </div>

          <div className="bg-[#FAF8F5] p-4 rounded-sm border border-[#D9D0C3] flex items-start gap-3">
            <input
              type="checkbox"
              id="contact-consent"
              required
              checked={formData.consentAgreed}
              onChange={(e) => setFormData({ ...formData, consentAgreed: e.target.checked })}
              className="mt-1 h-4 w-4 rounded-sm border-[#D9D0C3] text-[#222522] focus:ring-[#A58C6A] cursor-pointer"
            />
            <label htmlFor="contact-consent" className="text-xs text-[#222522] leading-relaxed cursor-pointer font-light">
              I consent to the clinic securely storing and reviewing this message under{' '}
              <strong className="font-medium">UAE Federal Decree-Law No. 45 of 2021 (PDPL)</strong> solely for
              responding to my enquiry.
            </label>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button
              type="submit"
              variant="primary"
              size="md"
              className="w-full sm:flex-1 justify-center min-h-[48px] text-[11px] font-semibold uppercase tracking-wider font-mono whitespace-nowrap shadow-subtle flex items-center justify-center gap-2 px-4"
              disabled={submitting}
            >
              <Send size={14} className="shrink-0" />
              <span>{submitting ? 'Submitting...' : 'Submit Confidential Query'}</span>
            </Button>

            <Button
              href="/book-consultation"
              variant="secondary"
              size="md"
              className="w-full sm:flex-1 justify-center min-h-[48px] text-[11px] font-semibold uppercase tracking-wider font-mono whitespace-nowrap shadow-subtle flex items-center justify-center gap-2 px-4"
            >
              <Calendar size={14} className="shrink-0" />
              <span>Book Consultation</span>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 pt-2 text-xs text-[#77766F]">
            <ShieldCheck size={14} className="text-[#A58C6A]" />
            <span>Protected message storage &bull; Controlled clinical staff access only.</span>
          </div>
        </form>
      )}
    </div>
  )
}
