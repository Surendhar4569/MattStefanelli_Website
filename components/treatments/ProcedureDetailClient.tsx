'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Layers,
  ShieldAlert,
  Stethoscope,
  MessageSquare,
  CheckCircle2,
  MapPin,
} from 'lucide-react'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import type { ProcedureVisualAsset } from '@/lib/procedure-images'
import type { ProcedureDetailContent } from '@/data/procedures/types'

interface SiblingProcedureItem {
  id: string
  title: string
  titleFr?: string
  slug: string
  overview: string
  overviewFr?: string
  visual: ProcedureVisualAsset
}

interface ProcedureDetailClientProps {
  category: {
    id: string
    name: string
    nameFr?: string
    slug: string
  }
  procedure: {
    id: string
    title: string
    titleFr?: string
    slug: string
    overview: string
    overviewFr?: string
  }
  detail: ProcedureDetailContent | null
  procedureVisual: ProcedureVisualAsset
  siblings: SiblingProcedureItem[]
}

export function ProcedureDetailClient({
  category,
  procedure,
  detail,
  procedureVisual,
  siblings,
}: ProcedureDetailClientProps) {
  const { lang } = useLanguage()
  const isFr = lang === 'fr'

  const catName = isFr && category.nameFr ? category.nameFr : category.name
  const procTitle = isFr && procedure.titleFr ? procedure.titleFr : procedure.title
  const procSecondary = isFr ? procedure.title : procedure.titleFr

  const tags = detail
    ? isFr
      ? detail.anatomicalFocusTagsFr
      : detail.anatomicalFocusTags
    : []

  const overviewParas = detail
    ? isFr
      ? detail.overviewFr
      : detail.overview
    : [isFr && procedure.overviewFr ? procedure.overviewFr : procedure.overview]

  const anatomyParas = detail ? (isFr ? detail.anatomyFr : detail.anatomy) : []
  const objectivesList = detail ? (isFr ? detail.objectivesFr : detail.objectives) : []
  const suitabilityParas = detail ? (isFr ? detail.suitabilityFr : detail.suitability) : []
  const approachParas = detail ? (isFr ? detail.approachFr : detail.approach) : []
  const recoveryParas = detail ? (isFr ? detail.recoveryFr : detail.recovery) : []
  const risksParas = detail ? (isFr ? detail.risksFr : detail.risks) : []
  const consultationParas = detail ? (isFr ? detail.consultationFr : detail.consultation) : []
  const considerations = detail
    ? isFr
      ? detail.keyConsiderationsFr
      : detail.keyConsiderations
    : []
  const clinicalNote = detail ? (isFr ? detail.clinicalNoteFr : detail.clinicalNote) : undefined
  const faqs = detail ? detail.faqs : []

  const whatsappUrl = buildWhatsAppUrl({
    procedureName: procTitle,
    language: lang,
  })

  return (
    <div className="bg-[#FAF8F5] min-h-screen text-[#222522]">
      {/* 1. HERO & BREADCRUMB */}
      <section className="bg-[#F4F0E8] border-b border-[#D9D0C3] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center flex-wrap gap-1.5 text-[11px] font-mono text-[#77766F] uppercase tracking-wider"
              >
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">
                  {isFr ? 'Accueil' : 'Home'}
                </Link>
                <ChevronRight size={12} />
                <Link href="/treatments" className="hover:text-[#A58C6A] transition-colors">
                  {isFr ? 'Traitements' : 'Treatments'}
                </Link>
                <ChevronRight size={12} />
                <Link
                  href={`/treatments/${category.slug}`}
                  className="hover:text-[#A58C6A] transition-colors"
                >
                  {catName}
                </Link>
                <ChevronRight size={12} />
                <span className="text-[#222522] font-semibold">{procTitle}</span>
              </nav>

              <div className="space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <Link
                    href={`/treatments/${category.slug}`}
                    className="text-[10px] font-mono uppercase tracking-[0.18em] font-semibold px-2.5 py-1 rounded-sm bg-[#222522] text-[#F4F0E8] hover:bg-[#A58C6A] transition-colors"
                  >
                    {catName}
                  </Link>
                  <span className="text-[10px] font-mono uppercase tracking-wider font-medium px-2.5 py-1 rounded-sm bg-white text-[#77766F] border border-[#D9D0C3]">
                    {isFr ? 'Dubaï • FMC Medical Center' : 'Dubai • FMC Medical Center'}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522] tracking-tight leading-[1.15]">
                  {procTitle}
                </h1>

                {procSecondary && (
                  <p className="text-sm font-serif italic text-[#77766F]">{procSecondary}</p>
                )}

                <p className="text-sm sm:text-base text-[#222522]/90 leading-relaxed font-light max-w-2xl pt-1">
                  {overviewParas[0]}
                </p>

                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono text-[#222522] bg-white border border-[#D9D0C3] px-2.5 py-1 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#D9D0C3] rounded-sm overflow-hidden shadow-card">
                <div className="relative aspect-[4/3] bg-[#FAF7F2]">
                  <Image
                    src={procedureVisual.src}
                    alt={procedureVisual.alt || procTitle}
                    fill
                    priority
                    unoptimized={procedureVisual.src.endsWith('.svg')}
                    className={procedureVisual.src.endsWith('.svg') ? 'object-contain p-1' : 'object-cover'}
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                </div>
                <div className="px-4 py-3 border-t border-[#D9D0C3] flex items-center justify-between gap-3 bg-[#FAF8F5]">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#A58C6A] font-semibold block">
                      {procedureVisual.kind === 'anatomical-illustration'
                        ? isFr
                          ? 'Planche Anatomique Clinique'
                          : 'Clinical Anatomical Plate'
                        : isFr
                          ? 'Illustration Clinique'
                          : 'Clinical Reference'}
                    </span>
                    <p className="text-xs text-[#77766F] mt-0.5 line-clamp-1">{procTitle}</p>
                  </div>
                  <span className="text-[10px] font-mono text-[#77766F] shrink-0">
                    Dr. Matt Stefanelli
                  </span>
                </div>
              </div>
            </div>
          </div>

          {clinicalNote && (
            <div className="mt-8 bg-white border-l-2 border-[#A58C6A] p-4 rounded-sm border border-[#D9D0C3]">
              <p className="text-xs text-[#222522]/85 font-light leading-relaxed">{clinicalNote}</p>
            </div>
          )}
        </div>
      </section>

      {/* 2. COMPREHENSIVE CLINICAL GUIDE & STICKY SUMMARY */}
      <section className="py-12 md:py-16 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Editorial Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* Overview */}
              <article id="overview" className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-8 space-y-4 shadow-subtle">
                <div className="flex items-center gap-2 text-[#A58C6A]">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em]">
                    01 &bull; {isFr ? 'Présentation' : 'Procedure Overview'}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                  {isFr ? `Comprendre : ${procTitle}` : `Overview of ${procTitle}`}
                </h2>
                <div className="w-12 h-0.5 bg-[#A58C6A]" />
                <div className="space-y-4 text-sm sm:text-[15px] text-[#222522]/90 leading-relaxed font-light">
                  {overviewParas.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </article>

              {/* Understanding the Anatomy */}
              {anatomyParas.length > 0 && (
                <article id="anatomy" className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-8 space-y-4 shadow-subtle">
                  <div className="flex items-center gap-2 text-[#A58C6A]">
                    <Layers size={14} />
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em]">
                      02 &bull; {isFr ? 'Repères Anatomiques' : 'Understanding the Anatomy'}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                    {isFr ? 'Anatomie et Rapports Tissulaires' : 'Relevant Anatomical Structures & Context'}
                  </h2>
                  <div className="w-12 h-0.5 bg-[#A58C6A]" />
                  <div className="space-y-4 text-sm sm:text-[15px] text-[#222522]/90 leading-relaxed font-light">
                    {anatomyParas.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </article>
              )}

              {/* Objectives & Suitability */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {objectivesList.length > 0 && (
                  <article id="objectives" className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-7 space-y-4 shadow-subtle">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A58C6A] block">
                      03 &bull; {isFr ? 'Objectifs Thérapeutiques' : 'Treatment Objectives'}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-[#222522]">
                      {isFr ? 'Ce que vise le traitement' : 'Clinical Goals'}
                    </h2>
                    <div className="w-10 h-0.5 bg-[#A58C6A]" />
                    <ul className="space-y-3 pt-1">
                      {objectivesList.map((obj, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-[#222522]/85 font-light leading-relaxed">
                          <CheckCircle2 size={15} className="text-[#A58C6A] shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                )}

                {suitabilityParas.length > 0 && (
                  <article id="suitability" className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-7 space-y-4 shadow-subtle">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A58C6A] block">
                      04 &bull; {isFr ? 'Indications & Sélection' : 'Patient Suitability'}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-[#222522]">
                      {isFr ? 'Critères de Sélection Clinique' : 'Clinical Assessment & Candidacy'}
                    </h2>
                    <div className="w-10 h-0.5 bg-[#A58C6A]" />
                    <div className="space-y-3 text-sm text-[#222522]/85 font-light leading-relaxed">
                      {suitabilityParas.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </article>
                )}
              </div>

              {/* Treatment Approach */}
              {approachParas.length > 0 && (
                <article id="approach" className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-8 space-y-4 shadow-subtle">
                  <div className="flex items-center gap-2 text-[#A58C6A]">
                    <Stethoscope size={14} />
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em]">
                      05 &bull; {isFr ? 'Approche Médicale et Technique' : 'Treatment Approach'}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                    {isFr ? 'Principes Techniques et Planification' : 'Technical Planning & Method'}
                  </h2>
                  <div className="w-12 h-0.5 bg-[#A58C6A]" />
                  <div className="space-y-4 text-sm sm:text-[15px] text-[#222522]/90 leading-relaxed font-light">
                    {approachParas.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </article>
              )}

              {/* Recovery & Aftercare */}
              {recoveryParas.length > 0 && (
                <article id="recovery" className="bg-[#F4F0E8] border border-[#D9D0C3] rounded-sm p-6 sm:p-8 space-y-4">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A58C6A] block">
                    06 &bull; {isFr ? 'Suites & Suivi' : 'Recovery & Aftercare'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                    {isFr ? 'Principes Généraux de Convalescence' : 'Post-Procedure Aftercare & Follow-Up'}
                  </h2>
                  <div className="w-12 h-0.5 bg-[#A58C6A]" />
                  <div className="space-y-4 text-sm sm:text-[15px] text-[#222522]/90 leading-relaxed font-light">
                    {recoveryParas.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </article>
              )}

              {/* Risks & Limitations */}
              {risksParas.length > 0 && (
                <article id="risks" className="bg-white border border-[#D9D0C3] border-l-4 border-l-[#222522] rounded-sm p-6 sm:p-8 space-y-4 shadow-subtle">
                  <div className="flex items-center gap-2 text-[#222522]">
                    <ShieldAlert size={16} className="text-[#A58C6A]" />
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A58C6A]">
                      07 &bull; {isFr ? 'Risques & Limites' : 'Risks & Considerations'}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                    {isFr ? 'Information Médicale & Précautions' : 'Risks, Limitations & Individual Variation'}
                  </h2>
                  <div className="space-y-4 text-sm sm:text-[15px] text-[#222522]/90 leading-relaxed font-light">
                    {risksParas.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </article>
              )}

              {/* Consultation & Assessment */}
              {consultationParas.length > 0 && (
                <article id="consultation" className="bg-white border border-[#D9D0C3] rounded-sm p-6 sm:p-8 space-y-4 shadow-subtle">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A58C6A] block">
                    08 &bull; {isFr ? 'Évaluation au Cabinet' : 'Consultation & Assessment'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                    {isFr ? 'Rôle de la Consultation Individuelle' : 'Individualized Examination in Dubai'}
                  </h2>
                  <div className="w-12 h-0.5 bg-[#A58C6A]" />
                  <div className="space-y-4 text-sm sm:text-[15px] text-[#222522]/90 leading-relaxed font-light">
                    {consultationParas.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </article>
              )}

              {/* Frequently Asked Questions */}
              {faqs.length > 0 && (
                <section id="faqs" className="space-y-5 pt-2">
                  <div>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#A58C6A] block">
                      09 &bull; {isFr ? 'Questions Fréquentes' : 'Frequently Asked Questions'}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522] mt-1">
                      {isFr ? `Questions sur : ${procTitle}` : `Common Questions About ${procTitle}`}
                    </h2>
                  </div>

                  <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                      <article
                        key={idx}
                        className="bg-white border border-[#D9D0C3] rounded-sm p-6 space-y-2.5 shadow-subtle"
                      >
                        <h3 className="text-lg font-serif font-medium text-[#222522]">
                          {isFr ? faq.questionFr : faq.question}
                        </h3>
                        <p className="text-sm text-[#77766F] leading-relaxed font-light">
                          {isFr ? faq.answerFr : faq.answer}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              {/* Practice Credibility & Considerations Box */}
              <div className="bg-white border border-[#D9D0C3] rounded-sm p-6 space-y-5 shadow-subtle">
                <div className="space-y-1 border-b border-[#D9D0C3] pb-4">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                    {isFr ? 'Points Clés Cliniques' : 'Clinical Summary'}
                  </span>
                  <h3 className="text-xl font-serif text-[#222522]">
                    {isFr ? 'Repères Essentiels' : 'Key Considerations'}
                  </h3>
                </div>

                {considerations.length > 0 && (
                  <ul className="space-y-3">
                    {considerations.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#222522]/85 leading-relaxed font-light">
                        <span className="font-mono text-[#A58C6A] font-semibold mt-0.5 shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="bg-[#FAF8F5] border border-[#D9D0C3] p-4 rounded-sm space-y-2 text-xs text-[#77766F]">
                  <div className="flex items-start gap-2 text-[#222522] font-medium">
                    <MapPin size={14} className="text-[#A58C6A] shrink-0 mt-0.5" />
                    <span>FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai</span>
                  </div>
                  <p className="font-light leading-relaxed">
                    {isFr
                      ? 'Dr. Matt Stefanelli, MD, MBA, FEBOPRAS • Chirurgien Plasticien, Reconstructeur et Esthétique certifié CFCPRE & DHA.'
                      : 'Dr. Matt Stefanelli, MD, MBA, FEBOPRAS • French & European Board-Certified Plastic, Reconstructive & Aesthetic Surgeon (DHA Licensed).'}
                  </p>
                </div>

                <div className="space-y-2.5 pt-1">
                  <Link
                    href="/contact"
                    className="w-full flex items-center justify-center gap-2 bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] px-5 py-3 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
                  >
                    <MessageSquare size={14} />
                    <span>{isFr ? 'Demander un Rendez-vous' : 'Request Consultation'}</span>
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-[#F4F0E8] hover:bg-[#EAE4DC] text-[#222522] border border-[#D9D0C3] px-5 py-2.5 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
                  >
                    <span>WhatsApp Clinic Desk</span>
                    <ArrowRight size={13} />
                  </a>
                </div>
              </div>

              {/* Section Navigation Box */}
              <div className="bg-[#F4F0E8] border border-[#D9D0C3] rounded-sm p-5 space-y-3 hidden lg:block">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#77766F] font-semibold block">
                  {isFr ? 'Sommaire du Dossier' : 'On This Page'}
                </span>
                <nav className="flex flex-col space-y-1.5 text-xs font-light text-[#222522]">
                  <a href="#overview" className="hover:text-[#A58C6A] transition-colors py-0.5">
                    01. {isFr ? 'Présentation' : 'Procedure Overview'}
                  </a>
                  <a href="#anatomy" className="hover:text-[#A58C6A] transition-colors py-0.5">
                    02. {isFr ? 'Anatomie' : 'Understanding the Anatomy'}
                  </a>
                  <a href="#objectives" className="hover:text-[#A58C6A] transition-colors py-0.5">
                    03. {isFr ? 'Objectifs & Indications' : 'Objectives & Suitability'}
                  </a>
                  <a href="#approach" className="hover:text-[#A58C6A] transition-colors py-0.5">
                    05. {isFr ? 'Approche Technique' : 'Treatment Approach'}
                  </a>
                  <a href="#recovery" className="hover:text-[#A58C6A] transition-colors py-0.5">
                    06. {isFr ? 'Suites & Suivi' : 'Recovery & Aftercare'}
                  </a>
                  <a href="#risks" className="hover:text-[#A58C6A] transition-colors py-0.5">
                    07. {isFr ? 'Risques & Limites' : 'Risks & Considerations'}
                  </a>
                  <a href="#faqs" className="hover:text-[#A58C6A] transition-colors py-0.5">
                    09. {isFr ? 'Questions Fréquentes' : 'Frequently Asked Questions'}
                  </a>
                </nav>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. DEDICATED BOTTOM CONVERSION BANNER */}
      <section className="py-12 md:py-16 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#222522] text-[#F4F0E8] rounded-sm p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                {isFr ? 'Consultation Confidentielle à Dubaï' : 'Confidential Medical Consultation'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-white">
                {isFr
                  ? `Évaluer votre indication pour : ${procTitle}`
                  : `Discuss ${procTitle} With Dr. Matt Stefanelli`}
              </h2>
              <p className="text-xs sm:text-sm text-[#D9D0C3] font-light leading-relaxed">
                {isFr
                  ? 'Chaque protocole chirurgical ou médical est confirmé après examen anatomique individuel au FMC Medical Center, Al Wasl Road, Dubaï. Aucun résultat standardisé n’est garanti sans bilan clinique.'
                  : 'Every surgical or non-surgical plan is confirmed strictly following an in-person anatomical assessment at FMC Medical Center, Dubai. Individual healing and proportions govern clinical planning.'}
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2 bg-[#A58C6A] hover:bg-[#8E7454] text-white px-6 py-3.5 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-colors"
            >
              <span>{isFr ? 'Prendre Rendez-vous' : 'Book Consultation'}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. RELATED PROCEDURES WITH UNIQUE VISUALS */}
      <section className="py-14 bg-[#F4F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between flex-wrap gap-3 border-b border-[#D9D0C3] pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                {isFr ? 'Interventions Associées' : 'Related Procedures'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                {isFr ? `Autres options en ${catName}` : `More in ${catName}`}
              </h2>
            </div>

            <Link
              href={`/treatments/${category.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-[#222522] hover:text-[#A58C6A] transition-colors"
            >
              <ArrowLeft size={13} />
              <span>{isFr ? `Retour à ${catName}` : `All ${catName}`}</span>
            </Link>
          </div>

          {siblings.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {siblings.map((sib) => {
                const sibTitle = isFr && sib.titleFr ? sib.titleFr : sib.title
                const sibOverview = isFr && sib.overviewFr ? sib.overviewFr : sib.overview

                return (
                  <Link
                    key={sib.id}
                    href={`/treatments/${category.slug}/${sib.slug}`}
                    className="group bg-white border border-[#D9D0C3] rounded-sm overflow-hidden hover:border-[#A58C6A] transition-all shadow-subtle flex flex-col justify-between"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF7F2] border-b border-[#D9D0C3]/60">
                      <Image
                        src={sib.visual.src}
                        alt={sib.visual.alt || sibTitle}
                        fill
                        unoptimized={sib.visual.src.endsWith('.svg')}
                        className={
                          sib.visual.src.endsWith('.svg')
                            ? 'object-contain p-1 transition-transform duration-500 group-hover:scale-[1.02]'
                            : 'object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                        }
                        sizes="(max-width: 768px) 100vw, 380px"
                      />
                    </div>
                    <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <h3 className="font-serif text-lg sm:text-xl text-[#222522] group-hover:text-[#A58C6A] transition-colors leading-snug">
                          {sibTitle}
                        </h3>
                        <p className="text-xs text-[#77766F] font-light line-clamp-2 leading-relaxed">
                          {sibOverview}
                        </p>
                      </div>
                      <div className="pt-2 flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#222522] group-hover:text-[#A58C6A] font-semibold">
                        <span>{isFr ? 'Consulter' : 'Explore Guide'}</span>
                        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
