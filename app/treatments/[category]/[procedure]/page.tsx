import React from 'react'
import { notFound } from 'next/navigation'
import { getProcedureImage } from '@/lib/procedure-images'
import { SITE_URL, generateProcedureSchema, generateBreadcrumbSchema } from '@/lib/seo'
import { getProcedureDetail } from '@/data/procedures'
import { ProcedureDetailClient } from '@/components/treatments/ProcedureDetailClient'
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

  const detail = getProcedureDetail(procedure.slug)
  const fallbackSentence = procedure.overview.split('. ')[0]
  const rawDesc =
    detail?.metaDescription ||
    `${procedure.title} in Dubai with Dr. Matt Stefanelli: ${fallbackSentence}.`
  const description = rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trim()}...` : rawDesc

  return {
    title: `${procedure.title} in Dubai | ${category.name} | Dr. Matt Stefanelli`,
    description,
    alternates: {
      canonical: `${SITE_URL}/treatments/${category.slug}/${procedure.slug}`,
      languages: {
        'en-AE': `${SITE_URL}/treatments/${category.slug}/${procedure.slug}`,
        'fr-FR': `${SITE_URL}/treatments/${category.slug}/${procedure.slug}?lang=fr`,
      },
    },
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

  const detail = getProcedureDetail(procedure.slug)
  const procedureVisual = getProcedureImage(procedure.slug, category.slug)

  const siblings = category.procedures
    .filter((p) => p.slug !== procedure.slug)
    .slice(0, 3)
    .map((p) => ({
      ...p,
      visual: getProcedureImage(p.slug, category.slug),
    }))

  const procedureSchema = generateProcedureSchema({
    title: procedure.title,
    overview: detail ? detail.overview.join(' ') : procedure.overview,
    slug: procedure.slug,
    categorySlug: category.slug,
  })

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Treatments', url: '/treatments' },
    { name: category.name, url: `/treatments/${category.slug}` },
    { name: procedure.title, url: `/treatments/${category.slug}/${procedure.slug}` },
  ])

  const faqSchema =
    detail && detail.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: detail.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ProcedureDetailClient
        category={{
          id: category.id,
          name: category.name,
          nameFr: category.nameFr,
          slug: category.slug,
        }}
        procedure={{
          id: procedure.id,
          title: procedure.title,
          titleFr: procedure.titleFr,
          slug: procedure.slug,
          overview: procedure.overview,
        }}
        detail={detail}
        procedureVisual={procedureVisual}
        siblings={siblings}
      />
    </>
  )
}
