import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ChevronRight, ArrowRight } from 'lucide-react'
import { TREATMENT_CATEGORY_IMAGES, SITE_IMAGES } from '@/lib/images'
import treatmentsData from '@/data/treatments.json'

interface CategoryPageProps {
  params: {
    category: string
  }
}

export function generateStaticParams() {
  return treatmentsData.map((cat) => ({
    category: cat.slug,
  }))
}

export function generateMetadata({ params }: CategoryPageProps) {
  const category = treatmentsData.find(
    (c) => c.slug === params.category || c.id === params.category
  )
  if (!category) return { title: 'Treatment Category Not Found' }

  return {
    title: `${category.name} in Dubai | Dr. Matt Stefanelli, MD, FEBOPRAS`,
    description: `${category.description} Presented by French & European Board-Certified Plastic Surgeon Dr. Matt Stefanelli at FMC Medical Center, Dubai.`,
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = treatmentsData.find(
    (c) => c.slug === params.category || c.id === params.category
  )

  if (!category) {
    notFound()
  }

  const categoryImage = TREATMENT_CATEGORY_IMAGES[category.slug] || SITE_IMAGES.homeHero

  // Related categories for seamless lateral navigation
  const otherCategories = treatmentsData
    .filter((c) => c.slug !== category.slug)
    .slice(0, 4)

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8] text-[#222522]">
      {/* 1. EDITORIAL CATEGORY HERO */}
      <section className="bg-[#F4F0E8] text-[#222522] py-16 md:py-24 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-[#77766F] flex-wrap">
                <Link href="/" className="hover:text-[#A58C6A] transition-colors">
                  Home
                </Link>
                <ChevronRight size={12} />
                <Link href="/treatments" className="hover:text-[#A58C6A] transition-colors">
                  Treatments
                </Link>
                <ChevronRight size={12} />
                <span className="text-[#222522] font-semibold">{category.name}</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold px-2.5 py-0.5 rounded-sm bg-[#222522] text-[#F4F0E8]">
                    Specialty Discipline
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-sm bg-white text-[#A58C6A] border border-[#D9D0C3]">
                    {category.procedures.length} Procedures
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#222522] tracking-tight">
                  {category.name}
                </h1>

                {category.nameFr && (
                  <p className="text-sm font-serif italic text-[#77766F]">
                    {category.nameFr}
                  </p>
                )}

                <p className="text-sm sm:text-base text-[#77766F] leading-relaxed max-w-2xl font-light">
                  {category.description}
                </p>
              </div>
            </div>

            {/* Category Hero Image */}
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/50 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/80 px-2 py-0.5 rounded-sm border border-[#D9D0C3]/30">
                    Clinical Photography
                  </span>
                  <p className="text-xs font-serif font-medium mt-1 text-[#F4F0E8]">
                    {category.name} &bull; Dr. Matt Stefanelli
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. PROCEDURES GRID — VISUALLY ATTRACTIVE & CONCISE */}
      <section className="py-16 md:py-24 bg-white border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="border-b border-[#D9D0C3] pb-4 flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                Available Treatments
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#222522]">
                Procedures in {category.name}
              </h2>
            </div>
            <span className="text-xs text-[#77766F] font-mono">
              {category.procedures.length} Documented Procedures
            </span>
          </div>

          {/* Clean 3-Column / 2-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {category.procedures.map((proc, pIdx) => {
              const procedureHref = `/treatments/${category.slug}/${proc.slug}`

              // Short 1-2 sentence description
              const shortDescription = proc.overview.split('.').slice(0, 2).join('. ') + '.'

              return (
                <Link
                  key={proc.id}
                  href={procedureHref}
                  className="group bg-[#F4F0E8] border border-[#D9D0C3] rounded-sm overflow-hidden hover:border-[#A58C6A] transition-all shadow-subtle flex flex-col justify-between"
                >
                  {/* Procedure Thumbnail Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF8F5]">
                    <Image
                      src={categoryImage.src}
                      alt={proc.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/50 via-transparent to-transparent opacity-30 group-hover:opacity-10 transition-opacity" />
                    <div className="absolute top-3 left-3">
                      <span className="text-[9px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-sm bg-white/95 text-[#222522] border border-[#D9D0C3] shadow-sm backdrop-blur-sm">
                        0{pIdx + 1}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h3 className="font-serif font-medium text-xl sm:text-2xl text-[#222522] group-hover:text-[#A58C6A] transition-colors leading-snug">
                        {proc.title}
                      </h3>
                      {proc.titleFr && (
                        <p className="text-xs text-[#77766F] font-serif italic">
                          {proc.titleFr}
                        </p>
                      )}
                      <p className="text-xs text-[#77766F] leading-relaxed font-light pt-1 line-clamp-3">
                        {shortDescription}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#D9D0C3]/60 flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold tracking-wider uppercase text-[#222522] group-hover:text-[#A58C6A] transition-colors flex items-center gap-1.5">
                        <span>View Treatment</span>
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

      {/* 3. LATERAL NAVIGATION: OTHER CATEGORIES */}
      <section className="py-14 bg-[#F4F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#222522]">
              Explore Other Treatment Categories
            </h3>
            <Link
              href="/treatments"
              className="text-xs text-[#A58C6A] hover:underline font-mono font-semibold"
            >
              All 10 Categories &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {otherCategories.map((otherCat) => (
              <Link
                key={otherCat.id}
                href={`/treatments/${otherCat.slug}`}
                className="bg-white p-4 rounded-sm border border-[#D9D0C3] hover:border-[#A58C6A] transition-all space-y-1.5 group shadow-subtle"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#A58C6A] uppercase font-semibold">
                    {otherCat.procedures.length} Procedures
                  </span>
                  <ArrowRight
                    size={11}
                    className="text-[#222522] opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <h4 className="font-serif font-medium text-[#222522] text-sm group-hover:text-[#A58C6A] transition-colors truncate">
                  {otherCat.name}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
