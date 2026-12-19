import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AREAS_DATA, AREA_SLUGS } from '../../../../lib/areas-data'
import { AREA_LOCAL } from '../../../../lib/areas-local'
import { SERVICES_DATA } from '../../../../lib/services-data'
import { BASE_URL, BUSINESS_ID, businessSchema } from '../../../../lib/business-schema'
import AreaPageClient from './AreaPageClient'

export function generateStaticParams() {
  return AREA_SLUGS.map((city) => ({ city }))
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const area = AREAS_DATA[params.city]
  if (!area) return {}
  return {
    metadataBase: new URL(BASE_URL),
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: {
      canonical: `/areas/${area.slug}`,
    },
    openGraph: {
      title: area.metaTitle,
      description: area.metaDescription,
      url: `${BASE_URL}/areas/${area.slug}`,
      siteName: 'JB Lawn Care & Hauling',
      locale: 'en_US',
      type: 'website',
    },
  }
}

export default function AreaPage({ params }: { params: { city: string } }) {
  const area = AREAS_DATA[params.city]
  if (!area) notFound()
  const local = AREA_LOCAL[area.slug]
  const url = `${BASE_URL}/areas/${area.slug}`

  // City page = the business's services offered in this city. It points at the one
  // business entity instead of redefining it, so Google sees one business, many cities.
  const city = {
    '@type': 'City',
    name: `${area.city}, CA`,
    ...(local && local.county !== 'San Francisco'
      ? { containedInPlace: { '@type': 'AdministrativeArea', name: `${local.county}, CA` } }
      : {}),
  }

  const faqs = [
    ...(local?.facts || []).map((f) => ({ q: f.q, a: f.a })),
    ...area.faqs,
  ]

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      businessSchema(),
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: area.metaTitle,
        description: area.metaDescription,
        about: { '@id': BUSINESS_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Service',
        name: `Lawn Care, Junk Removal & Hauling in ${area.city}`,
        provider: { '@id': BUSINESS_ID },
        areaServed: city,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `Services in ${area.city}`,
          itemListElement: Object.values(SERVICES_DATA).map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, url: `${BASE_URL}/services/${s.slug}` },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${BASE_URL}/areas` },
          { '@type': 'ListItem', position: 3, name: area.city, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <AreaPageClient area={area} local={local || null} />
    </>
  )
}
