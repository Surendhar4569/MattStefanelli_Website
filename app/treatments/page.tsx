'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  HelpCircle,
  Search,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { TREATMENT_CATEGORY_IMAGES, SITE_IMAGES } from '@/lib/images'
import treatmentsData from '@/data/treatments.json'

export default function TreatmentsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [expandedProcedure, setExpandedProcedure] = useState<string | null>(null)

  // Filter categories and procedures based on search query and category tab
  const filteredCategories = treatmentsData
    .map((cat) => {
      const matchesCategory = selectedCategory === 'all' || cat.slug === selectedCategory
      const filteredProcedures = cat.procedures.filter((proc) => {
        const query = searchQuery.toLowerCase()
        return (
          proc.title.toLowerCase().includes(query) ||
          proc.overview.toLowerCase().includes(query) ||
          proc.addresses.toLowerCase().includes(query)
        )
      })

      return {
        ...cat,
        procedures: filteredProcedures,
        shouldShow: matchesCategory && (searchQuery === '' || filteredProcedures.length > 0),
      }
    })
    .filter((cat) => cat.shouldShow)

  const toggleProcedure = (procId: string) => {
    setExpandedProcedure(expandedProcedure === procId ? null : procId)
  }

  return (
    <div className="w-full flex flex-col bg-white">
      {/* Editorial Page Hero — Mist Grey Background */}
      <section className="bg-[#F2F6F6] text-[#263B42] py-16 md:py-20 border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#71818A]">
            <Link href="/" className="hover:text-[#347F7C] transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-[#153C46] font-semibold">Treatments Catalogue</span>
          </div>

          <div className="space-y-3">
            <Badge variant="primary">Comprehensive Surgical &amp; Treatment Catalogue</Badge>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#153C46] tracking-tight">
              Aesthetic &amp; Reconstructive Treatments
            </h1>
            <p className="text-sm sm:text-base text-[#263B42] max-w-3xl leading-relaxed">
              Explore all 10 clinical disciplines and 48 procedures performed by Dr. Matt Stefanelli
              in Dubai. Every surgical and non-surgical technique is rooted in French aesthetics,
              anatomical mastery, and peer-reviewed safety protocols.
            </p>
          </div>

          {/* Search Box */}
          <div className="pt-2 max-w-md relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71818A]" size={16} />
            <input
              type="text"
              placeholder="Search treatment (e.g. Facelift, BBL, Liposuction, Flap)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E7EEEE] rounded text-base sm:text-xs min-h-[44px] text-[#263B42] placeholder-[#71818A] focus:outline-none focus:border-[#347F7C] transition-colors shadow-subtle"
            />
          </div>
        </div>
      </section>

      {/* Category Filter Tabs — Pure White Background */}
      <section className="sticky top-[56px] sm:top-[68px] z-30 bg-white border-b border-[#E7EEEE] py-3 shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-2 min-w-max">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-1.5 rounded text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#153C46] text-white'
                  : 'bg-[#F2F6F6] text-[#263B42] hover:bg-[#DCEBE9] hover:text-[#153C46] border border-[#E7EEEE]'
              }`}
            >
              All Disciplines (10)
            </button>
            {treatmentsData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-[#153C46] text-white'
                    : 'bg-[#F2F6F6] text-[#263B42] hover:bg-[#DCEBE9] hover:text-[#153C46] border border-[#E7EEEE]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-16 bg-[#F2F6F6] border border-[#E7EEEE] rounded p-8 space-y-3">
              <p className="text-lg font-serif text-[#153C46]">No procedures match your search query.</p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                }}
                className="text-xs font-bold text-[#347F7C] uppercase tracking-wider underline"
              >
                Reset Search
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => {
              const categoryImage = TREATMENT_CATEGORY_IMAGES[category.slug] || SITE_IMAGES.homeHero

              return (
                <div
                  key={category.id}
                  id={category.slug}
                  className="space-y-6 pt-8 border-t border-[#E7EEEE] first:border-t-0"
                >
                  {/* Category Header with Thumbnail */}
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-[#F2F6F6] p-5 sm:p-6 rounded-lg border border-[#E7EEEE]">
                    <div className="flex items-start gap-4">
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded overflow-hidden shrink-0 border border-[#E7EEEE]">
                        <Image
                          src={categoryImage.src}
                          alt={categoryImage.alt}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold text-[#347F7C] uppercase tracking-wider">
                          {category.nameFr}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#153C46]">
                          {category.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#71818A] max-w-2xl">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                      <span className="text-xs text-[#71818A] font-mono font-medium">
                        {category.procedures.length} Procedures
                      </span>
                      <Link
                        href={`/treatments/${category.slug}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white text-[#153C46] text-xs font-semibold hover:bg-[#347F7C] hover:text-white transition-colors border border-[#E7EEEE] shadow-subtle"
                      >
                        <span>Department Page</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>

                  {/* Procedure Accordions */}
                  <div className="space-y-3">
                    {category.procedures.map((proc) => {
                      const isExpanded = expandedProcedure === proc.id

                      return (
                        <div
                          key={proc.id}
                          className={`bg-white border transition-all duration-200 rounded-lg ${
                            isExpanded
                              ? 'border-[#347F7C] shadow-corporate'
                              : 'border-[#E7EEEE] hover:border-[#347F7C]/50'
                          }`}
                        >
                          {/* Procedure Summary Bar */}
                          <div
                            onClick={() => toggleProcedure(proc.id)}
                            className="p-5 sm:p-6 cursor-pointer flex items-center justify-between gap-4 select-none"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-serif font-bold text-base sm:text-lg text-[#153C46]">
                                  {proc.title}
                                </h3>
                                <span className="text-xs text-[#347F7C] italic hidden sm:inline font-serif">
                                  ({proc.titleFr})
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-[#71818A] line-clamp-2">
                                {proc.overview}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <Link
                                href={`/treatments/${category.slug}/${proc.slug}`}
                                onClick={(e) => e.stopPropagation()}
                                className="text-xs font-semibold text-[#347F7C] hover:underline hidden md:inline-flex items-center gap-1"
                              >
                                <span>Guide &amp; FAQs</span>
                                <ArrowRight size={12} />
                              </Link>
                              <div className="text-[#153C46]">
                                {isExpanded ? <ChevronUp size={18} className="text-[#347F7C]" /> : <ChevronDown size={18} />}
                              </div>
                            </div>
                          </div>

                          {/* Detailed Procedure Drawer */}
                          {isExpanded && (
                            <div className="px-5 pb-6 sm:px-6 sm:pb-8 pt-2 border-t border-[#E7EEEE] bg-[#F2F6F6]/50 space-y-6 animate-in fade-in duration-200">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 text-xs sm:text-sm text-[#263B42]">
                                <div className="space-y-2 bg-white p-4 rounded border border-[#E7EEEE] shadow-subtle">
                                  <p className="font-bold text-[#153C46] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                                    <Stethoscope size={13} className="text-[#347F7C]" />
                                    What This Procedure Addresses
                                  </p>
                                  <p className="text-[#71818A] leading-relaxed">
                                    {proc.addresses}
                                  </p>
                                </div>

                                <div className="space-y-2 bg-white p-4 rounded border border-[#E7EEEE] shadow-subtle">
                                  <p className="font-bold text-[#153C46] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                                    <Sparkles size={13} className="text-[#347F7C]" />
                                    Candidate Suitability
                                  </p>
                                  <p className="text-[#71818A] leading-relaxed">{proc.candidate}</p>
                                </div>

                                <div className="space-y-2 bg-white p-4 rounded border border-[#E7EEEE] shadow-subtle">
                                  <p className="font-bold text-[#153C46] uppercase tracking-wider text-[11px]">
                                    Consultation &amp; Surgical Process
                                  </p>
                                  <p className="text-[#71818A] leading-relaxed">
                                    {proc.consultationProcess}
                                  </p>
                                </div>

                                <div className="space-y-2 bg-white p-4 rounded border border-[#E7EEEE] shadow-subtle">
                                  <p className="font-bold text-[#153C46] uppercase tracking-wider text-[11px]">
                                    Recovery &amp; Downtime
                                  </p>
                                  <p className="text-[#71818A] leading-relaxed">{proc.recovery}</p>
                                </div>
                              </div>

                              {/* Surgical Risks & Safety Notice */}
                              <div className="bg-white border border-[#E7EEEE] p-4 rounded text-xs text-[#263B42] space-y-1">
                                <p className="font-bold flex items-center gap-1.5 text-[#153C46] uppercase tracking-wider text-[11px]">
                                  <ShieldAlert size={13} className="text-[#347F7C]" />
                                  Potential Surgical Risks &amp; Complications (Clinical Disclosure)
                                </p>
                                <p className="leading-relaxed text-[#71818A]">{proc.risks}</p>
                              </div>

                              {/* Procedure FAQs */}
                              {proc.faq && proc.faq.length > 0 && (
                                <div className="space-y-2.5 pt-1">
                                  <p className="font-serif font-bold text-[#153C46] text-xs uppercase tracking-wider">
                                    Frequently Asked Questions
                                  </p>
                                  <div className="space-y-2">
                                    {proc.faq.map((item, fIdx) => (
                                      <div
                                        key={fIdx}
                                        className="p-3.5 bg-white border border-[#E7EEEE] rounded text-xs space-y-1 shadow-subtle"
                                      >
                                        <p className="font-bold text-[#153C46]">{item.q}</p>
                                        <p className="text-[#71818A] leading-relaxed">{item.a}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Actions & Links */}
                              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7EEEE]">
                                <div className="flex flex-wrap items-center gap-3">
                                  <Button
                                    href={`/treatments/${category.slug}/${proc.slug}`}
                                    variant="primary"
                                    size="sm"
                                  >
                                    <span>Dedicated Guide &amp; Details</span>
                                    <ArrowRight size={13} />
                                  </Button>
                                  <Button
                                    href={`/book-consultation?treatment=${encodeURIComponent(proc.title)}`}
                                    variant="secondary"
                                    size="sm"
                                  >
                                    Book Consultation
                                  </Button>
                                  <Button
                                    href={buildWhatsAppUrl({ procedureName: proc.title })}
                                    variant="outline"
                                    size="sm"
                                    external
                                  >
                                    <WhatsAppIcon size={14} color="#25D366" />
                                    <span>WhatsApp</span>
                                  </Button>
                                </div>

                                <p className="text-[11px] text-[#71818A] italic">
                                  * Individual results depend on patient anatomical suitability.
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </section>

      {/* Global Medical Disclaimer Banner */}
      <section className="bg-[#F2F6F6] text-[#263B42] py-10 border-t border-[#E7EEEE] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-1.5 text-[#71818A] leading-relaxed">
          <p className="font-semibold text-[#153C46]">Doctor-Approved Medical Information Note:</p>
          <p>
            The surgical descriptions, recovery indications, and risk statements provided above are
            provisional clinical summaries designed for patient educational orientation. A
            face-to-face or video consultation with Dr. Matt Stefanelli is required to formulate an
            accurate surgical treatment plan tailored to your medical history and anatomical
            proportions.
          </p>
        </div>
      </section>
    </div>
  )
}
