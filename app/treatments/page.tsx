import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { ChevronRight, ArrowRight } from 'lucide-react'
import { TREATMENT_CATEGORY_IMAGES } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Treatments & Procedures | Dr. Matt Stefanelli | Dubai',
  description:
    'Explore the complete aesthetic, plastic and reconstructive treatment repertoire of Dr. Matt Stefanelli, French & European Board-Certified Plastic Surgeon in Dubai.',
}

const TREATMENT_CATEGORIES = [
  {
    slug: 'face-surgery',
    title: 'Face',
    titleFr: 'Chirurgie du Visage',
    summary:
      'Surgical facial rejuvenation and structural refinement grounded in French aesthetic harmony and deep anatomical mastery.',
    image: TREATMENT_CATEGORY_IMAGES['face-surgery'],
    count: 7,
  },
  {
    slug: 'non-surgical-facial',
    title: 'Non-Surgical Face',
    titleFr: 'Médecine Esthétique du Visage',
    summary:
      'Ultrasound-guided injectables, advanced thread lifting, and precision biostimulation for natural facial enhancement.',
    image: TREATMENT_CATEGORY_IMAGES['non-surgical-facial'],
    count: 7,
  },
  {
    slug: 'breast-surgery',
    title: 'Breast',
    titleFr: 'Chirurgie Mammaire',
    summary:
      'Aesthetic and reconstructive breast surgery designed for natural proportions, tissue preservation, and balance.',
    image: TREATMENT_CATEGORY_IMAGES['breast-surgery'],
    count: 10,
  },
  {
    slug: 'buttock-surgery',
    title: 'Buttocks',
    titleFr: 'Remodelage des Fesses',
    summary:
      'Pioneering #FrenchButtReshaping and ultrasound-guided gluteal contouring with world-renowned safety protocols.',
    image: TREATMENT_CATEGORY_IMAGES['buttock-surgery'],
    count: 10,
  },
  {
    slug: 'body-contouring',
    title: 'Body Contouring',
    titleFr: 'Remodelage Corporel',
    summary:
      'High-definition liposculpture, dynamic athletic contouring, and abdominoplasty respecting natural muscular anatomy.',
    image: TREATMENT_CATEGORY_IMAGES['body-contouring'],
    count: 13,
  },
  {
    slug: 'body-fillers-contouring',
    title: 'Body Fillers',
    titleFr: 'Injections Corporelles',
    summary:
      'Non-surgical silhouette enhancement using targeted biostimulators and hyaluronic acid body volumizers.',
    image: TREATMENT_CATEGORY_IMAGES['body-fillers-contouring'],
    count: 3,
  },
  {
    slug: 'female-intimate-surgery',
    title: 'Female Intimate',
    titleFr: 'Chirurgie Intime Féminine',
    summary:
      'Functional and aesthetic intimate rejuvenation performed with European surgical discretion and anatomical precision.',
    image: TREATMENT_CATEGORY_IMAGES['female-intimate-surgery'],
    count: 4,
  },
  {
    slug: 'male-intimate-surgery',
    title: 'Male Intimate',
    titleFr: 'Chirurgie Intime Masculine',
    summary:
      'Specialized male intimate aesthetic procedures and corrective treatments conducted with strict confidentiality.',
    image: TREATMENT_CATEGORY_IMAGES['male-intimate-surgery'],
    count: 3,
  },
  {
    slug: 'energy-based-treatments',
    title: 'Energy-Based Treatments',
    titleFr: 'Traitements à Base d\'Énergie',
    summary:
      'Advanced radiofrequency and tissue tightening technologies for non-invasive skin rejuvenation and remodeling.',
    image: TREATMENT_CATEGORY_IMAGES['energy-based-treatments'],
    count: 3,
  },
  {
    slug: 'reconstructive-surgery',
    title: 'Reconstructive Surgery',
    titleFr: 'Chirurgie Reconstructrice',
    summary:
      'Original flap reconstruction protocols, skin cancer repair, and trauma reconstruction developed through clinical research.',
    image: TREATMENT_CATEGORY_IMAGES['reconstructive-surgery'],
    count: 7,
  },
]

export default function TreatmentsPage() {
  return (
    <div className="w-full flex flex-col bg-[#F4F0E8] text-[#222522]">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-24 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#77766F]">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <span className="text-[#222522] font-semibold">Treatments</span>
          </div>

          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
              Specialized Repertoire &bull; Dubai
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight">
              Aesthetic &amp; Surgical Treatments
            </h1>
            <p className="text-sm sm:text-base text-[#77766F] leading-relaxed font-light">
              A comprehensive showcase of aesthetic and reconstructive disciplines performed by
              Dr. Matt Stefanelli. Every procedure is guided by European surgical excellence,
              deep anatomical precision, and understated French aesthetic elegance.
            </p>
          </div>
        </div>
      </section>

      {/* 2. IMAGE-LED CATEGORIES GRID */}
      <section className="py-16 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {TREATMENT_CATEGORIES.map((category) => {
              const categoryHref = `/treatments/${category.slug}`

              return (
                <Link
                  key={category.slug}
                  href={categoryHref}
                  className="group block bg-[#F4F0E8] border border-[#D9D0C3] rounded-sm overflow-hidden hover:border-[#A58C6A] transition-all shadow-subtle flex flex-col justify-between"
                >
                  {/* Category Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF8F5]">
                    <Image
                      src={category.image.src}
                      alt={category.image.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 600px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2.5 py-1 rounded-sm bg-white/95 text-[#222522] border border-[#D9D0C3] shadow-sm backdrop-blur-sm">
                        {category.count} Treatments
                      </span>
                    </div>
                  </div>

                  {/* Category Details */}
                  <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#A58C6A] font-semibold">
                        {category.titleFr}
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522] group-hover:text-[#A58C6A] transition-colors">
                        {category.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#77766F] leading-relaxed font-light">
                        {category.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold tracking-wider uppercase text-[#222522] group-hover:text-[#A58C6A] transition-colors flex items-center gap-1.5">
                        <span>Explore Treatments</span>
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

      {/* 3. OPTIONAL CONSULTATION CTA AT END OF OVERVIEW */}
      <section className="py-16 md:py-20 bg-[#F4F0E8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold">
              Private Practice &bull; Dubai
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#222522]">
              Personalised Consultations with Dr. Matt Stefanelli
            </h2>
            <p className="text-xs sm:text-sm text-[#77766F] max-w-xl mx-auto leading-relaxed font-light">
              In-person and international consultations are hosted at FMC Medical Center in Dubai.
              Every treatment plan is customized according to individual facial and bodily anatomy.
            </p>
          </div>

          <div>
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#222522] hover:bg-[#A58C6A] text-[#F4F0E8] text-xs font-semibold uppercase tracking-wider font-mono transition-colors shadow-subtle"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
