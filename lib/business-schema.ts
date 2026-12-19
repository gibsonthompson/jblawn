import { AREAS_DATA } from './areas-data'
import { AREA_LOCAL, GUIDE_CITIES } from './areas-local'
import { SERVICES_DATA } from './services-data'
import { PROFILE, THUMBTACK_URL } from './reviews'

export const BASE_URL = 'https://www.jblawncareandhauling.com'
export const BUSINESS_ID = `${BASE_URL}/#business`

// The one business entity every page points at. Google and AI answers read this to
// learn who JB is, what it does and where it works, so it must match the Google
// Business Profile and other listings.
export function businessSchema() {
  const cities = [
    ...Object.values(AREAS_DATA).map((a) => ({ name: a.city, county: AREA_LOCAL[a.slug]?.county })),
    ...GUIDE_CITIES.map((g) => ({ name: g.city, county: g.county })),
  ]
  return {
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: 'JB Lawn Care & Hauling',
    legalName: PROFILE.legalName,
    url: BASE_URL,
    telephone: '+1-341-260-0331',
    priceRange: '$$',
    image: `${BASE_URL}/images/gallery/dump-trailer.jpg`,
    founder: { '@type': 'Person', name: PROFILE.owner },
    // Service-area business: city only, no street address (matches the Thumbtack listing)
    address: { '@type': 'PostalAddress', addressLocality: PROFILE.baseCity, addressRegion: 'CA', addressCountry: 'US' },
    numberOfEmployees: { '@type': 'QuantitativeValue', value: PROFILE.employees },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '08:00',
      closes: '20:00',
    },
    paymentAccepted: PROFILE.payments.join(', '),
    areaServed: cities.map((c) => ({
      '@type': 'City',
      name: `${c.name}, CA`,
      ...(c.county && c.county !== 'San Francisco' ? { containedInPlace: { '@type': 'AdministrativeArea', name: `${c.county}, CA` } } : {}),
    })),
    knowsAbout: Object.values(SERVICES_DATA).map((s) => s.title),
    sameAs: [THUMBTACK_URL, 'https://www.instagram.com/jb_lawn_care_and_hauling/'],
  }
}
