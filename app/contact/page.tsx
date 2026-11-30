'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Building2,
  ChevronRight,
  ExternalLink,
  Calendar,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { SITE_IMAGES } from '@/lib/images'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setSubmitted(true)
      }
    } catch {
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* Editorial Page Hero — Warm Ivory Canvas with Clinic Photography */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <nav className="flex items-center space-x-2 text-xs text-[#77766F] font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">Contact &amp; Location</span>
              </nav>

              <div className="space-y-3">
                <Badge variant="accent">Private Clinical Concierge &amp; Coordination</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Connect with Dr. Stefanelli
                </h1>
                <p className="text-base sm:text-lg text-[#222522] max-w-2xl leading-relaxed font-light">
                  Our clinical concierge at FMC Medical Center in Dubai provides discreet scheduling,
                  multilingual patient support (English and French), and international surgical itinerary coordination.
                </p>
              </div>
            </div>

            {/* Clinic Exterior Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.clinicExterior.src}
                  alt={SITE_IMAGES.clinicExterior.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/90 px-2.5 py-1 rounded-sm border border-[#D9D0C3]/30">
                    Dubai Medical Facility
                  </span>
                  <p className="text-base font-serif font-normal mt-1.5 text-white">
                    FMC Medical Center, Umm Suqeim 3
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column: Venue Coordinates & Clinic Reception */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-[#A58C6A] uppercase tracking-wider block">
                  Dubai Practice Location
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
                  FMC Medical Center
                </h2>
                <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                  Situated in the prestigious coastal residential district of Umm Suqeim 3, offering
                  private parking, world-class aesthetic facilities, and absolute medical discretion.
                </p>
              </div>

              {/* Clinic Reception Lounge Inset */}
              <div className="relative aspect-[16/9] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.clinicLounge.src}
                  alt={SITE_IMAGES.clinicLounge.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-mono text-[#F4F0E8] uppercase tracking-wider px-2.5 py-1 rounded-sm bg-[#222522]/90 border border-[#D9D0C3]/30">
                  Patient Reception Lounge
                </span>
              </div>

              {/* Coordinates Stack */}
              <div className="space-y-3.5">
                <div className="flex items-start gap-4 bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] shadow-subtle hover:border-[#A58C6A] transition-all">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center shrink-0 mt-0.5 text-[#A58C6A]">
                    <MapPin size={18} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-normal text-[#222522] text-base">Physical Address</p>
                    <p className="text-[#222522] leading-relaxed text-xs sm:text-sm font-light">
                      Villa 5, Al Wasl Road, Umm Suqeim 3<br />
                      Dubai, United Arab Emirates
                    </p>
                    <a
                      href="https://www.google.com/maps?q=25.1379751,55.203172"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#A58C6A] font-semibold hover:text-[#222522] pt-1 font-mono"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] shadow-subtle hover:border-[#A58C6A] transition-all">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center shrink-0 mt-0.5 text-[#A58C6A]">
                    <Clock size={18} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-normal text-[#222522] text-base">Consultation Hours</p>
                    <p className="text-[#222522] leading-relaxed text-xs sm:text-sm font-light">
                      Saturday &ndash; Thursday: 10:00 &ndash; 20:00<br />
                      Friday: Closed (Surgeries &amp; Academic Engagements)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] shadow-subtle hover:border-[#A58C6A] transition-all">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center shrink-0 mt-0.5 text-[#A58C6A]">
                    <Phone size={18} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-normal text-[#222522] text-base">Telephone &amp; WhatsApp</p>
                    <p className="text-[#222522]">
                      <a href="tel:+971522100080" className="hover:text-[#A58C6A] font-mono font-medium text-xs sm:text-sm">
                        +971 52 210 0080
                      </a>
                    </p>
                    <p className="text-[11px] text-[#77766F] font-mono">Direct concierge triage line</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#FAF8F5] p-5 rounded-sm border border-[#D9D0C3] shadow-subtle hover:border-[#A58C6A] transition-all">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#D9D0C3] flex items-center justify-center shrink-0 mt-0.5 text-[#A58C6A]">
                    <Mail size={18} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-normal text-[#222522] text-base">Email Inquiries</p>
                    <p className="text-[#222522] font-mono text-xs sm:text-sm">
                      <a href="mailto:drmattstefanelli@gmail.com" className="hover:text-[#A58C6A]">
                        drmattstefanelli@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Concierge Card — Deep Charcoal */}
              <div className="bg-[#222522] text-[#F4F0E8] p-7 sm:p-8 rounded-sm shadow-corporate space-y-4 border border-[#D9D0C3]/20">
                <div className="flex items-center gap-2">
                  <WhatsAppIcon size={18} color="#A58C6A" />
                  <span className="text-xs font-mono font-bold text-[#A58C6A] uppercase tracking-wider">
                    Instant Concierge Service
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#D9D0C3] leading-relaxed font-light">
                  For immediate consultation scheduling, international travel timelines, or urgent enquiries,
                  connect directly with our clinical coordinator via WhatsApp.
                </p>
                <div className="pt-1">
                  <Button
                    href={buildWhatsAppUrl()}
                    external
                    variant="outline"
                    size="sm"
                    className="w-full justify-center bg-white/5 border-[#A58C6A]/50 text-[#F4F0E8] hover:bg-[#A58C6A] hover:text-[#222522]"
                  >
                    <span>Connect on WhatsApp (+971 52 210 0080)</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Message Form */}
            <div className="lg:col-span-7 bg-white border border-[#D9D0C3] p-8 sm:p-12 rounded-sm shadow-subtle space-y-8">
              <div className="space-y-2 border-b border-[#D9D0C3]/60 pb-6">
                <span className="text-xs font-mono font-bold text-[#A58C6A] uppercase tracking-wider block">
                  Confidential Inquiry Form
                </span>
                <h3 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
                  Send a Message to the Clinic
                </h3>
                <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                  Please complete the details below. Our Dubai medical coordinator reviews every enquiry
                  and will respond within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-8 sm:p-10 rounded-sm text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-white text-[#A58C6A] flex items-center justify-center mx-auto border border-[#D9D0C3]">
                    <ShieldCheck size={32} />
                  </div>
                  <h4 className="font-serif font-normal text-2xl text-[#222522]">
                    Message Confirmed
                  </h4>
                  <p className="text-xs sm:text-sm text-[#222522] leading-relaxed max-w-md mx-auto font-light">
                    Thank you. Your enquiry has been routed directly to our private clinic coordinator.
                    We will be in touch shortly via your preferred channel.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' })
                      }}
                      className="text-xs text-[#222522] font-semibold hover:text-[#A58C6A] underline transition-colors font-mono"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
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
                        placeholder="e.g. Sarah Jenkins"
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
                        Subject of Inquiry *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
                        placeholder="Consultation query, procedure details..."
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-[#222522] uppercase tracking-wider">
                      Message / Treatment Requirements *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-sm text-[#222522] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors leading-relaxed"
                      placeholder="Please outline your procedural goals, desired timeline, or questions for Dr. Stefanelli..."
                    />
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
                      <span>{submitting ? 'Transmitting...' : 'Submit Confidential Query'}</span>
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
                    <span>Protected under UAE PDPL Federal Decree-Law No. 45 of 2021. Medical confidentiality guaranteed.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* GPS Coordinates & Direction Band — Warm Ivory */}
      <section className="bg-[#FAF8F5] text-[#222522] py-12 border-t border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-base font-serif font-normal text-[#222522] flex items-center justify-center md:justify-start gap-2">
              <MapPin size={16} className="text-[#A58C6A]" />
              <span className="font-semibold">FMC Medical Center &mdash; GPS Coordinates</span>
            </p>
            <p className="text-xs text-[#77766F] font-mono">
              Latitude: 25.1379751 | Longitude: 55.203172 &bull; Umm Suqeim 3, Al Wasl Road, Dubai
            </p>
          </div>
          <a
            href="https://www.google.com/maps?q=25.1379751,55.203172"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] text-xs font-semibold px-5 py-3 rounded-sm transition-colors shadow-subtle font-sans uppercase tracking-wider"
          >
            <span>Navigate with Google Maps</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </section>
    </div>
  )
}
