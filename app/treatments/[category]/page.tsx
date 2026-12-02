import React from 'react'
import { notFound } from 'next/navigation'
import { TREATMENT_CATEGORY_IMAGES, SITE_IMAGES } from '@/lib/images'
import { getProcedureImage, ProcedureVisualAsset } from '@/lib/procedure-images'
import { SITE_URL, generateBreadcrumbSchema } from '@/lib/seo'
import { TREATMENT_EDITORIAL } from '@/data/treatment-editorial'
import { CATEGORY_DEEP_DIVE } from '@/data/treatment-category-depth'
import { getProcedureDetail } from '@/data/procedures'
import { CategoryDetailClient } from '@/components/treatments/CategoryDetailClient'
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

  const editorial = TREATMENT_EDITORIAL[category.slug]
  const description =
    editorial?.metaDescription ||
    `${category.description} Consultation with Dr. Matt Stefanelli at FMC Medical Center, Dubai.`

  return {
    title: `${category.name} in Dubai | Dr. Matt Stefanelli, MD, FEBOPRAS`,
    description,
    alternates: {
      canonical: `${SITE_URL}/treatments/${category.slug}`,
      languages: {
        'en-AE': `${SITE_URL}/treatments/${category.slug}`,
        'fr-FR': `${SITE_URL}/treatments/${category.slug}?lang=fr`,
      },
    },
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = treatmentsData.find(
    (c) => c.slug === params.category || c.id === params.category
  )

  if (!category) {
    notFound()
  }

  const categoryImage = TREATMENT_CATEGORY_IMAGES[category.slug] || SITE_IMAGES.consultationSuite
  const editorial = TREATMENT_EDITORIAL[category.slug] || null
  const deepDive = CATEGORY_DEEP_DIVE[category.slug] || null

  const procedureVisuals: Record<string, ProcedureVisualAsset> = {}
  for (const proc of category.procedures) {
    procedureVisuals[proc.slug] = getProcedureImage(proc.slug, category.slug)
  }

  const otherCategories = treatmentsData
    .filter((c) => c.slug !== category.slug)
    .slice(0, 3)
    .map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      nameFr: c.nameFr,
      procedureCount: c.procedures.length,
    }))

  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Treatments', url: '/treatments' },
    { name: category.name, url: `/treatments/${category.slug}` },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CategoryDetailClient
        category={{
          id: category.id,
          name: category.name,
          nameFr: category.nameFr,
          slug: category.slug,
          description: category.description,
          procedures: category.procedures.map((p) => ({
            id: p.id,
            title: p.title,
            titleFr: p.titleFr,
            slug: p.slug,
            overview: p.overview,
            overviewFr: getProcedureDetail(p.slug)?.overviewFr?.[0],
          })),
        }}
        categoryImage={categoryImage}
        editorial={editorial}
        deepDive={deepDive}
        procedureVisuals={procedureVisuals}
        otherCategories={otherCategories}
      />
    </>
  )
}
