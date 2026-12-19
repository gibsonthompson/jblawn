import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SERVICES_DATA, SERVICE_SLUGS, SERVICE_NAMES } from '../../../../lib/services-data'
import ServicePageClient from './ServicePageClient'
import { BASE_URL, BUSINESS_ID, businessSchema } from '../../../../lib/business-schema'

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = SERVICES_DATA[params.slug]
  if (!service) return {}
  const image = service.deepDive?.photos[0]?.src || service.beforeAfterPhoto?.after
  return {
    metadataBase: new URL(BASE_URL),
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${BASE_URL}/services/${service.slug}`,
      siteName: 'JB Lawn Care & Hauling',
      locale: 'en_US',
      type: 'website',
      ...(image ? { images: [{ url: image }] } : {}),
    },
  }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = SERVICES_DATA[params.slug]
  if (!service) notFound()

  const url = `${BASE_URL}/services/${service.slug}`
  const image = service.deepDive?.photos[0]?.src || service.beforeAfterPhoto?.after
  // One business entity (same @id as the homepage), with this page's service pointing at it
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      businessSchema(),
      {
        "@type": "Service",
        "name": service.title,
        "serviceType": service.title,
        "url": url,
        "description": service.metaDescription,
        ...(image ? { "image": `${BASE_URL}${image}` } : {}),
        "provider": { "@id": BUSINESS_ID },
        "areaServed": { "@type": "AdministrativeArea", "name": "East Bay, CA" },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": service.title, "item": url },
        ],
      },
    ],
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ServicePageClient service={service} serviceNames={SERVICE_NAMES} />
    </>
  )
}