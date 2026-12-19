'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useBooking } from '../../../../components/BookingContext'
import { BOOKING_NAMES, type ServiceData } from '../../../../lib/services-data'

export default function ServicePageClient({
  service,
  serviceNames,
}: {
  service: ServiceData
  serviceNames: Record<string, string>
}) {
  const { openBooking } = useBooking()
  // Every Book button on this page opens the form with this service already picked
  const book = () => openBooking(BOOKING_NAMES[service.slug])
  const dd = service.deepDive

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
            <div className="section-label">{service.title}</div>
            <h1 className="service-hero-h1">{service.headline}</h1>
            <p className="service-hero-sub">{service.subheadline}</p>
            <div className="service-hero-actions">
              <button className="btn-primary" onClick={book}>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                Get a Free Estimate
              </button>
              <a href="tel:3412600331" className="btn-secondary">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.86 19.86 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.86 19.86 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                Call 341-260-0331
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + Before/After */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="service-intro-grid fade-in">
            <div>
              <p className="service-intro-text">{service.intro}</p>

              {/* What's Included */}
              <div className="service-included">
                <h2>What&apos;s Included</h2>
                <ul>
                  {service.whatsIncluded.map((item, i) => (
                    <li key={i}>
                      <svg width="18" height="18" fill="none" stroke="var(--green-bright)" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Clogged vs clear diagram (explainer services) */}
            {dd && !service.beforeAfterPhoto && (
              <div className="service-before-after">
                <div className="service-ba-pair dd-pair">
                  <figure className="service-ba-img dd-diagram">
                    <span className="service-ba-badge before">{dd.diagram.beforeTitle}</span>
                    <img src={dd.diagram.before} alt={`Illustration: ${dd.diagram.beforeText}`} />
                    <figcaption>{dd.diagram.beforeText}</figcaption>
                  </figure>
                  <figure className="service-ba-img dd-diagram">
                    <span className="service-ba-badge after">{dd.diagram.afterTitle}</span>
                    <img src={dd.diagram.after} alt={`Illustration: ${dd.diagram.afterText}`} />
                    <figcaption>{dd.diagram.afterText}</figcaption>
                  </figure>
                </div>
              </div>
            )}

            {/* Before/After */}
            {service.beforeAfterPhoto && (
              <div className="service-before-after">
                <div className="service-ba-pair">
                  <div className="service-ba-img">
                    <span className="service-ba-badge before">Before</span>
                    <img src={service.beforeAfterPhoto.before} alt={`Before - ${service.title}`} />
                  </div>
                  <div className="service-ba-img">
                    <span className="service-ba-badge after">After</span>
                    <img src={service.beforeAfterPhoto.after} alt={`After - ${service.title}`} />
                  </div>
                </div>
                <p className="service-ba-caption">{service.beforeAfterPhoto.caption}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {dd && (
        <>
          {/* Why it matters: sourced reasons */}
          <section className="section" id="why" style={{ background: 'var(--off-white)' }}>
            <div className="container">
              <div className="section-header center fade-in">
                <div className="section-label">{dd.why.label}</div>
                <h2 className="section-title">{dd.why.title}</h2>
                <p className="section-subtitle">{dd.why.intro}</p>
              </div>
              <div className="dd-why-grid fade-in">
                {dd.why.points.map((pt, i) => (
                  <div key={pt.title} className={`dd-why-card dd-tone-${i % 4}`}>
                    <h3>{pt.title}</h3>
                    <p>{pt.text}</p>
                    <div className="dd-sources">
                      {pt.sources.map((src) => (
                        <a key={src.url} href={src.url} target="_blank" rel="noopener noreferrer">{src.label} ↗</a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="dd-photos fade-in">
                {dd.photos.map((ph) => (
                  <figure key={ph.src} className="dd-photo">
                    <img src={ph.src} alt={ph.alt} loading="lazy" />
                    <figcaption>{ph.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="dd-photo-note">Stock photos, shown to explain the problem.</p>
            </div>
          </section>

          {/* How JB does it */}
          <section className="section" style={{ background: 'var(--white)' }}>
            <div className="container">
              <div className="section-header center fade-in">
                <div className="section-label">{dd.process.label}</div>
                <h2 className="section-title">{dd.process.title}</h2>
                <p className="section-subtitle">{dd.process.intro}</p>
              </div>
              <div className="dd-process fade-in">
                {dd.process.steps.map((st, i) => (
                  <div key={st.title} className="dd-process-step">
                    <div className="service-step-num">{i + 1}</div>
                    <div>
                      <h3>{st.title}</h3>
                      <p>{st.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="fade-in" style={{ textAlign: 'center', marginTop: 32 }}>
                <button className="btn-primary" onClick={book}>Book {service.title}</button>
              </div>
            </div>
          </section>

          {/* When to book */}
          <section className="section" style={{ background: 'var(--green-darkest)', color: 'var(--white)' }}>
            <div className="container">
              <div className="section-header center fade-in">
                <div className="section-label" style={{ color: 'var(--yellow)' }}>{dd.timing.label}</div>
                <h2 className="section-title" style={{ color: 'var(--white)' }}>{dd.timing.title}</h2>
              </div>
              <div className="dd-timing fade-in">
                {dd.timing.items.map((t, i) => (
                  <div key={t.when} className="dd-timing-card">
                    <span className={`dd-timing-pill dd-pill-${i % 3}`}>{t.when}</span>
                    <p>{t.why}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* How It Works (services without a detailed process) */}
      {!dd && (
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="section-header center fade-in">
            <h2 className="section-title">How It Works</h2>
          </div>
          <div className="service-steps fade-in">
            {service.howItWorks.map((s) => (
              <div key={s.step} className="service-step">
                <div className="service-step-num">{s.step}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Pricing */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="service-pricing fade-in">
            <div className="service-pricing-content">
              <h2>Pricing</h2>
              <p>{service.pricingContext}</p>
              <button className="btn-primary" onClick={book} style={{ marginTop: 24 }}>
                Get Your Free Estimate →
              </button>
            </div>
            <div className="service-pricing-card">
              <div className="service-pricing-card-inner">
                <h3>Why Choose JB?</h3>
                <ul className="why-jb-list">
                  {[
                    { icon: <svg width="18" height="18" fill="none" stroke="var(--green-bright)" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12l-8 8-8-8V4h8z"/><circle cx="9" cy="9" r="1.3"/></svg>, text: 'Transparent, upfront pricing with no hidden fees' },
                    { icon: <svg width="18" height="18" fill="none" stroke="var(--green-bright)" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>, text: 'Fully insured' },
                    { icon: <svg width="18" height="18" fill="none" stroke="var(--green-bright)" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>, text: 'Same-day estimates available' },
                    { icon: <svg width="18" height="18" fill="none" stroke="var(--green-bright)" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l2.5 5.5 6 .5-4.5 4 1.4 6L12 18l-5.4 3 1.4-6-4.5-4 6-.5z"/></svg>, text: '5.0 star rated on Google' },
                    { icon: <svg width="18" height="18" fill="none" stroke="var(--green-bright)" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>, text: 'Locally owned, based in Alameda' },
                  ].map((row, i) => (
                    <li key={i}>
                      <span className="why-jb-icon">{row.icon}</span>
                      {row.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="section-header center fade-in">
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="fade-in" style={{ maxWidth: 720, margin: '0 auto' }}>
            {service.faqs.map((faq, i) => (
              <details key={i} style={{ borderBottom: '1px solid var(--gray-light)', padding: '20px 0' }}>
                <summary style={{
                  fontWeight: 700, fontSize: '1.02rem', cursor: 'pointer', color: 'var(--black)',
                  listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  {faq.q}
                  <span style={{ color: 'var(--green-mid)', fontSize: '1.2rem', flexShrink: 0, marginLeft: 16 }}>+</span>
                </summary>
                <p style={{ marginTop: 12, fontSize: '0.95rem', color: 'var(--gray-mid)', lineHeight: 1.7 }}>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <h2>Ready to Get Started?</h2>
        <p>Get a free, no-obligation estimate for {service.title.toLowerCase()}. Most quotes returned within the hour.</p>
        <button className="btn-white" onClick={book}>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Book Your Free Estimate
        </button>
      </section>

      {/* Related Services */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header center fade-in">
            <h2 className="section-title">Related Services</h2>
          </div>
          <div className="service-related fade-in">
            {service.relatedServices.map((slug) => (
              <Link key={slug} href={`/services/${slug}`} className="service-related-card">
                <h3>{serviceNames[slug]}</h3>
                <span className="service-link">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section" style={{ background: 'var(--off-white)', paddingTop: 60, paddingBottom: 60 }}>
        <div className="container">
          <div className="fade-in" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '0.95rem', color: 'var(--gray-mid)', marginBottom: 16 }}>
              We provide {service.title.toLowerCase()} services across the East Bay, including:
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              {service.relatedAreas.map((area) => (
                <Link
                  key={area}
                  href={`/areas/${area}`}
                  className="area-tag"
                  style={{ padding: '10px 18px' }}
                >
                  {area.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </Link>
              ))}
              <Link href="/areas" className="area-tag" style={{ padding: '10px 18px' }}>
                + All Service Areas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}