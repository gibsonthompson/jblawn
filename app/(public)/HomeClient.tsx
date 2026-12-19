'use client'

import { useEffect, useState } from 'react'
import { REVIEWS, PROFILE, THUMBTACK_URL } from '../../lib/reviews'
import { gutterSeason } from '../../lib/season'
import Link from 'next/link'
import { useBooking } from '../../components/BookingContext'
import { db } from '../../lib/admin-db'

type Review = {
  reviewer_name: string | null
  reviewer_location: string | null
  rating: number | null
  review_text: string | null
}

const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

const SERVICES = [
  {
    title: 'Lawn Mowing & Maintenance',
    href: '/services/lawn-mowing',
    description: 'Professional lawn mowing for residential and commercial properties. Weekly, bi-weekly, or one-time cuts including edging, trimming, and blowing. Serving Oakland, Berkeley, Hayward, and surrounding cities.',
    icon: <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="12" width="9" height="5" rx="1"/><circle cx="4.5" cy="19" r="1.5"/><circle cx="8.5" cy="19" r="1.5"/><path d="M11 12l4-6 6 2"/><path d="M15 6l-2-1"/><path d="M3 12V9h4v3"/></svg>,
  },
  {
    title: 'Gutter Cleaning',
    href: '/services/gutter-cleaning',
    description: "Clogged gutters spill rain onto your foundation and siding. We clear every run by hand, check the downspouts drain, and haul all the debris away.",
    icon: <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10l9-6 9 6"/><path d="M2 11h20"/><path d="M4 11v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2"/><path d="M18 14v5"/><path d="M16 21h4"/><path d="M7 17c0 1 .7 2 1.5 2S10 18 10 17s-1.5-3-1.5-3S7 16 7 17z"/></svg>,
  },
  {
    title: 'Landscaping & Sod Installation',
    href: '/services/landscaping',
    description: 'Complete landscape transformations — sod installation, flower beds, hardscaping, and drainage grading. We take East Bay yards from neglected to neighborhood standout.',
    icon: <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3l6 6"/><path d="M18 6l-7 7"/><path d="M11 13l-2 2 1 1 2-2"/><path d="M6 21c0-3 1.5-5 4-5"/><path d="M6 21c0-2-1-3.5-3-4"/><path d="M6 21v-3"/></svg>,
  },
  {
    title: 'Junk Removal & Hauling',
    href: '/services/junk-hauling',
    description: "Same-day junk removal across the East Bay. Old furniture, appliances, construction debris, yard waste — we load it, haul it, and dispose of it. Often cheaper than renting a dumpster.",
    icon: <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M2 16V9l9-2 2 5H2z"/><path d="M13 16v-4h4l3 3v1"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M8 18h7"/></svg>,
  },
  {
    title: 'Yard Cleanup & Debris Removal',
    href: '/services/yard-cleanup',
    description: "Overgrown lot, storm damage, or pre-sale property prep — we clear brush, weeds, branches, and debris so your outdoor space is usable again. Residential and commercial properties.",
    icon: <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M20 4l-8 8"/><path d="M12 12c-1.5 1.5-3.5 2.5-6 2.5"/><path d="M6 14.5L4 20"/><path d="M8 13L7 20"/><path d="M10 12l1 8"/><path d="M12 12v8"/></svg>,
  },
  {
    title: 'Bush & Hedge Trimming',
    href: '/services/bush-trimming',
    description: 'Crisp, clean lines that instantly boost curb appeal. We shape, trim, and maintain your shrubs and hedges so they always look intentional — never neglected.',
    icon: <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l9 9"/><path d="M20 4l-9 9"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M7.5 16.5L11 13M16.5 16.5L13 13"/></svg>,
  },
  {
    title: 'Mulching & Bed Maintenance',
    href: '/services/mulching',
    description: "Fresh mulch, clean edges, weed-free beds. It's one of the fastest ways to make your entire property look polished and well-maintained.",
    icon: <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8l4 8h9l3-6z"/><path d="M16 16l3 3"/><circle cx="8" cy="19" r="2"/><path d="M3 8l-1-2"/></svg>,
  },
  {
    title: '10-Yard Dump Trailer Rental',
    href: '/services/trailer-rental',
    description: "Load it at your own pace. Our 10-yard dump trailer is a flat $550 with drop-off, pickup, up to 7 days, and 1 ton of disposal included.",
    icon: <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M3 15l14-4 3 5H3z"/><path d="M3 15v3h17v-3"/><circle cx="7" cy="20" r="1.6"/><circle cx="16" cy="20" r="1.6"/><path d="M17 11l-1-4"/></svg>,
  },
  {
    title: 'Power Washing',
    href: '/services/power-washing',
    description: "Driveways, siding, decks, patios, fences, and roofs, cleaned right. High-pressure washing for hard surfaces and gentle soft washing for delicate ones. Residential and commercial across the East Bay.",
    icon: <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20v-3h4v-2h4l1-4"/><path d="M12 11l1-4h3l-1 4z"/><path d="M13 7l-3-1"/><path d="M18 8l3-1M18 11l3 0M18 14l3 1"/></svg>,
  },
]

const SERVICE_AREAS = [
  'Oakland', 'San Francisco', 'Berkeley', 'Richmond', 'Hayward', 'Fremont',
  'San Leandro', 'Concord', 'Walnut Creek', 'Pleasanton', 'Dublin', 'Alameda',
]


// Newest blog posts, passed in from the server page so the homepage always shows the latest
export type HomeBlogPost = {
  href: string
  category: string
  image: string | null
  title: string
  excerpt: string
}

const GALLERY_PAIRS = [
  { before: '/images/gallery/newlawn-sod-before.jpg', after: '/images/gallery/newlawn-sod-after.jpg', title: 'New Lawn Sod Install', tag: 'Landscaping' },
  { before: '/images/gallery/sideyard-overgrown-before.jpg', after: '/images/gallery/sideyard-overgrown-after.jpg', title: 'Overgrown Side Yard Cleanup', tag: 'Yard Cleanup' },
  { before: '/images/gallery/ac-sideyard-before.jpg', after: '/images/gallery/ac-sideyard-after.jpg', title: 'Side Yard Weed Removal', tag: 'Yard Cleanup' },
  { before: '/images/gallery/leaf-cleanup-before.jpg', after: '/images/gallery/leaf-cleanup-after.jpg', title: 'Fall Leaf & Street Cleanup', tag: 'Leaf Cleanup' },
  { before: '/images/gallery/garage-cleanout-before.jpg', after: '/images/gallery/garage-cleanout-after.jpg', title: 'Garage Cleanout', tag: 'Junk Hauling' },
  { before: '/images/gallery/backyard-junk-before.jpg', after: '/images/gallery/backyard-junk-after.jpg', title: 'Backyard Cleanout', tag: 'Hauling & Cleanup' },
  { before: '/images/gallery/junk-pad-before.jpg', after: '/images/gallery/junk-pad-after.jpg', title: 'Backyard Junk Removal', tag: 'Junk Hauling' },
  { before: '/images/gallery/front-mulch-before.jpg', after: '/images/gallery/front-mulch-after.jpg', title: 'Front Yard Mulch & Cleanup', tag: 'Landscaping' },
  { before: '/images/gallery/side-mulch-before.jpg', after: '/images/gallery/side-mulch-after.jpg', title: 'Side Yard Mulch Install', tag: 'Landscaping' },
  { before: '/images/gallery/sod-transformation-before.jpg', after: '/images/gallery/sod-transformation-after.jpg', title: 'Backyard Sod Transformation', tag: 'Landscaping' },
  { before: '/images/gallery/mulch-bed-before.jpg', after: '/images/gallery/mulch-bed-after.jpg', title: 'Garden Bed Mulch Refresh', tag: 'Landscaping' },
  { before: '/images/gallery/deck-cleanout-before.jpg', after: '/images/gallery/deck-cleanout-after.jpg', title: 'Deck Cleanout', tag: 'Junk Hauling' },
  { before: '/images/gallery/yard-cleanup-before.jpg', after: '/images/gallery/yard-cleanup-after.jpg', title: 'Yard Cleanup & Sod', tag: 'Lawn Care' },
  { before: '/images/gallery/side-yard-before.jpg', after: '/images/gallery/side-yard-after.jpg', title: 'Side Yard Clearing', tag: 'Yard Cleanup' },
  { before: '/images/gallery/hot-tub-removal-before.jpg', after: '/images/gallery/hot-tub-removal-after.jpg', title: 'Hot Tub Removal', tag: 'Heavy Hauling' },
  { before: '/images/gallery/bush-removal-before.jpg', after: '/images/gallery/bush-removal-after.jpg', title: 'Bush Removal', tag: 'Yard Cleanup' },
  { before: '/images/gallery/overgrown-backyard-before.jpg', after: '/images/gallery/overgrown-backyard-after.jpg', title: 'Overgrown Yard Restoration', tag: 'Lawn Care' },
  { before: '/images/gallery/front-yard-sod-before.jpg', after: '/images/gallery/front-yard-sod-after.jpg', title: 'Front Yard Sod Installation', tag: 'Landscaping' },
]

const PIN_ICON = (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

export default function HomeClient({ blogPosts }: { blogPosts: HomeBlogPost[] }) {
  const { openBooking } = useBooking()
  const [reviews, setReviews] = useState<Review[]>([])
  const season = gutterSeason(new Date().getMonth())

  useEffect(() => {
    // Fetch published reviews from Supabase
    if (db) {
      db.from('jb_reviews')
        .select('reviewer_name, reviewer_location, rating, review_text')
        .eq('review_left', true)
        .order('created_at', { ascending: false })
        .limit(6)
        .then(({ data }) => {
          if (data && data.length > 0) setReviews(data as Review[])
        })
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* FAQ Schema for AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "How much does junk removal cost in the East Bay?", "acceptedAnswer": { "@type": "Answer", "text": "Most junk removal jobs in Oakland, Hayward, and the East Bay range from $150 to $500 depending on volume. JB Lawn Care & Hauling provides free, no-obligation estimates before any work begins." }},
            { "@type": "Question", "name": "Do you offer same-day junk removal?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. JB Lawn Care & Hauling offers same-day junk hauling and removal for most East Bay locations when scheduled before noon. Call 341-260-0331 or book online." }},
            { "@type": "Question", "name": "How often should I have my lawn mowed in the East Bay?", "acceptedAnswer": { "@type": "Answer", "text": "In the East Bay's mild climate, most lawns need weekly mowing from March through October and bi-weekly service during the cooler months." }},
            { "@type": "Question", "name": "What areas does JB Lawn Care serve?", "acceptedAnswer": { "@type": "Answer", "text": "JB Lawn Care & Hauling is based in Alameda and serves Oakland, Berkeley, Richmond, Hayward, Fremont, San Leandro, Concord, Walnut Creek, Pleasanton, Dublin, and the rest of the East Bay." }},
            { "@type": "Question", "name": "Is it cheaper to hire a junk removal company or rent a dumpster?", "acceptedAnswer": { "@type": "Answer", "text": "In most cases, hiring a junk removal crew is cheaper when you factor in dumpster rental fees, permits, disposal costs, and labor." }},
            { "@type": "Question", "name": "Can I rent a dump trailer in the East Bay?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. JB Lawn Care rents a 10-yard dump trailer for a flat $550, including drop-off, pickup, up to 7 days, and 1 ton of disposal. Available from Hayward to Vallejo." }},
            { "@type": "Question", "name": "Do you do power washing in the East Bay?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. JB Lawn Care offers power washing and soft washing for driveways, sidewalks, patios, decks, siding, fences, and roofs, for both homes and businesses across Oakland, Hayward, Fremont, and the East Bay." }},
            { "@type": "Question", "name": "Do you offer gutter cleaning?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. JB Lawn Care cleans gutters for homes across Oakland, Hayward, Fremont, Berkeley, and the East Bay. We clear the gutters by hand, check that the downspouts drain, and haul all the debris away. Free quotes." }},
          ]
        })}}
      />
      {/* Hero */}
      <section className="hero">
        <div className="hero-pattern" />
        <div className="hero-inner" style={{ gridTemplateColumns: '1fr', textAlign: 'center', maxWidth: 800 }}>
          <div className="hero-content" style={{ maxWidth: '100%' }}>
            <h1>East Bay Lawn Care,<br />Junk Removal &amp;<br /><span className="highlight">Hauling Done Right.</span></h1>
            <p style={{ maxWidth: 600, margin: '0 auto 36px' }}>Tired of looking at that overgrown yard or garage full of junk? JB Lawn Care &amp; Hauling provides fast, affordable lawn mowing, junk hauling, yard cleanups, and landscaping services across the East Bay, from its home base in Alameda to Oakland, Hayward, and Fremont. Same-day estimates — just call or book online.</p>
            <div className="hero-actions" style={{ justifyContent: 'center' }}>
              <a href="#" className="btn-primary" onClick={(e) => { e.preventDefault(); openBooking() }}>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                Get Your Free Estimate
              </a>
              <a href="tel:3412600331" className="btn-secondary">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.86 19.86 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.86 19.86 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                Call Now
              </a>
            </div>
            <div className="hero-stats" style={{ justifyContent: 'center' }}>
              <div>
                <div className="hero-stat-value">{PROFILE.yearsInBusiness} Years</div>
                <div className="hero-stat-label">In Business</div>
              </div>
              <div>
                <div className="hero-stat-value" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>5.0 <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--yellow)" stroke="var(--yellow)" strokeWidth="1" style={{ verticalAlign: '-4px' }}><path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L12 17.8 6.4 20l1.4-6.2L3 9.5l6.4-.6z"/></svg></div>
                <div className="hero-stat-label">Google Rating</div>
              </div>
              <div>
                <div className="hero-stat-value">Same-Day</div>
                <div className="hero-stat-label">Estimates Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="trust-bar">
        <div className="trust-bar-inner">
          <div className="trust-item">
            <div className="trust-icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            Fully Insured
          </div>
          <div className="trust-item">
            <div className="trust-icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            </div>
            On-Time, Every Time
          </div>
          <div className="trust-item">
            <div className="trust-icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            Free Estimates
          </div>
          <div className="trust-item" style={{ gap: 16 }}>
            <img src="/images/google-logo.png" alt="Google" style={{ height: 28 }} />
            <img src="/images/thumbtack-logo.png" alt="Thumbtack" style={{ height: 28 }} />
          </div>
        </div>
      </div>

      {/* Seasonal: gutter cleaning */}
      <section className="section season-feature" id="gutter-cleaning">
        <div className="container">
          <div className="season-grid fade-in">
            <div className="season-media">
              <img src="/images/gutters/gutter-clogged-leaves.jpg" alt="A gutter packed with dry leaves and needles under a tree" />
              <span className="season-media-badge">A clogged gutter (stock photo)</span>
            </div>
            <div>
              <div className="section-label" suppressHydrationWarning>{season.eyebrow}</div>
              <h2 className="section-title season-title" suppressHydrationWarning>{season.title}</h2>
              <p className="section-subtitle" style={{ maxWidth: 560 }}>
                When leaves pack a gutter, rain spills over the edge and lands along your foundation instead of going down the downspout. JB clears every gutter by hand, checks each downspout drains, and hauls the debris away.
              </p>
              <div className="season-facts">
                <a className="season-fact season-fact-blue" href="/services/gutter-cleaning#why">About 620 gallons per inch of rain off a 1,000 sq ft roof</a>
                <a className="season-fact season-fact-green" href="/services/gutter-cleaning#why">Alameda County says clean gutters twice a year</a>
                <a className="season-fact season-fact-amber" href="/services/gutter-cleaning#why">Clogged gutters hold water mosquitoes breed in</a>
              </div>
              <div className="season-actions">
                <button className="btn-primary" onClick={() => openBooking('Gutter Cleaning')}>Book Gutter Cleaning</button>
                <Link href="/services/gutter-cleaning" className="btn-secondary season-secondary">How We Clean Gutters</Link>
              </div>
              <p className="season-sources">
                Sources: <a href="https://agrilifetoday.tamu.edu/?p=313689" target="_blank" rel="noopener noreferrer">Texas A&amp;M AgriLife</a>, <a href="https://www.acpwa.org/acpwa-assets/docs/prepare-for-winter-storms/How_to_Be_Winter_Storm_Ready_SIjs.pdf" target="_blank" rel="noopener noreferrer">Alameda County Public Works</a>, <a href="https://mosquitoes.specialdistrict.org/acmad-encourages-alameda-county-residents-to-avoid-invasive-aedes-aegypti-mosquitoes-by-preventing-them-at-home" target="_blank" rel="noopener noreferrer">Alameda County Mosquito Abatement District</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-us">
        <div className="container">
          <div className="why-grid">
            <div className="why-image fade-in">
              <div style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
                <img src="/images/gallery/backyard-sod-showcase.jpg" alt="Lush backyard sod installation with irrigation by JB Lawn Care" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
            <div className="fade-in">
              <div className="section-label">Why Choose JB</div>
              <h2 className="section-title">The East Bay&apos;s Most Reliable<br />Lawn &amp; Hauling Crew</h2>
              <p className="section-subtitle" style={{ marginBottom: 36 }}>Most lawn care companies and junk haulers in Oakland and the East Bay are unreliable. We built our reputation by doing the opposite — showing up, communicating, and doing the job right the first time.</p>
              <div className="why-points">
                {[
                  { title: 'We Show Up When We Say We Will', desc: "No guessing games. You'll get a confirmed time window and a heads-up when we're on the way. If something changes, we communicate — always.", icon: <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/></svg> },
                  { title: 'Transparent, Honest Pricing', desc: 'No hidden fees, no surprise charges. We quote it, you approve it, and that\'s what you pay. Every single time.', icon: <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12l-8 8-8-8V4h8z"/><circle cx="9" cy="9" r="1.3"/></svg> },
                  { title: 'Fully Insured, 5.0 On Google', desc: `You're protected while we work on your property. We're rated 5.0 on Google and ${PROFILE.rating} from ${PROFILE.reviewCount} reviews on Thumbtack, with ${PROFILE.yearsInBusiness} years in business.`, icon: <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg> },
                  { title: 'We Actually Care About the Result', desc: "This isn't a side hustle — it's our livelihood. If you're not happy with the work, we come back and make it right. Period.", icon: <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6"/><path d="M9 9l2 2 4-4"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg> },
                ].map((p) => (
                  <div key={p.title} className="why-point">
                    <div className="why-point-icon">{p.icon}</div>
                    <div>
                      <h4>{p.title}</h4>
                      <p>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section gallery" id="gallery">
        <div className="container">
          <div className="section-header center fade-in">
            <div className="section-label">Our Work</div>
            <h2 className="section-title">See the Difference for Yourself</h2>
            <p className="section-subtitle">Before and after transformations from real jobs across the East Bay. Every project, big or small, gets the same level of attention.</p>
          </div>

          <div className="gallery-grid">
            {GALLERY_PAIRS.slice(0, 6).map((pair) => (
              <div key={pair.title} className="gallery-pair fade-in">
                <div className="gallery-pair-images">
                  <div className="gallery-img-wrap">
                    <span className="gallery-badge before">Before</span>
                    <img src={pair.before} alt={`Before - ${pair.title}`} />
                  </div>
                  <div className="gallery-img-wrap">
                    <span className="gallery-badge after">After</span>
                    <img src={pair.after} alt={`After - ${pair.title}`} />
                  </div>
                </div>
                <div className="gallery-pair-info">
                  <h4>{pair.title}</h4>
                  <span>{pair.tag}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }} className="fade-in">
            <Link href="/gallery" className="btn-primary" style={{ background: 'var(--green-dark)' }}>View Full Gallery →</Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section services" id="services">
        <div className="container">
          <div className="section-header center fade-in">
            <div className="section-label">Our Services</div>
            <h2 className="section-title">Lawn Mowing, Junk Removal &amp;<br />Full Property Cleanups</h2>
            <p className="section-subtitle">From weekly lawn maintenance to same-day junk hauling, we handle every outdoor job East Bay homeowners and property managers need done. No subcontractors — our crew does it all.</p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <Link key={s.href} href={s.href} className="service-card fade-in">
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <span className="service-link">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      

      {/* How It Works */}
      <section className="section process">
        <div className="container">
          <div className="section-header center fade-in">
            <div className="section-label">How It Works</div>
            <h2 className="section-title">From First Call to Finished Job<br />— It&apos;s That Simple</h2>
            <p className="section-subtitle">No runaround. No phone tag. Just a straightforward process that gets your property taken care of fast.</p>
          </div>
          <div className="process-steps fade-in">
            {[
              { num: 1, title: 'Request a Quote', desc: "Book online or give us a call. Tell us what you need and we'll get back to you fast — usually within the hour." },
              { num: 2, title: 'Get Your Estimate', desc: 'We\'ll assess the job, give you a clear price with no hidden fees, and answer any questions you have.' },
              { num: 3, title: 'We Get to Work', desc: "Our crew shows up on time with the right equipment. We handle everything — you don't have to lift a finger." },
              { num: 4, title: 'Enjoy the Results', desc: 'Walk out to a property that looks incredible. Love the work? Set up recurring service and never think about it again.' },
            ].map((s) => (
              <div key={s.num} className="process-step">
                <div className="process-num">{s.num}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Testimonials */}
      <section className="section testimonials">
        <div className="container">
          <div className="section-header center fade-in">
            <div className="section-label">Testimonials</div>
            <h2 className="section-title" style={{ color: 'var(--white)' }}>What Our Customers Are Saying</h2>
            <p className="section-subtitle">Real reviews from customers who hired JB on Thumbtack, where JB is rated {PROFILE.rating} from {PROFILE.reviewCount} reviews.</p>
          </div>
          <div className="testimonials-grid fade-in">
            {(reviews.length > 0 ? reviews : REVIEWS.slice(0, 6).map(r => ({ reviewer_name: r.name, reviewer_location: `Hired on Thumbtack · ${r.service}`, rating: 5, review_text: r.text }))).map((t, i) => {
              const name = t.reviewer_name || 'Customer'
              const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
              const stars = '★'.repeat(t.rating || 5)
              return (
                <div key={i} className="testimonial-card">
                  <div className="testimonial-stars">{stars}</div>
                  <blockquote>&ldquo;{t.review_text}&rdquo;</blockquote>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{initials}</div>
                    <div>
                      <div className="testimonial-name">{name}</div>
                      {t.reviewer_location && <div className="testimonial-loc">{t.reviewer_location}</div>}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <a href={THUMBTACK_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">Read All {PROFILE.reviewCount} Reviews On Thumbtack</a>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section areas" id="areas">
        <div className="container">
          <div className="section-header center fade-in">
            <div className="section-label">Where We Work</div>
            <h2 className="section-title">Lawn Care &amp; Junk Removal<br />Across the East Bay</h2>
            <p className="section-subtitle">We provide lawn mowing, junk hauling, landscaping, and yard cleanup services throughout Oakland, the East Bay, and surrounding communities. Don&apos;t see your city? Call us — we probably cover your area.</p>
          </div>
          <div className="areas-grid fade-in">
            {SERVICE_AREAS.map((area) => (
              <Link key={area} href={`/areas/${area.toLowerCase().replace(/\s+/g, '-')}`} className="area-tag">
                {PIN_ICON}
                {area}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dump Trailer Rental */}
      <section className="section trailer-rental">
        <div className="container">
          <div className="trailer-grid">
            <div className="trailer-image fade-in">
              <img src="/images/gallery/dump-trailer.jpg" alt="JB Lawn Care 10-yard dump trailer for rent" />
            </div>
            <div className="fade-in">
              <div className="section-label">Equipment Rental</div>
              <h2 className="section-title" style={{ color: 'var(--white)' }}>10-Yard Dump Trailer for Rent</h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: 8 }}>
                Taking on a project yourself? Our heavy-duty 10-yard dump trailer handles junk, yard debris, construction waste, and more. We drop it off, you fill it up, we haul it away.
              </p>
              <p className="trailer-area">Serving <strong>Hayward to Vallejo</strong> — and everywhere in between.</p>
              <div className="trailer-pricing">
                <div className="trailer-price-card featured">
                  <div className="trailer-price">$550<span style={{ fontSize: '1rem', fontFamily: 'var(--font-body)', opacity: 0.7 }}> flat</span></div>
                  <div className="trailer-price-label">Drop-Off, Pickup &amp; 1 Ton Included</div>
                  <div className="trailer-price-details">We drop it off, you fill it, we haul it away. Keep it up to 7 days. The first ton of disposal is included.</div>
                </div>
              </div>
              <div style={{ marginTop: 32 }}>
                <button className="btn-primary" onClick={() => openBooking()} style={{ boxShadow: '0 6px 20px rgba(245,214,35,0.3)' }}>
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  Reserve Your Trailer
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <h2>Need Lawn Care or Junk Removal<br />in the East Bay?</h2>
        <p>Get a free, no-obligation estimate for any lawn, landscaping, or hauling job. Most quotes are returned within the hour — same-day service available.</p>
        <button className="btn-white" onClick={() => openBooking()}>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Book Your Free Estimate
        </button>
      </section>

      {/* FAQ Section — AEO Optimized */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header center fade-in">
            <div className="section-label">FAQ</div>
            <h2 className="section-title">Common Questions About Our Services</h2>
          </div>
          <div className="fade-in" style={{ maxWidth: 720, margin: '0 auto' }}>
            {[
              {
                q: 'How much does junk removal cost in the East Bay?',
                a: 'Most junk removal jobs in Oakland, Hayward, and the East Bay range from $150 to $500 depending on volume. We provide free, no-obligation estimates before any work begins — you\'ll know the exact price upfront with no hidden fees.',
              },
              {
                q: 'Do you offer same-day junk removal?',
                a: 'Yes. We offer same-day junk hauling and removal for most East Bay locations when scheduled before noon. Call 341-260-0331 or book online for availability.',
              },
              {
                q: 'How often should I have my lawn mowed?',
                a: 'In the East Bay\'s mild climate, most lawns need weekly mowing from March through October and bi-weekly service during the cooler months. We offer flexible scheduling — weekly, bi-weekly, or one-time service.',
              },
              {
                q: 'What areas do you serve?',
                a: 'We\'re based in Alameda and provide lawn care, junk removal, landscaping, and hauling services across Oakland, Berkeley, Richmond, Hayward, Fremont, San Leandro, Concord, Walnut Creek, Pleasanton, Dublin, and the rest of the East Bay.',
              },
              {
                q: 'Is it cheaper to hire a junk removal company or rent a dumpster?',
                a: 'In most cases, hiring a junk removal crew is cheaper when you factor in dumpster rental fees, permits, disposal costs, and your own labor. Our crew handles all the heavy lifting and disposal — you don\'t have to do anything.',
              },
              {
                q: 'Can I rent a dump trailer instead?',
                a: 'Yes. Our 10-yard dump trailer is a flat $550 with drop-off, pickup, up to 7 days, and 1 ton of disposal included. Available from Hayward to Vallejo.',
              },
              {
                q: 'Do you do power washing?',
                a: 'Yes. We offer power washing and soft washing for driveways, sidewalks, patios, decks, siding, fences, and roofs, for both homes and businesses across Oakland, Hayward, Fremont, and the East Bay. Hard surfaces get high-pressure washing and delicate ones get gentle soft washing so nothing is damaged.',
              },
              {
                q: 'Do you offer gutter cleaning?',
                a: 'Yes. JB Lawn Care cleans gutters for homes across Oakland, Hayward, Fremont, Berkeley, and the East Bay. We clear the gutters by hand, check that the downspouts drain, and haul all the debris away. Free quotes.',
              },
            ].map((faq, i) => (
              <details key={i} style={{
                borderBottom: '1px solid var(--gray-light)',
                padding: '20px 0',
              }}>
                <summary style={{
                  fontWeight: 700,
                  fontSize: '1.02rem',
                  cursor: 'pointer',
                  color: 'var(--black)',
                  listStyle: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  {faq.q}
                  <span style={{ color: 'var(--green-mid)', fontSize: '1.2rem', flexShrink: 0, marginLeft: 16 }}>+</span>
                </summary>
                <p style={{
                  marginTop: 12,
                  fontSize: '0.95rem',
                  color: 'var(--gray-mid)',
                  lineHeight: 1.7,
                }}>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="section blog-preview">
        <div className="container">
          <div className="section-header center fade-in">
            <div className="section-label">Resources</div>
            <h2 className="section-title">Lawn Care Tips &amp; Hauling Guides</h2>
            <p className="section-subtitle">Practical advice from our crew to help East Bay homeowners maintain their properties and make smarter decisions about outdoor services.</p>
          </div>
          <div className="blog-grid fade-in">
            {blogPosts.map((post) => (
              <Link key={post.href} href={post.href} className="blog-card">
                <div className="blog-thumb" style={{ position: 'relative', padding: 0, overflow: 'hidden' }}>
                  {post.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={post.image} alt={post.title} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}
                  <span style={{ position: 'absolute', top: 12, left: 12, zIndex: 1, background: 'rgba(27,77,10,0.92)', color: '#fff', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.02em', padding: '5px 12px', borderRadius: 6 }}>{post.category}</span>
                </div>
                <div className="blog-body">
                  <div className="blog-category">{post.category}</div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }} className="fade-in">
            <Link href="/blog" className="btn-primary" style={{ background: 'var(--green-dark)' }}>Read More on the Blog →</Link>
          </div>
        </div>
      </section>
    </>
  )
}