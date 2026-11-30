import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react'
import { TREATMENT_CATEGORY_IMAGES, SITE_IMAGES } from '@/lib/images'
import treatmentsData from '@/data/treatments.json'

interface ProcedurePageProps {
  params: {
    category: string
    procedure: string
  }
}

export function generateStaticParams() {
  const paths: { category: string; procedure: string }[] = []
  treatmentsData.forEach((cat) => {
    cat.procedures.forEach((proc) => {
      paths.push({
        category: cat.slug,
        procedure: proc.slug,
      })
    })
  })
  return paths
}

export function generateMetadata({ params }: ProcedurePageProps) {
  const category = treatmentsData.find(
    (c) => c.slug === params.category || c.id === params.category
  )
  const procedure = category?.procedures.find(
    (p) => p.slug === params.procedure || p.id === params.procedure
  )

  if (!category || !procedure) {
    return { title: 'Procedure Not Found' }
  }

  return {
    title: `${procedure.title} | ${category.name} | Dr. Matt Stefanelli Dubai`,
    description: `${procedure.overview.slice(0, 155)}... Performed by French Plastic Surgeon Dr. Matt Stefanelli at FMC Medical Center, Dubai.`,
  }
}

export default function ProcedurePage({ params }: ProcedurePageProps) {
  const category = treatmentsData.find(
    (c) => c.slug === params.category || c.id === params.category
  )
  const procedure = category?.procedures.find(
    (p) => p.slug === params.procedure || p.id === params.procedure
  )

  if (!category || !procedure) {
    notFound()
  }

  const categoryImage = TREATMENT_CATEGORY_IMAGES[category.slug] || SITE_IMAGES.homeHero

  // Related sibling procedures within this category
  const siblingProcedures = category.procedures
    .filter((p) => p.slug !== procedure.slug)
    .slice(0, 3)

  return (
    <div className="w-full flex flex-col bg-[#F4F0E8] text-[#222522]">
      {/* 1. MINIMAL EDITORIAL PROCEDURE PRESENTATION */}
      <section className="py-16 md:py-24 border-b border-[#D9D0C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs text-[#77766F] flex-wrap pb-8">
            <Link href="/" className="hover:text-[#A58C6A] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <Link href="/treatments" className="hover:text-[#A58C6A] transition-colors">
              Treatments
            </Link>
            <ChevronRight size={12} />
            <Link
              href={`/treatments/${category.slug}`}
              className="hover:text-[#A58C6A] transition-colors"
            >
              {category.name}
            </Link>
            <ChevronRight size={12} />
            <span className="text-[#222522] font-semibold">{procedure.title}</span>
          </div>

          {/* Split-Screen Editorial Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold px-2.5 py-0.5 rounded-sm bg-[#222522] text-[#F4F0E8]">
                    {category.name}
                  </span>
                  <span className="text-xs text-[#77766F] font-mono">
                    FMC Medical Center &bull; Dubai
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#222522] tracking-tight leading-tight">
                  {procedure.title}
                </h1>

                {procedure.titleFr && (
                  <p className="text-base sm:text-lg text-[#A58C6A] font-serif italic">
                    French: {procedure.titleFr}
                  </p>
                )}
              </div>

              {/* Brief Overview */}
              <div className="space-y-4 text-sm sm:text-base text-[#222522] leading-relaxed font-light">
                <p>{procedure.overview}</p>
                {procedure.addresses && (
                  <p className="text-xs sm:text-sm text-[#77766F] border-l-2 border-[#A58C6A] pl-3 py-0.5">
                    <strong className="font-medium text-[#222522]">Clinical Focus:</strong>{' '}
                    {procedure.addresses}
                  </p>
                )}
              </div>

              {/* Back to Category Link */}
              <div className="pt-4 border-t border-[#D9D0C3]">
                <Link
                  href={`/treatments/${category.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase text-[#222522] hover:text-[#A58C6A] transition-colors"
                >
                  <ArrowLeft size={13} />
                  <span>Return to {category.name} Treatments</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Image Column */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#D9D0C3] shadow-card bg-white">
                <Image
                  src={categoryImage.src}
                  alt={procedure.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/60 via-transparent to-transparent opacity-50" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#F4F0E8] bg-[#222522]/85 px-2 py-0.5 rounded-sm border border-[#D9D0C3]/30">
                    Clinical Discipline
                  </span>
                  <p className="text-sm font-serif font-medium mt-1 text-[#F4F0E8]">
                    {procedure.title}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SIBLING PROCEDURES IN THIS CATEGORY */}
      {siblingProcedures.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex items-center justify-between border-b border-[#D9D0C3] pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A58C6A] font-semibold block">
                  Related Treatments
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-normal text-[#222522]">
                  Other Treatments in {category.name}
                </h3>
              </div>
              <Link
                href={`/treatments/${category.slug}`}
                className="text-xs font-mono font-semibold text-[#A58C6A] hover:underline"
              >
                View All {category.procedures.length} &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {siblingProcedures.map((sibling) => (
                <Link
                  key={sibling.id}
                  href={`/treatments/${category.slug}/${sibling.slug}`}
                  className="group bg-[#F4F0E8] border border-[#D9D0C3] rounded-sm p-6 hover:border-[#A58C6A] transition-all space-y-3 shadow-subtle flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <h4 className="font-serif font-medium text-lg text-[#222522] group-hover:text-[#A58C6A] transition-colors leading-snug">
                      {sibling.title}
                    </h4>
                    {sibling.titleFr && (
                      <p className="text-xs text-[#77766F] font-serif italic">
                        {sibling.titleFr}
                      </p>
                    )}
                    <p className="text-xs text-[#77766F] line-clamp-2 leading-relaxed font-light pt-1">
                      {sibling.overview}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#D9D0C3]/60 flex items-center justify-between text-xs font-mono font-semibold text-[#222522] group-hover:text-[#A58C6A]">
                    <span>View Treatment</span>
                    <ArrowRight
                      size={12}
                      className="transform group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
