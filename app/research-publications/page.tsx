import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { ChevronRight, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { SITE_IMAGES } from '@/lib/images'
import { SITE_URL, generateBreadcrumbSchema } from '@/lib/seo'
import { ResearchPublicationsClient } from '@/components/research/ResearchPublicationsClient'

export const metadata: Metadata = {
  title: 'Research & 14 Scientific Publications | Dr. Matt Stefanelli',
  description:
    'Peer-reviewed plastic and reconstructive surgery papers (2005–2026) co-authored by Dr. Matt Stefanelli, including MNT, PHAT flaps, and GRAFT Score.',
  alternates: {
    canonical: `${SITE_URL}/research-publications`,
    languages: {
      'en-AE': `${SITE_URL}/research-publications`,
      'fr-FR': `${SITE_URL}/research-publications?lang=fr`,
    },
  },
}

export default function ResearchPublicationsPage() {
  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Research & Publications', url: '/research-publications' },
  ])

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-20 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#77766F] font-medium font-sans">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">
                  Home
                </Link>
                <ChevronRight size={12} className="text-[#A58C6A]" />
                <span className="text-[#222522] font-semibold">Research &amp; Publications</span>
              </nav>

              <div className="space-y-3">
                <Badge variant="accent">Peer-Reviewed Bibliography (2005&ndash;2026)</Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight leading-[1.08]">
                  Scientific Research &amp; Publications
                </h1>
                <p className="text-sm sm:text-base text-[#222522] max-w-2xl leading-relaxed font-light">
                  Peer-reviewed publication reflects an ongoing commitment to examining surgical anatomy,
                  comparing clinical series honestly, and scrutinizing patient-safety boundaries. Below are
                  all 14 scientific articles published between 2005 and 2026 under{' '}
                  <em className="font-medium text-[#222522]">Beustes-Stefanelli M</em> and{' '}
                  <em className="font-medium text-[#222522]">Stefanelli M</em>.
                </p>
                <p className="text-xs sm:text-sm text-[#77766F] max-w-2xl leading-relaxed font-light">
                  Spanning early extremity reconstruction in France, original single-stage nasal and ear flaps
                  (MNT and PHAT) in <em>Annals of Plastic Surgery</em>, dynamic definition fat-grafting series,
                  ultrasound-guided jawline work, infection prophylaxis studies, and the 2026 GRAFT Score risk
                  assessment paper, each record links directly to its PubMed entry.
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
                  <span>Search Author on PubMed</span>
                </a>
                <span className="text-xs text-[#77766F] font-mono">
                  PubMed / NCBI Registry
                </span>
              </div>
            </div>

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
                    Clinical Literature
                  </span>
                  <p className="text-base font-serif font-normal mt-1.5 text-white">
                    14 Indexed Scientific Publications
                  </p>
                  <p className="text-[11px] text-[#D9D0C3] font-light">
                    Reconstructive Surgery, Facial Anatomy &amp; Fat Transfer Safety
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ResearchPublicationsClient />
    </div>
  )
}
