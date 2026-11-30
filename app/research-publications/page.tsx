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
    <div className="w-full flex flex-col bg-white">
      {/* Editorial Page Hero — Mist Grey Background with Local Research Photo */}
      <section className="bg-[#F2F6F6] text-[#263B42] py-16 md:py-20 border-b border-[#E7EEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#71818A] font-medium">
                <Link href="/" className="hover:text-[#347F7C] transition-colors">Home</Link>
                <ChevronRight size={12} />
                <span className="text-[#153C46] font-semibold">Research &amp; Publications</span>
              </div>

              <div className="space-y-3">
                <Badge variant="primary">Peer-Reviewed Scientific Bibliography</Badge>
                <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#153C46] tracking-tight">
                  Research &amp; Publications
                </h1>
                <p className="text-sm sm:text-base text-[#263B42] max-w-2xl leading-relaxed">
                  All 14 peer-reviewed scientific publications authored and co-authored by Dr. Matt
                  Stefanelli (indexed on PubMed as <em>Matthieu Beustes-Stefanelli</em>). Encompassing
                  landmark studies in dynamic definition liposculpture, reconstructive flaps (MNT &amp; PHAT),
                  and the definitive 2026 GRAFT Score safety system.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/?term=Beustes-Stefanelli+M"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#153C46] hover:bg-[#347F7C] text-white px-5 py-2.5 rounded text-xs font-semibold tracking-wider uppercase transition-colors shadow-subtle"
                >
                  <ExternalLink size={13} />
                  <span>Verify All Papers on PubMed</span>
                </a>
                <span className="text-xs text-[#71818A] font-mono">
                  NCBI Query: term=Beustes-Stefanelli+M
                </span>
              </div>
            </div>

            {/* Scientific Research Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#E7EEEE] shadow-corporate group">
                <Image
                  src={SITE_IMAGES.research.src}
                  alt={SITE_IMAGES.research.alt}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#153C46]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#DCEBE9] bg-[#153C46]/80 px-2 py-0.5 rounded">
                    PubMed Indexed
                  </span>
                  <p className="text-sm font-serif font-bold mt-1 text-white">
                    14 Peer-Reviewed Publications
                  </p>
                  <p className="text-[11px] text-[#E7EEEE]">
                    International Plastic &amp; Reconstructive Surgery Journals
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Filter and Search Bar — Pure White Background */}
      <section className="py-5 bg-white border-b border-[#E7EEEE] sticky top-[68px] z-20 shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#153C46] text-white'
                    : 'bg-[#F2F6F6] text-[#263B42] hover:bg-[#DCEBE9] hover:text-[#153C46] border border-[#E7EEEE]'
                }`}
              >
                {cat === 'ALL' ? 'All Publications (14)' : cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#71818A]" size={15} />
            <input
              type="text"
              placeholder="Search paper, author, PMID..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-[#E7EEEE] rounded text-xs text-[#263B42] placeholder-[#71818A] focus:outline-none focus:border-[#347F7C] shadow-subtle"
            />
          </div>
        </div>
      </section>

      {/* Publications List — Mist Grey Background */}
      <section className="py-16 bg-[#F2F6F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-[#71818A]">
            <p>
              Showing <strong>{filteredPublications.length}</strong> of 14 scientific papers
            </p>
            <p className="hidden sm:block">PMID links direct to official NCBI / NLM servers</p>
          </div>

          <div className="space-y-4">
            {filteredPublications.map((pub) => (
              <div
                key={pub.id}
                className="bg-white border border-[#E7EEEE] p-6 rounded-lg shadow-subtle hover:border-[#347F7C]/50 transition-all space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7EEEE] pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#153C46] bg-[#DCEBE9] px-2.5 py-0.5 rounded">
                      PMID: {pub.pmid}
                    </span>
                    <span className="text-xs font-mono text-[#71818A] bg-[#F2F6F6] px-2.5 py-0.5 rounded border border-[#E7EEEE]">
                      {pub.year}
                    </span>
                    <span className="text-xs text-[#347F7C] font-medium hidden md:inline">
                      {pub.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <button
                      onClick={() => copyCitation(pub)}
                      className="inline-flex items-center gap-1.5 text-[#71818A] hover:text-[#347F7C] px-3 py-1 rounded border border-[#E7EEEE] hover:border-[#347F7C] transition-colors"
                      title="Copy APA Citation"
                    >
                      <Copy size={13} />
                      <span>{copiedId === pub.id ? 'Copied!' : 'Copy Citation'}</span>
                    </button>

                    <a
                      href={pub.pubmedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#153C46] hover:text-[#347F7C] font-semibold px-3 py-1 rounded bg-[#DCEBE9] transition-colors"
                    >
                      <span>PubMed</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-base sm:text-lg font-serif font-bold text-[#153C46] leading-snug">
                    {pub.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#263B42]">
                    <strong>Authors:</strong> {pub.authors}
                  </p>
                  <p className="text-xs text-[#71818A] font-mono">
                    <em>{pub.journal}</em>
                    {pub.volume ? ` • ${pub.volume}` : ''}
                  </p>
                </div>

                <div className="bg-[#F2F6F6] p-4 rounded text-xs text-[#263B42] space-y-1 border border-[#E7EEEE]">
                  <p className="font-semibold text-[#153C46] uppercase tracking-wider text-[11px]">
                    Clinical &amp; Anatomical Significance:
                  </p>
                  <p className="text-[#71818A] leading-relaxed">{pub.doctorAffiliationNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
