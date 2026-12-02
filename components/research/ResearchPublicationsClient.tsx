'use client'

import React, { useState } from 'react'
import { Check, Copy, ExternalLink, Search } from 'lucide-react'
import publicationsData from '@/data/publications.json'

export const ResearchPublicationsClient: React.FC = () => {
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
    'Surgical Innovation & Navigation',
    'Facial Dermatology & Tissue Health',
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
    <>
      <section className="py-4 bg-white border-b border-[#D9D0C3] sticky top-[68px] z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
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

          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77766F]" size={14} />
            <input
              type="text"
              placeholder="Filter by title, author, journal, PMID..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm text-xs text-[#222522] placeholder-[#77766F] focus:outline-none focus:border-[#A58C6A] focus:bg-white transition-colors"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F4F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-[#77766F] font-mono">
            <p>
              Showing <strong className="text-[#222522]">{filteredPublications.length}</strong> of 14 peer-reviewed articles
            </p>
            <p className="hidden sm:block">Indexed under Beustes-Stefanelli M / Stefanelli M</p>
          </div>

          <div className="space-y-5">
            {filteredPublications.map((pub) => (
              <article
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
                      title="Copy Citation"
                    >
                      {copiedId === pub.id ? <Check size={13} className="text-[#A58C6A]" /> : <Copy size={13} />}
                      <span>{copiedId === pub.id ? 'Copied' : 'Copy Citation'}</span>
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
                    Scientific Scope &amp; Relevance
                  </p>
                  <p className="text-[#77766F] leading-relaxed font-light">{pub.doctorAffiliationNote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
