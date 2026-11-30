'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Filter,
  Microscope,
  Search,
  Share2,
  ShieldCheck,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SITE_IMAGES } from '@/lib/images'
import publicationsData from '@/data/publications.json'

export default function PublicationsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [searchFilter, setSearchFilter] = useState<string>('')

  const categories = [
    'ALL',
    'Body Contouring & Liposculpture',
    'Facial Anatomy & Minimally Invasive',
    'Facial Reconstructive Surgery',
    'Patient Safety & Infection Control',
    'Extremity & Reconstructive Surgery',
  ]

  const filteredPublications = publicationsData.filter((pub) => {
    const matchesCategory = selectedCategory === 'ALL' || pub.category === selectedCategory
    const query = searchFilter.toLowerCase()
    const matchesSearch =
      query === '' ||
      pub.title.toLowerCase().includes(query) ||
      pub.journal.toLowerCase().includes(query) ||
      pub.pmid.includes(query) ||
      pub.authors.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  const copyCitation = (pub: (typeof publicationsData)[0]) => {
    const citation = `${pub.authors} "${pub.title}." ${pub.journal}, ${pub.volume || pub.year}. PMID: ${pub.pmid}.`
    navigator.clipboard.writeText(citation)
    setCopiedId(pub.id)
    setTimeout(() => setCopiedId(null), 3000)
  }

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      {/* Editorial Page Hero — Warm Ivory Canvas with Local Research Photo */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#77766F] font-medium font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">Home</Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">Research &amp; Publications</span>
              </div>

              <div className="space-y-3">
                <Badge variant="accent">Peer-Reviewed Scientific Bibliography</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Research &amp; Publications
                </h1>
                <p className="text-sm sm:text-base text-[#222522] max-w-2xl leading-relaxed font-light">
                  All 14 peer-reviewed scientific publications authored and co-authored by Dr. Matt
                  Stefanelli (indexed on PubMed as <em className="text-[#222522] font-medium">Matthieu Beustes-Stefanelli</em>). Encompassing
                  landmark studies in dynamic definition liposculpture, reconstructive flaps (MNT &amp; PHAT),
                  and the definitive 2026 GRAFT Score safety system.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/?term=Beustes-Stefanelli+M"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] px-5 py-3 rounded-sm text-xs font-semibold tracking-wider uppercase transition-colors shadow-subtle font-sans"
                >
                  <ExternalLink size={13} />
                  <span>Verify All Papers on PubMed</span>
                </a>
                <span className="text-xs text-[#77766F] font-mono">
                  NCBI Query: term=Beustes-Stefanelli+M
                </span>
              </div>
            </div>

            {/* Scientific Research Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-subtle group">
                <Image
                  src={SITE_IMAGES.research.src}
                  alt={SITE_IMAGES.research.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/90 px-2.5 py-1 rounded-sm border border-[#D9D0C3]/30">
                    PubMed Indexed
                  </span>
                  <p className="text-base font-serif font-normal mt-1.5 text-white">
                    14 Peer-Reviewed Publications
                  </p>
                  <p className="text-[11px] text-[#D9D0C3] font-light">
                    International Plastic &amp; Reconstructive Surgery Journals
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Filter and Search Bar — Sticky Header */}
      <section className="py-4 bg-white border-b border-[#D9D0C3] sticky top-[68px] z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-sm text-[11px] font-mono font-medium tracking-wider uppercase transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#222522] text-[#F4F0E8]'
                    : 'bg-[#FAF8F5] text-[#222522] hover:bg-[#F4F0E8] hover:text-[#A58C6A] border border-[#D9D0C3]'
                }`}
              >
                {cat === 'ALL' ? 'All Publications (14)' : cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77766F]" size={14} />
            <input
              type="text"
              placeholder="Search paper, author, PMID..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522] placeholder-[#77766F] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Publications List — Warm Ivory Background */}
      <section className="py-16 bg-[#F4F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-[#77766F] font-mono">
            <p>
              Showing <strong className="text-[#222522]">{filteredPublications.length}</strong> of 14 scientific papers
            </p>
            <p className="hidden sm:block">PMID links direct to official NCBI / NLM servers</p>
          </div>

          <div className="space-y-5">
            {filteredPublications.map((pub) => (
              <div
                key={pub.id}
                className="bg-white border border-[#D9D0C3] p-7 sm:p-8 rounded-sm shadow-subtle hover:border-[#A58C6A] transition-all space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9D0C3]/60 pb-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#A58C6A] bg-[#FAF8F5] px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                      PMID: {pub.pmid}
                    </span>
                    <span className="text-xs font-mono text-[#77766F] bg-[#FAF8F5] px-2.5 py-1 rounded-sm border border-[#D9D0C3]">
                      {pub.year}
                    </span>
                    <span className="text-xs text-[#77766F] font-medium hidden md:inline font-mono">
                      {pub.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <button
                      onClick={() => copyCitation(pub)}
                      className="inline-flex items-center gap-1.5 text-[#77766F] hover:text-[#222522] px-3 py-1.5 rounded-sm border border-[#D9D0C3] hover:border-[#A58C6A] transition-colors bg-white font-mono"
                      title="Copy APA Citation"
                    >
                      {copiedId === pub.id ? <Check size={13} className="text-[#A58C6A]" /> : <Copy size={13} />}
                      <span>{copiedId === pub.id ? 'Copied!' : 'Copy Citation'}</span>
                    </button>

                    <a
                      href={pub.pubmedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#222522] hover:text-[#A58C6A] font-semibold px-3 py-1.5 rounded-sm bg-[#FAF8F5] border border-[#D9D0C3] hover:border-[#A58C6A] transition-colors font-mono"
                    >
                      <span>PubMed</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] leading-snug">
                    {pub.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#222522] font-light">
                    <strong className="font-semibold text-[#222522]">Authors:</strong> {pub.authors}
                  </p>
                  <p className="text-xs text-[#77766F] font-mono">
                    <em>{pub.journal}</em>
                    {pub.volume ? ` • ${pub.volume}` : ''}
                  </p>
                </div>

                <div className="bg-[#FAF8F5] p-5 rounded-sm text-xs text-[#222522] space-y-1.5 border border-[#D9D0C3]">
                  <p className="font-semibold text-[#A58C6A] uppercase tracking-wider text-[11px] font-mono">
                    Clinical &amp; Anatomical Significance:
                  </p>
                  <p className="text-[#77766F] leading-relaxed font-light">{pub.doctorAffiliationNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
