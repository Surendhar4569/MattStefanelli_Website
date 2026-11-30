// SEO Structured Data Generators (Schema.org)
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://drmattstefanelli.com'

export function generateDoctorSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Person', 'Physician'],
    '@id': `${SITE_URL}/#physician`,
    name: 'Dr. Matt Stefanelli',
    alternateName: ['Matthieu Beustes-Stefanelli', 'Dr. Matthieu Stefanelli'],
    honorificPrefix: 'Dr.',
    jobTitle: 'Plastic, Reconstructive and Aesthetic Surgeon, Anatomist',
    description:
      'French and European Board-Certified Plastic, Reconstructive and Aesthetic Surgeon and Anatomist based in Dubai. Scientific Director of iClass Anatomy and pioneer in dynamic definition liposculpture.',
    url: SITE_URL,
    image: `${SITE_URL}/images/dr-matt-stefanelli.jpg`,
    medicalSpecialty: [
      'PlasticSurgery',
      'AnatomicalPathology',
      'DermatologicSurgery'
    ],
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'French Medical Universities & CFCPRE / EBOPRAS Fellow'
    },
    memberOf: [
      {
        '@type': 'Organization',
        name: 'Collège Français de Chirurgie Plastique Reconstructrice et Esthétique (CFCPRE)'
      },
      {
        '@type': 'Organization',
        name: 'European Board of Plastic, Reconstructive and Aesthetic Surgery (EBOPRAS / FEBOPRAS)'
      },
      {
        '@type': 'Organization',
        name: 'International Society of Genital Aesthetic Plastic Surgery (ISGAPS)',
        roleName: 'Secretary'
      },
      {
        '@type': 'Organization',
        name: 'International Society of Reconstructive and Aesthetic Dermatology (ISRAD)',
        roleName: 'Secretary'
      },
      {
        '@type': 'Organization',
        name: 'International Society of Anatomy for Aesthetic Medicine and Surgery (ISAAMS)',
        roleName: 'Co-founder and President'
      }
    ],
    worksFor: {
      '@type': 'MedicalClinic',
      name: 'FMC Medical Center',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Villa 5, Al Wasl Road, Umm Suqeim 3',
        addressLocality: 'Dubai',
        addressCountry: 'AE'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '25.1379751',
        longitude: '55.203172'
      },
      telephone: '+971 52 210 0080'
    },
    sameAs: [
      'https://www.instagram.com/drmattstefanelli/',
      'https://www.youtube.com/@drmattstefanelli',
      'https://iclassanatomy.com/',
      'https://pubmed.ncbi.nlm.nih.gov/?term=Beustes-Stefanelli+M',
      'https://linktr.ee/DRMATTSTEFANELLI'
    ]
  }
}

export function generateProcedureSchema(procedure: {
  title: string
  overview: string
  slug: string
  categorySlug: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: procedure.title,
    description: procedure.overview,
    procedureType: 'SurgicalProcedure',
    url: `${SITE_URL}/treatments/${procedure.categorySlug}/${procedure.slug}`,
    performer: {
      '@type': 'Physician',
      name: 'Dr. Matt Stefanelli, MD, MBA, FEBOPRAS'
    }
  }
}

export function generateFAQSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  }
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`
    }))
  }
}
