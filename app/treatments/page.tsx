'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ChevronRight,
  Clock,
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

                  {/* Clean Direct Procedure Cards */}
                  <div className="grid grid-cols-1 gap-4">
                    {category.procedures.map((proc, pIdx) => {
                      const procedureHref = `/treatments/${category.slug}/${proc.slug}`

                      return (
                        <div
                          key={proc.id}
                          className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-7 shadow-subtle hover:border-[#A58C6A] transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 group"
                        >
                          <div className="space-y-3 flex-1 min-w-0">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[10px] font-mono text-[#A58C6A] font-semibold uppercase tracking-wider">
                                  Procedure 0{pIdx + 1}
                                </span>
                                {proc.titleFr && (
                                  <>
                                    <span className="text-xs text-[#D9D0C3]">&bull;</span>
                                    <span className="text-xs text-[#77766F] font-serif italic">
                                      {proc.titleFr}
                                    </span>
                                  </>
                                )}
                              </div>
                              <h3 className="font-serif font-medium text-xl sm:text-2xl text-[#222522] group-hover:text-[#A58C6A] transition-colors leading-snug">
                                <Link href={procedureHref} className="hover:underline">
                                  {proc.title}
                                </Link>
                              </h3>
                            </div>

                            <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light line-clamp-2 max-w-3xl">
                              {proc.overview}
                            </p>

                            {/* Key Clinical Specifications */}
                            <div className="flex flex-wrap items-center gap-4 text-xs text-[#222522] pt-1">
                              <div className="flex items-center gap-1.5 text-[11px]">
                                <Stethoscope size={13} className="text-[#A58C6A]" />
                                <span className="font-medium">Addresses:</span>
                                <span className="text-[#77766F] truncate max-w-xs">{proc.addresses}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[11px]">
                                <Clock size={13} className="text-[#A58C6A]" />
                                <span className="font-medium">Recovery:</span>
                                <span className="text-[#77766F] truncate max-w-xs">{proc.recovery}</span>
                              </div>
                            </div>
                          </div>

                          {/* Direct Actions */}
                          <div className="flex flex-row lg:flex-col items-center lg:items-stretch gap-2.5 shrink-0 w-full lg:w-auto pt-3 lg:pt-0 border-t lg:border-t-0 border-[#D9D0C3]">
                            <Link
                              href={procedureHref}
                              className="flex-1 lg:flex-none py-2.5 px-4 rounded-sm bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] text-xs font-semibold text-center uppercase tracking-wider font-mono transition-colors shadow-subtle flex items-center justify-center gap-1.5 whitespace-nowrap"
                            >
                              <span>Procedure Guide &amp; FAQs</span>
                              <ArrowRight size={13} />
                            </Link>
                            <Link
                              href={`/book-consultation?treatment=${encodeURIComponent(proc.title)}`}
                              className="py-2.5 px-4 rounded-sm bg-white hover:bg-[#FAF8F5] text-[#222522] border border-[#D9D0C3] hover:border-[#A58C6A] text-xs font-semibold text-center uppercase tracking-wider font-mono transition-colors whitespace-nowrap"
                            >
                              <span>Book Consultation</span>
                            </Link>
                          </div>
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
