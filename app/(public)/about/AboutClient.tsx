'use client'

import { useEffect } from 'react'
import { PROFILE, THUMBTACK_URL } from '../../../lib/reviews'
import Link from 'next/link'
import { useBooking } from '../../../components/BookingContext'

export default function AboutClient() {
  const { openBooking } = useBooking()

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
      {/* Hero */}
      <section className="service-hero">
        <div className="container">
          <div className="service-hero-inner fade-in">
            <div className="section-label">About Us</div>
            <h1 className="service-hero-h1">Built on Hard Work,<br />Not Shortcuts</h1>
            <p className="service-hero-sub">JB Lawn Care &amp; Hauling is a locally owned and operated company serving the East Bay with honest, reliable property services.</p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="fade-in" style={{ maxWidth: 760, margin: '0 auto' }}>
            <h2 className="section-title" style={{ marginBottom: 20 }}>Who We Are</h2>
            <p className="service-intro-text">
              JB Lawn Care &amp; Hauling started the way most good service businesses do, one truck, a strong work ethic, and a commitment to doing the job right. What began as lawn mowing for a handful of neighbors grew into a full-service property maintenance and hauling operation serving homeowners, landlords, and property managers across the East Bay. Owner Jose Bejines runs the business out of Alameda with a three-person crew, and it&apos;s been going for six years.
            </p>
            <p className="service-intro-text" style={{ marginTop: 16 }}>
              We&apos;re not a franchise. We&apos;re not backed by investors. We&apos;re a small, local crew that shows up on time, does quality work, communicates clearly, and charges fair prices. That&apos;s the whole business model, and it&apos;s why our customers keep coming back and referring their friends.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="section-header center fade-in">
            <h2 className="section-title">What We Stand For</h2>
          </div>
          <div className="about-values fade-in">
            {[
              { icon: <svg width="28" height="28" fill="none" stroke="var(--green-mid)" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M9 2h6"/><path d="M12 2v3"/></svg>, title: 'Reliability', desc: 'We show up when we say we will. If something changes, we communicate before you have to ask. No ghosting, no excuses.' },
              { icon: <svg width="28" height="28" fill="none" stroke="var(--green-mid)" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/></svg>, title: 'Transparency', desc: "You'll always know the price before we start. No hidden fees, no surprise charges, no bait-and-switch. The quote is the quote." },
              { icon: <svg width="28" height="28" fill="none" stroke="var(--green-mid)" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M6 11V8a2 2 0 012-2h1V4.5a1.5 1.5 0 013 0V6h2l3 1v5"/><path d="M6 11H4a1 1 0 00-1 1v4a1 1 0 001 1h2"/><path d="M6 11v6l3 2h7a2 2 0 002-2v-3a2 2 0 00-2-2z"/></svg>, title: 'Quality Work', desc: "We don't cut corners. Every lawn gets edged. Every cleanup gets hauled. Every job gets a final walkthrough before we leave." },
              { icon: <svg width="28" height="28" fill="none" stroke="var(--green-mid)" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8.5C12 7 10.5 6 9 6.5 7.5 7 7 9 8 10.5l4 4 4-4c1-1.5.5-3.5-1-4-1.5-.5-3 .5-3 2z"/><path d="M4 14v2a3 3 0 003 3h4"/><path d="M20 14v2a3 3 0 01-3 3h-4"/></svg>, title: 'Respect', desc: 'We treat your property like it matters, because it does. Clean boots, careful equipment handling, and a yard that looks better than when we arrived.' },
            ].map((v) => (
              <div key={v.title} className="service-step">
                <div style={{ marginBottom: 12 }}>{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="fade-in" style={{ maxWidth: 800, margin: '0 auto' }}>
            <div className="section-header center">
              <h2 className="section-title">Why Customers Trust Us</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, textAlign: 'center' }}>
              {[
                { value: '5.0', star: true, label: 'Google Rating' },
                { value: String(PROFILE.yearsInBusiness), star: false, label: 'Years In Business' },
                { value: '100%', star: false, label: 'Fully Insured' },
              ].map((s) => (
                <div key={s.label} style={{ padding: 24, background: 'var(--off-white)', borderRadius: 'var(--radius-lg)' }}>
                  <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: '2rem', color: 'var(--green-bright)', marginBottom: 4, display: 'inline-flex', alignItems: 'center', gap: 4 }}>{s.value}{s.star && <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--yellow)" stroke="var(--yellow)" strokeWidth="1" style={{ verticalAlign: '-3px' }}><path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L12 17.8 6.4 20l1.4-6.2L3 9.5l6.4-.6z"/></svg>}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--gray-mid)', fontWeight: 600 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 32, alignItems: 'center' }}>
              <img src="/images/google-logo.png" alt="Google" style={{ height: 32 }} />
              <a href={THUMBTACK_URL} target="_blank" rel="noopener noreferrer" aria-label="JB Lawn Care & Hauling on Thumbtack"><img src="/images/thumbtack-logo.png" alt="Thumbtack" style={{ height: 32 }} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="section-header center fade-in">
            <h2 className="section-title">Where We Work</h2>
            <p className="section-subtitle">We&apos;re based in Alameda and serve Oakland, Berkeley, Hayward, Fremont, San Francisco, and the entire East Bay. If you&apos;re in the Bay Area, we can probably help.</p>
          </div>
          <div className="fade-in" style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', maxWidth: 800, margin: '0 auto' }}>
            {['Alameda','Oakland','San Francisco','Berkeley','Richmond','Hayward','Fremont','San Leandro','Concord','Walnut Creek','Pleasanton','Dublin'].map((c) => (
              <Link key={c} href={`/areas/${c.toLowerCase().replace(/\s+/g, '-')}`} className="area-tag" style={{ padding: '10px 18px' }}>{c}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <h2>Ready to Work With Us?</h2>
        <p>Get a free estimate for any lawn care, landscaping, or hauling job. No pressure, no obligation.</p>
        <button className="btn-white" onClick={openBooking}>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Book Your Free Estimate
        </button>
      </section>
    </>
  )
}