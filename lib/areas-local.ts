// Real, sourced local facts for each service area page. Every item links to the
// city or hauler page it came from, so each city page says something no other page does.
// Checked Dec 2026. Programs change, so re-check a source before quoting a number.

export type LocalFact = {
  q: string // the question a resident actually asks
  a: string // the answer, first sentence answers it outright
  source: { label: string; url: string }
}

export type AreaLocal = {
  county: string
  water: string // who supplies most homes' water
  summary: string // one line for the service-area hub page
  facts: LocalFact[]
}

export const COUNTY_ORDER = [
  'Alameda County',
  'Contra Costa County',
  'San Francisco',
  'San Mateo County',
  'Solano County',
]

export const AREA_LOCAL: Record<string, AreaLocal> = {
  oakland: {
    county: 'Alameda County',
    water: 'EBMUD',
    summary: 'Free WM bulky pickup and Davis Street drop-off for every resident, renters included.',
    facts: [
      {
        q: 'Does Oakland have free bulky item pickup?',
        a: 'Yes. Every Oakland resident, renters included, gets at least one free curbside bulky pickup a year from Waste Management, and homes in buildings of four units or fewer can get a second. Call 1-888-WM-BULKY to schedule.',
        source: { label: 'City of Oakland: Bulky Pickup', url: 'https://oaklandca.gov/services/bbp' },
      },
      {
        q: 'Can Oakland residents drop off junk for free?',
        a: 'Yes. Each resident can make one free drop-off a year of up to four cubic yards at the Davis Street Resource Recovery Complex in San Leandro, by appointment. The city also runs free Bulky Block Party drop-off events at 7101 Edgewater Drive.',
        source: { label: 'City of Oakland: Legal Dumping Services', url: 'https://www.oaklandca.gov/My-Household/Waste-and-Recycling/Legal-Dumping-Services' },
      },
      {
        q: 'Is there a rebate for replacing a lawn in Oakland?',
        a: 'Most Oakland homes get water from EBMUD, which pays $1 to $2 per square foot to replace a watered lawn with low-water plants, up to $2,000. You must get approval before removing any grass.',
        source: { label: 'JB guide: EBMUD lawn conversion rebate', url: '/blog/lawn-conversion-rebate-east-bay' },
      },
    ],
  },

  hayward: {
    county: 'Alameda County',
    water: 'Hayward Water System',
    summary: 'Two free WM bulky pickups a year, plus a free self-haul coupon for Davis Street.',
    facts: [
      {
        q: 'How many free bulky pickups do Hayward residents get?',
        a: 'Up to two a year. Waste Management picks up bulky items for Hayward homes from single-family through fourplexes at no extra charge. Call (510) 537-5500 to schedule.',
        source: { label: 'City of Hayward: Bulky Item Pickup', url: 'https://hayward-ca.gov/services/city-services/bulky-item-pickup' },
      },
      {
        q: 'Can I take junk to the dump for free in Hayward?',
        a: 'Each Hayward household can get one self-haul coupon a year for free disposal of up to two cubic yards of garbage at the Davis Street Transfer Station in San Leandro. Request it from WM at (510) 537-5500.',
        source: { label: 'City of Hayward: Items too big for your trash can', url: 'https://hayward-ca.gov/node/17976' },
      },
    ],
  },

  fremont: {
    county: 'Alameda County',
    water: 'Alameda County Water District',
    summary: 'Two free Republic bulky pickups a year, up to 8 cubic yards each.',
    facts: [
      {
        q: 'Does Fremont have free bulky item pickup?',
        a: 'Yes. Homes with their own curbside garbage service get two free bulky pickups a year from Republic Services, up to eight cubic yards each. No single item can weigh over 150 pounds or be longer than 4 feet. Call (510) 657-3500.',
        source: { label: 'City of Fremont: Prevent Illegal Dumping', url: 'https://fremont.gov/government/departments/environmental-services/illegal-dumping/prevent-illegal-dumping' },
      },
      {
        q: 'Where can Fremont residents drop off garbage and yard waste?',
        a: 'Fremont residents with proof of residency can drop off garbage, recycling and yard waste for free at the Fremont Recycling and Transfer Station, 41149 Boyce Road.',
        source: { label: 'Republic Services: Fremont', url: 'https://www.republicservices.com/municipality/fremont-ca' },
      },
    ],
  },

  berkeley: {
    county: 'Alameda County',
    water: 'EBMUD',
    summary: 'One free city bulky pickup a year for 1 to 4 unit buildings, collected on Wednesdays.',
    facts: [
      {
        q: 'Does Berkeley pick up bulky items for free?',
        a: 'Yes, once a year. Owners of 1 to 4 unit buildings can schedule one free bulky pickup of up to 3 cubic yards, collected on Wednesdays. Call the City at (510) 981-7270. Extra volume is charged per cubic yard.',
        source: { label: 'City of Berkeley: Bulky Waste', url: 'https://berkeleyca.gov/city-services/trash-recycling/pre-paid-bags-bulky-waste-and-mattress-recycling' },
      },
      {
        q: 'What can\'t go in a Berkeley bulky pickup?',
        a: 'Hazardous waste, including treated wood, motor oil, pesticides, cleaners and paint. Those go to a household hazardous waste facility. Extra trash and plant debris between pickups go in City pre-paid bags.',
        source: { label: 'City of Berkeley: Bulky Waste', url: 'https://berkeleyca.gov/city-services/trash-recycling/pre-paid-bags-bulky-waste-and-mattress-recycling' },
      },
    ],
  },

  'san-leandro': {
    county: 'Alameda County',
    water: 'EBMUD',
    summary: 'Home of the Davis Street complex, with free mattress drop-off for county residents.',
    facts: [
      {
        q: 'Where can I drop off a mattress for free near San Leandro?',
        a: 'At WM\'s Davis Street Resource Recovery Complex, 2615 Davis Street in San Leandro. Alameda County residents can bring up to five mattresses or box springs a day for free.',
        source: { label: 'WM: Davis Street Transfer Station', url: 'https://www.wm.com/us/en/facility/davis-street-transfer-station-san-leandro/additional-information' },
      },
      {
        q: 'Is there a lawn replacement rebate in San Leandro?',
        a: 'Most San Leandro homes get water from EBMUD, which pays $1 to $2 per square foot to replace a watered lawn with low-water plants, up to $2,000. Approval comes first, before any grass comes out.',
        source: { label: 'JB guide: EBMUD lawn conversion rebate', url: '/blog/lawn-conversion-rebate-east-bay' },
      },
    ],
  },

  'union-city': {
    county: 'Alameda County',
    water: 'Alameda County Water District',
    summary: 'Two free Republic bulky pickups a year for single-family homes.',
    facts: [
      {
        q: 'How do I get a bulky pickup in Union City?',
        a: 'Single-family homes get two free curbside bulky pickups a year from Republic Services. Call (510) 657-3500 at least two weeks ahead.',
        source: { label: 'Republic Services: Union City', url: 'https://www.republicservices.com/municipality/union-city-ca' },
      },
    ],
  },

  'castro-valley': {
    county: 'Alameda County',
    water: 'EBMUD',
    summary: 'One free CVSan Bulky & Reuse pickup a year through ACI.',
    facts: [
      {
        q: 'Does Castro Valley have free bulky pickup?',
        a: 'Yes, once a year. Castro Valley Sanitary District homes, single-family and multi-family, get one on-call Bulky & Reuse Pick-Up a year through Alameda County Industries, which tries to reuse items before recycling or disposal.',
        source: { label: 'CVSan: Bulky & Reuse Pick-Up', url: 'https://cvsan.org/zero_waste/collection_and_curbside_services/bulky_and_reuse_pickup.php' },
      },
    ],
  },

  'san-lorenzo': {
    county: 'Alameda County',
    water: 'EBMUD',
    summary: 'Two free Oro Loma bulky pickups a year.',
    facts: [
      {
        q: 'How many bulky pickups do San Lorenzo homes get?',
        a: 'Oro Loma Sanitary District customers with trash service get two free on-call bulky collections each calendar year.',
        source: { label: 'Oro Loma Sanitary District: Bulky Collection', url: 'https://orolomasanitarydistrict.ca.gov/bulky-collection' },
      },
    ],
  },

  alameda: {
    county: 'Alameda County',
    water: 'EBMUD',
    summary: 'One free ACI on-call cleanup a year for every household, apartments included.',
    facts: [
      {
        q: 'Does the City of Alameda have a free cleanup pickup?',
        a: 'Yes. Alameda County Industries gives every single-family and multi-family household one free on-call cleanup a year. Call ACI at (510) 483-1400. Set reusable items apart and label them "Reuse."',
        source: { label: 'City of Alameda: Annual Bulky Clean-up', url: 'https://www.alamedaca.gov/Shortcut-Content/News-Media/Alameda\u2019s-Annual-Waste-and-Bulky-Item-Clean-up-Program-Expanded' },
      },
    ],
  },

  pleasanton: {
    county: 'Alameda County',
    water: 'City of Pleasanton',
    summary: 'Up to three Pleasanton Garbage Service bulky pickups a year.',
    facts: [
      {
        q: 'How do I schedule a bulky pickup in Pleasanton?',
        a: 'Single-family homes can schedule a bulky pickup up to three times a year with Pleasanton Garbage Service. Call (925) 846-2042 seven business days ahead and set items out by 6 a.m.',
        source: { label: 'City of Pleasanton: PGS service mailer', url: 'https://www.cityofpleasantonca.gov/assets/your-community/garbage-recycling/cop-sb1383-mailer-14apr22-final-file-v4.pdf' },
      },
    ],
  },

  dublin: {
    county: 'Alameda County',
    water: 'Dublin San Ramon Services District',
    summary: 'Three free AVI large-item pickups a year for single-family homes.',
    facts: [
      {
        q: 'Does Dublin offer free large item pickup?',
        a: 'Yes. Amador Valley Industries gives single-family homes three free on-call large item pickups a year. Call AVI at (925) 479-9545. Apartment managers schedule pickups for their tenants.',
        source: { label: 'City of Dublin: E-Waste and Large Items', url: 'https://www.dublin.ca.gov/2661/Electronic-Waste-Household-Hazardous-Was' },
      },
    ],
  },

  richmond: {
    county: 'Contra Costa County',
    water: 'EBMUD',
    summary: 'Up to three free Republic bulky pickups a year for homes up to fourplexes.',
    facts: [
      {
        q: 'How many free bulky pickups do Richmond residents get?',
        a: 'Up to three a year. Richmond homes from single-family through fourplexes can schedule up to three bulky waste pickups at no charge each calendar year. Call Republic Services at (510) 262-7100.',
        source: { label: 'City of Richmond: Residential Services', url: 'https://richmondca.gov/1718/Residential' },
      },
      {
        q: 'Where can Richmond residents self-haul junk?',
        a: 'Golden Bear Transfer Station at 1 Parr Blvd in Richmond takes self-hauled trash and bulky items for a fee.',
        source: { label: 'Republic Services: Richmond', url: 'https://www.republicservices.com/municipality/Richmond-ca' },
      },
    ],
  },

  concord: {
    county: 'Contra Costa County',
    water: 'Contra Costa Water District',
    summary: 'Hauler, cart rules and on-call service details listed on RE:Source.',
    facts: [
      {
        q: 'Who do Concord residents call about curbside pickup?',
        a: 'Concord\'s curbside garbage, recycling and organics service, including any on-call cleanups, comes through the city\'s franchise hauler. RE:Source lists Concord\'s hauler contact and what goes in each cart.',
        source: { label: 'RE:Source: Concord curbside service', url: 'https://resource.stopwaste.org/curbside/concord' },
      },
    ],
  },

  'walnut-creek': {
    county: 'Contra Costa County',
    water: 'EBMUD',
    summary: 'RecycleSmart Reuse & Cleanup Days twice a year plus free on-call service.',
    facts: [
      {
        q: 'Does Walnut Creek have a cleanup day for bulky items?',
        a: 'Yes. Walnut Creek\'s waste service is run by RecycleSmart, which holds Reuse & Cleanup Days twice a year by neighborhood and offers free on-call curbside services. Call Republic Services at 925.685.4711.',
        source: { label: 'Republic Services: RecycleSmart', url: 'https://www.republicservices.com/locations/california/walnut-creek' },
      },
    ],
  },

  'san-francisco': {
    county: 'San Francisco',
    water: 'SFPUC',
    summary: 'Two free Recology bulky collections a year for buildings of 5 units or fewer.',
    facts: [
      {
        q: 'How many free bulky pickups do San Francisco residents get?',
        a: 'Buildings with five units or fewer get two free curbside bulky item collections a year from Recology, and each unit in a larger building gets one. Call (415) 330-1300 about two weeks ahead.',
        source: { label: 'Recology San Francisco: Bulky Items', url: 'https://www.recology.com/recology-san-francisco/bulky-items/' },
      },
      {
        q: 'Where can I drop off a mattress in San Francisco?',
        a: 'Free at the Recology Transfer Station, 501 Tunnel Avenue, or through a Recology bulky item pickup.',
        source: { label: 'SF Environment: Mattresses', url: 'https://www.sfenvironment.org/sfrecycles/item/mattresses-box-springs-unusable' },
      },
    ],
  },

  'daly-city': {
    county: 'San Mateo County',
    water: 'Daly City Water',
    summary: 'One free Republic bulky goods collection a year, renewing January 1.',
    facts: [
      {
        q: 'Does Daly City have free bulky pickup?',
        a: 'Yes, one a year. Daly City residents get one free on-call bulky goods collection from Republic Services. Schedule at least two weeks ahead at (650) 756-1130.',
        source: { label: 'City of Daly City: Republic Services', url: 'https://dalycity.org/1139/Republic-Services' },
      },
    ],
  },

  vallejo: {
    county: 'Solano County',
    water: 'City of Vallejo',
    summary: 'Four free Recology bulky pickups a year, up to 2 cubic yards each.',
    facts: [
      {
        q: 'How many free bulky pickups do Vallejo homes get?',
        a: 'Four a year. Single-family homes get four free curbside bulky item pickups each calendar year, up to two cubic yards each. Call Recology Vallejo at (707) 552-3110.',
        source: { label: 'City of Vallejo: Bulky Item Collection', url: 'https://www.cityofvallejo.net/our_city/departments_divisions/public_works_department/recycling/residential_services/bulky_item_collection' },
      },
    ],
  },
}

// Cities JB covers with a local blog guide but no service area page yet
export const GUIDE_CITIES: { city: string; county: string; href: string }[] = [
  { city: 'Emeryville', county: 'Alameda County', href: '/blog/lawn-care-emeryville-ca' },
  { city: 'Livermore', county: 'Alameda County', href: '/blog/lawn-care-livermore-ca' },
  { city: 'Lafayette', county: 'Contra Costa County', href: '/blog/lawn-care-lafayette-ca' },
  { city: 'Orinda', county: 'Contra Costa County', href: '/blog/lawn-care-orinda-ca' },
  { city: 'San Ramon', county: 'Contra Costa County', href: '/blog/lawn-care-san-ramon-ca' },
  { city: 'Antioch', county: 'Contra Costa County', href: '/blog/lawn-care-antioch-ca' },
  { city: 'Pittsburg', county: 'Contra Costa County', href: '/blog/lawn-care-pittsburg-ca' },
  { city: 'Milpitas', county: 'Santa Clara County', href: '/blog/lawn-care-milpitas-ca' },
]
