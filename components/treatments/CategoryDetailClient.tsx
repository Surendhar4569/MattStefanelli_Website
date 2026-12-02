'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, ArrowRight, Layers, ShieldCheck, MessageSquare } from 'lucide-react'
import { useLanguage } from '@/components/providers/LanguageProvider'
import type { LocalImageAsset } from '@/lib/images'
import type { ProcedureVisualAsset } from '@/lib/procedure-images'
import type { CategoryEditorialContent } from '@/data/treatment-editorial'
import type { CategoryDeepDiveContent } from '@/data/treatment-category-depth'

interface ProcedureSummary {
  id: string
  title: string
  titleFr?: string
  slug: string
  overview: string
  overviewFr?: string
}

interface CategorySummary {
  id: string
  name: string
  nameFr?: string
  slug: string
  description: string
  descriptionFr?: string
  procedures: ProcedureSummary[]
}

interface OtherCategorySummary {
  id: string
  slug: string
  name: string
  nameFr?: string
  procedureCount: number
}

interface CategoryDetailClientProps {
  category: CategorySummary
  categoryImage: LocalImageAsset
  editorial: CategoryEditorialContent | null
  deepDive: CategoryDeepDiveContent | null
  procedureVisuals: Record<string, ProcedureVisualAsset>
  otherCategories: OtherCategorySummary[]
}

function getConciseExcerpt(overview: string, procedureCount: number): string {
  const sentences = overview.match(/[^.!?]+[.!?]+/g)
  if (!sentences || sentences.length === 0) {
    return overview.slice(0, 145) + '...'
  }
  const firstSentence = sentences[0].trim()
  if (procedureCount <= 4 && sentences.length > 1) {
    const combined = `${firstSentence} ${sentences[1].trim()}`
    if (combined.length <= 210) return combined
  }
  if (firstSentence.length > 155) {
    return firstSentence.slice(0, 152).replace(/\s+\S*$/, '') + '...'
  }
  return firstSentence
}

export function CategoryDetailClient({
  category,
  categoryImage,
  editorial,
  deepDive,
  procedureVisuals,
  otherCategories,
}: CategoryDetailClientProps) {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'

  const catName = isFr && category.nameFr ? category.nameFr : category.name
  const secondaryCatName = isFr ? category.name : category.nameFr
  const heroIntro = editorial
    ? isFr
      ? editorial.introParagraphFr
      : editorial.introParagraph
    : isFr && category.descriptionFr
      ? category.descriptionFr
      : category.description

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* 1. HERO & BREADCRUMB */}
      <section className="relative bg-[#F4F0E8] border-b border-[#D9D0C3] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center flex-wrap gap-1.5 text-xs font-mono text-[#77766F] uppercase tracking-wider"
              >
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">
                  {isFr ? 'Accueil' : 'Home'}
                </Link>
                <ChevronRight size={12} />
                <Link href="/treatments" className="hover:text-[#A58C6A] transition-colors">
                  {isFr ? 'Traitements' : 'Treatments'}
                </Link>
                <ChevronRight size={12} />
                <span className="text-[#222522] font-semibold">{catName}</span>
              </nav>

              <div className="space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold px-2.5 py-0.5 rounded-sm bg-[#222522] text-[#F4F0E8]">
                    {isFr ? 'Discipline Clinique' : 'Clinical Discipline'}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-sm bg-white text-[#A58C6A] border border-[#D9D0C3]">
                    {category.procedures.length}{' '}
                    {isFr
                      ? category.procedures.length === 1
                        ? 'Intervention'
                        : 'Interventions'
                      : category.procedures.length === 1
                        ? 'Procedure'
                        : 'Procedures'}
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight">
                  {catName}
                </h1>

                {secondaryCatName && (
                  <p className="text-sm font-serif italic text-[#77766F]">{secondaryCatName}</p>
                )}

                <p className="text-sm sm:text-base text-[#222522] leading-relaxed max-w-2xl font-light">
                  {heroIntro}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] lg:aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-card bg-white">
                <Image
                  src={categoryImage.src}
                  alt={categoryImage.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/55 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/85 px-2 py-0.5 rounded-sm border border-[#D9D0C3]/30">
                    {isFr ? 'Cadre Clinique Spécialisé' : 'Clinical Focus'}
                  </span>
                  <p className="text-xs font-serif font-medium mt-1 text-[#F4F0E8]">
                    {catName} &bull; Dr. Matt Stefanelli
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL ANATOMICAL & CLINICAL OVERVIEW */}
      {editorial && (
        <section className="py-14 md:py-20 bg-white border-b border-[#D9D0C3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {editorial.sections.map((section, idx) => (
                <article
                  key={idx}
                  className="bg-[#FAF8F5] border border-[#D9D0C3] rounded-sm p-6 sm:p-7 space-y-3"
                >
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                    0{idx + 1}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#222522] leading-snug">
                    {isFr ? section.headingFr : section.heading}
                  </h2>
                  <div className="w-10 h-0.5 bg-[#A58C6A]" />
                  <div className="space-y-3 text-xs sm:text-sm text-[#222522]/85 leading-relaxed font-light">
                    {(isFr ? section.paragraphsFr : section.paragraphs).map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="bg-[#F4F0E8] border-l-2 border-[#A58C6A] p-6 rounded-sm max-w-4xl">
              <p className="text-xs sm:text-sm text-[#222522] leading-relaxed font-light">
                {isFr ? editorial.closingParagraphFr : editorial.closingParagraph}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 2B. ANATOMICAL ARCHITECTURE & PROCEDURE DIFFERENTIATION */}
      {deepDive && (
        <section className="py-14 md:py-20 bg-[#FAF8F5] border-b border-[#D9D0C3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                    {isFr ? 'Repères Anatomiques Clés' : 'Anatomical Foundation'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                    {isFr ? deepDive.anatomicalTitleFr : deepDive.anatomicalTitle}
                  </h2>
                </div>

                <div className="space-y-4">
                  {deepDive.anatomicalPillars.map((pillar, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-[#D9D0C3] rounded-sm p-5 space-y-2"
                    >
                      <div className="flex items-center gap-2 text-[#222522]">
                        <Layers size={14} className="text-[#A58C6A] shrink-0" />
                        <h3 className="text-base sm:text-lg font-serif font-medium">
                          {isFr ? pillar.structureFr : pillar.structure}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                        {isFr ? pillar.clinicalRelevanceFr : pillar.clinicalRelevance}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-subtle">
                  <div className="relative aspect-[4/3] bg-[#F4F0E8]">
                    <Image
                      src={deepDive.plateSrc}
                      alt={isFr ? deepDive.plateCaptionFr : deepDive.plateCaption}
                      fill
                      unoptimized={deepDive.plateSrc.endsWith('.svg')}
                      className={deepDive.plateSrc.endsWith('.svg') ? 'object-contain p-1' : 'object-cover'}
                      sizes="(max-width: 1024px) 100vw, 460px"
                    />
                  </div>
                  <div className="p-4 border-t border-[#D9D0C3]">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#A58C6A]">
                      {isFr ? 'Schéma Clinique de Référence' : 'Clinical Anatomical Reference'}
                    </p>
                    <p className="text-xs text-[#222522]/85 mt-1 font-light">
                      {isFr ? deepDive.plateCaptionFr : deepDive.plateCaption}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
              <div className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-7 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                  {isFr ? 'Orientation Thérapeutique' : 'Clinical Indication'}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-[#222522]">
                  {isFr ? deepDive.selectionHeadingFr : deepDive.selectionHeading}
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-[#222522]/85 leading-relaxed font-light">
                  {(isFr ? deepDive.selectionParagraphsFr : deepDive.selectionParagraphs).map(
                    (p, i) => (
                      <p key={i}>{p}</p>
                    )
                  )}
                </div>
              </div>

              <div className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-[#A58C6A]" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
                    {isFr ? 'Suivi & Convalescence' : 'Aftercare Principles'}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-[#222522]">
                  {isFr ? deepDive.recoveryHeadingFr : deepDive.recoveryHeading}
                </h3>
                <div className="space-y-3 text-xs sm:text-sm text-[#222522]/85 leading-relaxed font-light">
                  {(isFr ? deepDive.recoveryParagraphsFr : deepDive.recoveryParagraphs).map(
                    (p, i) => (
                      <p key={i}>{p}</p>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. PROCEDURES GRID — UNIQUE ASSET PER PROCEDURE */}
      <section className="py-16 md:py-20 bg-[#F4F0E8] border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="border-b border-[#D9D0C3] pb-4 flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                {isFr ? 'Répertoire des Interventions' : 'Procedures Directory'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                {isFr ? `Interventions en ${catName}` : `Available Procedures in ${catName}`}
              </h2>
            </div>
            <span className="text-xs text-[#77766F] font-mono">
              {category.procedures.length}{' '}
              {isFr
                ? category.procedures.length === 1
                  ? 'Intervention'
                  : 'Interventions'
                : category.procedures.length === 1
                  ? 'Procedure'
                  : 'Procedures'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {category.procedures.map((proc, pIdx) => {
              const procedureHref = `/treatments/${category.slug}/${proc.slug}`
              const procTitle = isFr && proc.titleFr ? proc.titleFr : proc.title
              const procSecondaryTitle = isFr ? proc.title : proc.titleFr
              const procOverview = isFr && proc.overviewFr ? proc.overviewFr : proc.overview
              const excerpt = getConciseExcerpt(procOverview, category.procedures.length)
              const visual = procedureVisuals[proc.slug] || {
                ...categoryImage,
                kind: 'editorial-photo' as const,
              }

              return (
                <Link
                  key={proc.id}
                  href={procedureHref}
                  className="group bg-white border border-[#D9D0C3] rounded-sm overflow-hidden hover:border-[#A58C6A] transition-all shadow-subtle flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF8F5] border-b border-[#D9D0C3]/60">
                    <Image
                      src={visual.src}
                      alt={visual.alt || procTitle}
                      fill
                      unoptimized={visual.src.endsWith('.svg')}
                      className={
                        visual.src.endsWith('.svg')
                          ? 'object-contain p-1 transition-transform duration-700 group-hover:scale-[1.02]'
                          : 'object-cover transition-transform duration-700 group-hover:scale-[1.03]'
                      }
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <span className="text-[9px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-sm bg-white/95 text-[#222522] border border-[#D9D0C3] shadow-sm backdrop-blur-sm">
                        {String(pIdx + 1).padStart(2, '0')}
                      </span>
                      {visual.kind === 'anatomical-illustration' && (
                        <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#222522]/85 text-[#F4F0E8] border border-[#A58C6A]/40">
                          {isFr ? 'Schéma' : 'Plate'}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h3 className="font-serif font-medium text-xl sm:text-2xl text-[#222522] group-hover:text-[#A58C6A] transition-colors leading-snug">
                        {procTitle}
                      </h3>
                      {procSecondaryTitle && (
                        <p className="text-xs text-[#77766F] font-serif italic">
                          {procSecondaryTitle}
                        </p>
                      )}
                      <p className="text-xs text-[#77766F] leading-relaxed font-light pt-1">
                        {excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold tracking-wider uppercase text-[#222522] group-hover:text-[#A58C6A] transition-colors flex items-center gap-1.5">
                        <span>{isFr ? 'Découvrir l’intervention' : 'View Full Guide'}</span>
                        <ArrowRight
                          size={13}
                          className="transform group-hover:translate-x-1 transition-transform"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3B. CONSULTATION CTA */}
      <section className="py-12 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#222522] text-[#F4F0E8] rounded-sm p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                {isFr ? 'Évaluation Médicale Privée • Dubaï' : 'Private Assessment • Dubai'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-white">
                {isFr
                  ? `Discuter d’une indication en ${catName}`
                  : `Discuss ${catName} in Individual Consultation`}
              </h2>
              <p className="text-xs sm:text-sm text-[#D9D0C3] font-light leading-relaxed">
                {isFr
                  ? 'Chaque indication chirurgicale ou médicale fait l’objet d’un examen anatomique complet au FMC Medical Center, Al Wasl Road, Dubaï.'
                  : 'All surgical and non-surgical indications are confirmed only after a formal physical examination and medical history review at FMC Medical Center, Umm Suqeim 3, Dubai.'}
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2 bg-[#A58C6A] hover:bg-[#8E7454] text-white px-6 py-3 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
            >
              <MessageSquare size={14} />
              <span>{isFr ? 'Demander une consultation' : 'Request Consultation'}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LATERAL CATEGORY NAVIGATION */}
      <section className="py-14 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#222522]">
              {isFr ? 'Autres Disciplines Cliniques' : 'Other Treatment Categories'}
            </h3>
            <Link
              href="/treatments"
              className="text-xs font-mono uppercase tracking-wider text-[#A58C6A] hover:text-[#222522] flex items-center gap-1 transition-colors"
            >
              <span>{isFr ? 'Tous les traitements' : 'All Categories'}</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherCategories.map((other) => (
              <Link
                key={other.id}
                href={`/treatments/${other.slug}`}
                className="p-5 bg-white border border-[#D9D0C3] rounded-sm hover:border-[#A58C6A] transition-colors flex items-center justify-between group shadow-subtle"
              >
                <div>
                  <span className="font-serif text-lg text-[#222522] group-hover:text-[#A58C6A] transition-colors block leading-snug">
                    {isFr && other.nameFr ? other.nameFr : other.name}
                  </span>
                  <span className="text-[11px] font-mono text-[#77766F]">
                    {other.procedureCount}{' '}
                    {isFr ? 'interventions' : other.procedureCount === 1 ? 'procedure' : 'procedures'}
                  </span>
                </div>
                <ArrowRight
                  size={15}
                  className="text-[#A58C6A] transform group-hover:translate-x-1 transition-transform"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
