import { Metadata } from 'next'
import Link from 'next/link'
import { AREAS_DATA } from '../../../lib/areas-data'
import { AREA_LOCAL, COUNTY_ORDER, GUIDE_CITIES } from '../../../lib/areas-local'
import { BASE_URL, businessSchema } from '../../../lib/business-schema'

const TITLE = 'Service Areas | East Bay Lawn Care & Junk Removal | JB Lawn Care'
const DESCRIPTION =
  'Every city JB Lawn Care & Hauling serves across Alameda and Contra Costa counties, plus San Francisco, Daly City and Vallejo, with each city\'s free bulky pickup rules.'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/areas' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${BASE_URL}/areas`, siteName: 'JB Lawn Care & Hauling', locale: 'en_US', type: 'website' },
}

const FAQS = [
  {
    q: 'What areas does JB Lawn Care & Hauling serve?',
    a: `JB is based in Alameda and works across the East Bay in Alameda and Contra Costa counties, from Richmond and Berkeley down through Oakland, Hayward and Fremont and out to Walnut Creek, Concord, Pleasanton and Dublin. JB also serves San Francisco, Daly City and Vallejo. Each city below has its own page with local pickup rules.`,
  },
  {
    q: 'What if my city is not listed?',
    a: 'Call 341-260-0331. The crew covers many nearby neighborhoods and unincorporated areas that do not have their own page, and will tell you right away whether your address is in range.',
  },
  {
    q: 'Should I use my city\'s free bulky pickup or hire JB?',
    a: 'Use the free city pickup when your items fit its limits and you can wait for the appointment. Hire JB when the pile is bigger than the city takes, the items are heavy or need carrying out of the house, or you need it gone this week.',
  },
]

export default function AreasHub() {
  const areas = Object.values(AREAS_DATA)
  const byCounty = COUNTY_ORDER.map((county) => ({
    county,
    cities: areas.filter((a) => AREA_LOCAL[a.slug]?.county === county),
  })).filter((g) => g.cities.length > 0)
  const countyCount = new Set([...byCounty.map((g) => g.county), ...GUIDE_CITIES.map((c) => c.county)]).size

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      businessSchema(),
      {
        '@type': 'ItemList',
        name: 'JB Lawn Care & Hauling service areas',
        itemListElement: areas.map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${a.city}, CA`,
          url: `${BASE_URL}/areas/${a.slug}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${BASE_URL}/areas` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="service-hero">
        <div className="container">
          <div className="service-hero-inner">
            <nav aria-label="Breadcrumb" className="area-breadcrumb">
              <Link href="/">Home</Link><span>/</span><span aria-current="page">Service Areas</span>
            </nav>
            <div className="section-label">Service Areas</div>
            <h1 className="service-hero-h1">Where JB Lawn Care &amp; Hauling Works</h1>
            <p className="service-hero-sub">
              Lawn care, yard cleanup, gutter cleaning and junk removal across the East Bay, plus San Francisco, Daly City and Vallejo.
            </p>
            <div className="service-hero-actions">
              <a href="tel:3412600331" className="btn-primary">Call 341-260-0331</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <p className="service-intro-text" style={{ maxWidth: 800, margin: '0 auto 40px', textAlign: 'center' }}>
            JB serves {areas.length + GUIDE_CITIES.length} cities across {countyCount} counties. Each city page covers that city&apos;s own free bulky
            pickup program, the services JB offers there and the neighborhoods the crew works in.
          </p>

          {byCounty.map((g) => (
            <div key={g.county} className="areas-hub-county">
              <h2>{g.county} <span>{g.cities.length} {g.cities.length === 1 ? 'city' : 'cities'}</span></h2>
              <div className="areas-hub-grid">
                {g.cities.map((a) => (
                  <Link key={a.slug} href={`/areas/${a.slug}`} className="areas-hub-card">
                    <strong>{a.city}</strong>
                    <span>{AREA_LOCAL[a.slug]?.summary}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="areas-hub-county">
            <h2>More Cities With Local Guides <span>{GUIDE_CITIES.length} cities</span></h2>
            <div className="areas-hub-grid">
              {GUIDE_CITIES.map((c) => (
                <Link key={c.city} href={c.href} className="areas-hub-card">
                  <strong>{c.city}</strong>
                  <span>{c.county} lawn care and yard guide</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">Service Area Questions</h2>
          </div>
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            {FAQS.map((f) => (
              <div key={f.q} style={{ borderBottom: '1px solid var(--gray-light)', padding: '20px 0' }}>
                <h3 style={{ fontSize: '1.05rem', marginBottom: 10 }}>{f.q}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--gray-mid)', lineHeight: 1.7 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
