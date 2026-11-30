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
    <div className="w-full flex flex-col bg-white">
      {/* Editorial Page Hero — Mist Grey Background with Local Clinic Photography */}
      <section className="bg-[#F2F6F6] text-[#263B42] py-16 md:py-20 border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <nav className="flex items-center space-x-2 text-xs text-[#71818A]">
                <Link href="/" className="hover:text-[#347F7C] transition-colors">Home</Link>
                <ChevronRight size={12} />
                <span className="text-[#153C46] font-semibold">Contact &amp; Location</span>
              </nav>

              <div className="space-y-3">
                <Badge variant="primary">Private Clinical Concierge &amp; Coordination</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#153C46] tracking-tight">
                  Connect with Dr. Stefanelli
                </h1>
                <p className="text-base sm:text-lg text-[#263B42] max-w-2xl leading-relaxed">
                  Our clinical concierge at FMC Medical Center in Dubai provides discreet scheduling,
                  multilingual patient support (English and French), and international surgical itinerary coordination.
                </p>
              </div>
            </div>

            {/* Clinic Exterior Photography */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#E7EEEE] shadow-corporate group">
                <Image
                  src={SITE_IMAGES.clinicExterior.src}
                  alt={SITE_IMAGES.clinicExterior.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#DCEBE9] bg-[#153C46]/80 px-2 py-0.5 rounded">
                    Dubai Medical Facility
                  </span>
                  <p className="text-sm font-serif font-bold mt-1 text-white">
                    FMC Medical Center, Umm Suqeim 3
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column: Venue Coordinates & Clinic Reception */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold text-[#347F7C] uppercase tracking-wider block">
                  Dubai Practice Location
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#153C46]">
                  FMC Medical Center
                </h2>
                <p className="text-base sm:text-sm min-h-[44px] text-[#71818A] leading-relaxed">
                  Situated in the prestigious coastal residential district of Umm Suqeim 3, offering
                  private parking, world-class aesthetic facilities, and absolute medical discretion.
                </p>
              </div>

              {/* Clinic Reception Lounge Inset */}
              <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-[#E7EEEE] shadow-subtle">
                <Image
                  src={SITE_IMAGES.clinicLounge.src}
                  alt={SITE_IMAGES.clinicLounge.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[10px] font-mono text-white uppercase tracking-wider px-2 py-0.5 rounded bg-[#153C46]/80">
                  Patient Reception Lounge
                </span>
              </div>

              {/* Coordinates Stack */}
              <div className="space-y-4 text-base sm:text-sm min-h-[44px]">
                <div className="flex items-start gap-4 bg-[#F2F6F6] p-5 rounded-lg border border-[#E7EEEE] shadow-subtle hover:border-[#347F7C]/40 transition-all">
                  <div className="w-10 h-10 rounded bg-[#DCEBE9] flex items-center justify-center shrink-0 mt-0.5 text-[#153C46]">
                    <MapPin size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-bold text-[#153C46] text-sm">Physical Address</p>
                    <p className="text-[#263B42] leading-relaxed text-xs sm:text-sm">
                      Villa 5, Al Wasl Road, Umm Suqeim 3<br />
                      Dubai, United Arab Emirates
                    </p>
                    <a
                      href="https://www.google.com/maps?q=25.1379751,55.203172"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#347F7C] font-semibold hover:text-[#153C46] pt-1"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#F2F6F6] p-5 rounded-lg border border-[#E7EEEE] shadow-subtle hover:border-[#347F7C]/40 transition-all">
                  <div className="w-10 h-10 rounded bg-[#DCEBE9] flex items-center justify-center shrink-0 mt-0.5 text-[#153C46]">
                    <Clock size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-bold text-[#153C46] text-sm">Consultation Hours</p>
                    <p className="text-[#263B42] leading-relaxed text-xs sm:text-sm">
                      Saturday &ndash; Thursday: 10:00 &ndash; 20:00<br />
                      Friday: Closed (Surgeries &amp; Academic Engagements)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#F2F6F6] p-5 rounded-lg border border-[#E7EEEE] shadow-subtle hover:border-[#347F7C]/40 transition-all">
                  <div className="w-10 h-10 rounded bg-[#DCEBE9] flex items-center justify-center shrink-0 mt-0.5 text-[#153C46]">
                    <Phone size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-bold text-[#153C46] text-sm">Telephone &amp; WhatsApp</p>
                    <p className="text-[#263B42]">
                      <a href="tel:+971522100080" className="hover:text-[#347F7C] font-mono font-medium">
                        +971 52 210 0080
                      </a>
                    </p>
                    <p className="text-[11px] text-[#71818A]">Direct concierge triage line</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-[#F2F6F6] p-5 rounded-lg border border-[#E7EEEE] shadow-subtle hover:border-[#347F7C]/40 transition-all">
                  <div className="w-10 h-10 rounded bg-[#DCEBE9] flex items-center justify-center shrink-0 mt-0.5 text-[#153C46]">
                    <Mail size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-bold text-[#153C46] text-sm">Email Inquiries</p>
                    <p className="text-[#263B42] font-mono text-xs sm:text-sm">
                      <a href="mailto:drmattstefanelli@gmail.com" className="hover:text-[#347F7C]">
                        drmattstefanelli@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Concierge Card — Deep Petrol */}
              <div className="bg-[#153C46] text-white p-6 sm:p-7 rounded-lg shadow-corporate space-y-4">
                <div className="flex items-center gap-2">
                  <WhatsAppIcon size={18} color="#25D366" />
                  <span className="text-xs font-bold text-[#DCEBE9] uppercase tracking-wider">
                    Instant Concierge Service
                  </span>
                </div>
                <p className="text-base sm:text-sm min-h-[44px] text-[#E7EEEE] leading-relaxed font-light">
                  For immediate consultation scheduling, international travel timelines, or urgent enquiries,
                  connect directly with our clinical coordinator via WhatsApp.
                </p>
                <div className="pt-1">
                  <Button
                    href={buildWhatsAppUrl()}
                    external
                    variant="accent"
                    size="sm"
                    className="w-full justify-center"
                  >
                    <span>Connect on WhatsApp (+971 52 210 0080)</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Message Form */}
            <div className="lg:col-span-7 bg-white border border-[#E7EEEE] p-8 sm:p-12 rounded-lg shadow-corporate space-y-8">
              <div className="space-y-2 border-b border-[#E7EEEE] pb-6">
                <span className="text-xs font-bold text-[#347F7C] uppercase tracking-wider block">
                  Confidential Inquiry Form
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#153C46]">
                  Send a Message to the Clinic
                </h3>
                <p className="text-base sm:text-sm min-h-[44px] text-[#71818A] leading-relaxed">
                  Please complete the details below. Our Dubai medical coordinator reviews every enquiry
                  and will respond within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#F2F6F6] border border-[#E7EEEE] p-8 sm:p-10 rounded-lg text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#DCEBE9] text-[#153C46] flex items-center justify-center mx-auto border border-[#347F7C]/20">
                    <ShieldCheck size={32} />
                  </div>
                  <h4 className="font-serif font-bold text-2xl text-[#153C46]">
                    Message Confirmed
                  </h4>
                  <p className="text-base sm:text-sm min-h-[44px] text-[#263B42] leading-relaxed max-w-md mx-auto">
                    Thank you. Your enquiry has been routed directly to our private clinic coordinator.
                    We will be in touch shortly via your preferred channel.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' })
                      }}
                      className="text-xs text-[#153C46] font-bold hover:text-[#347F7C] underline transition-colors"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#153C46] uppercase tracking-wider">
                        Full Legal Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#F2F6F6] border border-[#E7EEEE] rounded text-base sm:text-sm min-h-[44px] text-[#263B42] focus:outline-none focus:border-[#347F7C] transition-colors"
                        placeholder="e.g. Sarah Jenkins"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#153C46] uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#F2F6F6] border border-[#E7EEEE] rounded text-base sm:text-sm min-h-[44px] text-[#263B42] focus:outline-none focus:border-[#347F7C] transition-colors"
                        placeholder="name@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#153C46] uppercase tracking-wider">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#F2F6F6] border border-[#E7EEEE] rounded text-base sm:text-sm min-h-[44px] text-[#263B42] focus:outline-none focus:border-[#347F7C] transition-colors"
                        placeholder="+971 50 000 0000"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#153C46] uppercase tracking-wider">
                        Subject of Inquiry *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#F2F6F6] border border-[#E7EEEE] rounded text-base sm:text-sm min-h-[44px] text-[#263B42] focus:outline-none focus:border-[#347F7C] transition-colors"
                        placeholder="Consultation query, procedure details..."
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#153C46] uppercase tracking-wider">
                      Message / Treatment Requirements *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F2F6F6] border border-[#E7EEEE] rounded text-base sm:text-sm min-h-[44px] text-[#263B42] focus:outline-none focus:border-[#347F7C] transition-colors leading-relaxed"
                      placeholder="Please outline your procedural goals, desired timeline, or questions for Dr. Stefanelli..."
                    />
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full sm:flex-1 justify-center text-sm font-semibold"
                      disabled={submitting}
                    >
                      <Send size={15} />
                      <span>{submitting ? 'Transmitting...' : 'Submit Confidential Query'}</span>
                    </Button>

                    <Button
                      href="/book-consultation"
                      variant="secondary"
                      size="lg"
                      className="w-full sm:flex-1 justify-center text-sm font-semibold"
                    >
                      <Calendar size={15} />
                      <span>Book Consultation</span>
                    </Button>
                  </div>

                  <div className="flex items-center justify-center gap-2 pt-2 text-xs text-[#71818A]">
                    <ShieldCheck size={14} className="text-[#347F7C]" />
                    <span>Protected under UAE PDPL Federal Decree-Law No. 45 of 2021. Medical confidentiality guaranteed.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* GPS Coordinates & Direction Band — Mist Grey */}
      <section className="bg-[#F2F6F6] text-[#263B42] py-12 border-t border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-base font-serif font-bold text-[#153C46] flex items-center justify-center md:justify-start gap-2">
              <MapPin size={16} className="text-[#347F7C]" />
              <span>FMC Medical Center &mdash; GPS Coordinates</span>
            </p>
            <p className="text-xs text-[#71818A]">
              Latitude: 25.1379751 | Longitude: 55.203172 &bull; 25.1379751, 55.203172 &bull; Umm Suqeim 3, Al Wasl Road, Dubai
            </p>
          </div>
          <a
            href="https://www.google.com/maps?q=25.1379751,55.203172"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#153C46] hover:bg-[#347F7C] text-white text-xs font-semibold px-5 py-2.5 rounded transition-colors shadow-subtle"
          >
            <span>Navigate with Google Maps</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </section>
    </div>
  )
}
