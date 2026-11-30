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
    <div className="w-full flex flex-col bg-[#F4F0E8] text-[#222522]">
      {/* Editorial Page Hero — Warm Ivory Background */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-24 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-2 text-xs text-[#77766F]">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-[#222522] font-semibold">Treatments Catalogue</span>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
              Clinical Specializations &bull; Dubai
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight">
              Aesthetic &amp; Reconstructive Repertoire
            </h1>
            <p className="text-sm sm:text-base text-[#77766F] max-w-3xl leading-relaxed font-light">
              Explore all 10 clinical disciplines and 48 procedures performed by Dr. Matt Stefanelli
              in Dubai. Every surgical and non-surgical technique is rooted in French aesthetics,
              anatomical mastery, and peer-reviewed safety protocols.
            </p>
          </div>

          {/* Search Box */}
          <div className="pt-2 max-w-md relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77766F]" size={16} />
            <input
              type="text"
              placeholder="Search treatment (e.g. Facelift, BBL, Liposuction, Flap)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D9D0C3] rounded-sm text-base sm:text-xs min-h-[44px] text-[#222522] placeholder-[#77766F] focus:outline-none focus:border-[#A58C6A] transition-colors shadow-subtle"
            />
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="sticky top-[56px] sm:top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-[#D9D0C3] py-3 shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-2 min-w-max">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-1.5 rounded-sm text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#222522] text-[#F4F0E8] border border-[#222522]'
                  : 'bg-[#F4F0E8] text-[#222522] hover:bg-white hover:text-[#A58C6A] border border-[#D9D0C3]'
              }`}
            >
              All Disciplines (10)
            </button>
            {treatmentsData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded-sm text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-[#222522] text-[#F4F0E8] border border-[#222522]'
                    : 'bg-[#F4F0E8] text-[#222522] hover:bg-white hover:text-[#A58C6A] border border-[#D9D0C3]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 md:py-24 bg-[#F4F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-16 bg-white border border-[#D9D0C3] rounded-sm p-8 space-y-3">
              <p className="text-lg font-serif text-[#222522]">No procedures match your search query.</p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                }}
                className="text-xs font-bold text-[#A58C6A] uppercase tracking-wider underline"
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
                  className="space-y-6 pt-8 border-t border-[#D9D0C3] first:border-t-0"
                >
                  {/* Category Header with Thumbnail */}
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-white p-6 sm:p-7 rounded-sm border border-[#D9D0C3] shadow-subtle">
                    <div className="flex items-start gap-5">
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-sm overflow-hidden shrink-0 border border-[#D9D0C3]">
                        <Image
                          src={categoryImage.src}
                          alt={categoryImage.alt}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-[#A58C6A]">
                          {category.nameFr}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                          {category.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#77766F] max-w-2xl font-light">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                      <span className="text-xs text-[#77766F] font-mono font-medium">
                        {category.procedures.length} Procedures
                      </span>
                      <Link
                        href={`/treatments/${category.slug}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-[#222522] text-[#F4F0E8] text-xs font-semibold hover:bg-[#A58C6A] hover:text-white transition-colors border border-[#222522] shadow-subtle"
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
                          className={`bg-white border transition-all duration-200 rounded-sm ${
                            isExpanded
                              ? 'border-[#A58C6A] shadow-card'
                              : 'border-[#D9D0C3] hover:border-[#A58C6A]/70'
                          }`}
                        >
                          {/* Procedure Summary Bar */}
                          <div
                            onClick={() => toggleProcedure(proc.id)}
                            className="p-5 sm:p-6 cursor-pointer flex items-center justify-between gap-4 select-none"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-serif font-medium text-base sm:text-lg text-[#222522]">
                                  {proc.title}
                                </h3>
                                <span className="text-xs text-[#A58C6A] italic hidden sm:inline font-serif">
                                  ({proc.titleFr})
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-[#77766F] line-clamp-2 font-light">
                                {proc.overview}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <Link
                                href={`/treatments/${category.slug}/${proc.slug}`}
                                onClick={(e) => e.stopPropagation()}
                                className="text-xs font-semibold text-[#A58C6A] hover:underline hidden md:inline-flex items-center gap-1"
                              >
                                <span>Guide &amp; FAQs</span>
                                <ArrowRight size={12} />
                              </Link>
                              <div className="text-[#222522]">
                                {isExpanded ? <ChevronUp size={18} className="text-[#A58C6A]" /> : <ChevronDown size={18} />}
                              </div>
                            </div>
                          </div>

                          {/* Detailed Procedure Drawer */}
                          {isExpanded && (
                            <div className="px-5 pb-6 sm:px-6 sm:pb-8 pt-2 border-t border-[#D9D0C3] bg-[#FAF8F5] space-y-6 animate-in fade-in duration-200">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 text-xs sm:text-sm text-[#222522]">
                                <div className="space-y-2 bg-white p-4 rounded-sm border border-[#D9D0C3] shadow-subtle">
                                  <p className="font-semibold text-[#222522] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                                    <Stethoscope size={13} className="text-[#A58C6A]" />
                                    What This Procedure Addresses
                                  </p>
                                  <p className="text-[#77766F] leading-relaxed">
                                    {proc.addresses}
                                  </p>
                                </div>

                                <div className="space-y-2 bg-white p-4 rounded-sm border border-[#D9D0C3] shadow-subtle">
                                  <p className="font-semibold text-[#222522] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                                    <Sparkles size={13} className="text-[#A58C6A]" />
                                    Candidate Suitability
                                  </p>
                                  <p className="text-[#77766F] leading-relaxed">{proc.candidate}</p>
                                </div>

                                <div className="space-y-2 bg-white p-4 rounded-sm border border-[#D9D0C3] shadow-subtle">
                                  <p className="font-semibold text-[#222522] uppercase tracking-wider text-[11px]">
                                    Consultation &amp; Surgical Process
                                  </p>
                                  <p className="text-[#77766F] leading-relaxed">
                                    {proc.consultationProcess}
                                  </p>
                                </div>

                                <div className="space-y-2 bg-white p-4 rounded-sm border border-[#D9D0C3] shadow-subtle">
                                  <p className="font-semibold text-[#222522] uppercase tracking-wider text-[11px]">
                                    Recovery &amp; Downtime
                                  </p>
                                  <p className="text-[#77766F] leading-relaxed">{proc.recovery}</p>
                                </div>
                              </div>

                              {/* Surgical Risks & Safety Notice */}
                              <div className="bg-white border border-[#D9D0C3] p-4 rounded-sm text-xs text-[#222522] space-y-1">
                                <p className="font-semibold flex items-center gap-1.5 text-[#222522] uppercase tracking-wider text-[11px]">
                                  <ShieldAlert size={13} className="text-[#A58C6A]" />
                                  Potential Surgical Risks &amp; Complications (Clinical Disclosure)
                                </p>
                                <p className="leading-relaxed text-[#77766F]">{proc.risks}</p>
                              </div>

                              {/* Procedure FAQs */}
                              {proc.faq && proc.faq.length > 0 && (
                                <div className="space-y-2.5 pt-1">
                                  <p className="font-serif font-medium text-[#222522] text-sm uppercase tracking-wider">
                                    Frequently Asked Questions
                                  </p>
                                  <div className="space-y-2">
                                    {proc.faq.map((item, fIdx) => (
                                      <div
                                        key={fIdx}
                                        className="p-3.5 bg-white border border-[#D9D0C3] rounded-sm text-xs space-y-1 shadow-subtle"
                                      >
                                        <p className="font-medium text-[#222522]">{item.q}</p>
                                        <p className="text-[#77766F] leading-relaxed font-light">{item.a}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Actions & Links */}
                              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#D9D0C3]">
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
                                    <WhatsAppIcon size={14} color="#A58C6A" />
                                    <span>WhatsApp</span>
                                  </Button>
                                </div>

                                <p className="text-[11px] text-[#77766F] italic">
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
      <section className="bg-white text-[#222522] py-10 border-t border-[#D9D0C3] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-1.5 text-[#77766F] leading-relaxed">
          <p className="font-semibold text-[#222522]">Doctor-Approved Medical Information Note:</p>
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
