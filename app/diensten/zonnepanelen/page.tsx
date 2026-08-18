'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Sun } from 'lucide-react'
import VideoModal from '@/components/VideoModal'
import WaarumSunSolutionsSection from '@/components/WaarumSunSolutionsSection'
import AIKOSection from '@/components/AIKOSection'

const EASE = [0.22, 1, 0.36, 1] as const


const steps = [
  { n: '01', title: 'Gratis dakanalyse', desc: 'We analyseren uw dak, oriëntatie, schaduw en verbruiksprofiel om het optimale systeem te dimensioneren.' },
  { n: '02', title: 'Offerte op maat', desc: 'U ontvangt binnen 48u een gedetailleerde offerte met systeemontwerp, opbrengstberekening en terugverdientijd.' },
  { n: '03', title: 'Netaanvraag & installatie', desc: 'Wij regelen de netaanvraag bij de netbeheerder. Onze installateurs voeren het werk vakkundig uit in 1-2 dagen.' },
  { n: '04', title: 'Oplevering & monitoring', desc: 'AREI-keuring, inbedrijfstelling en technische briefing. Daarna monitort u alles via de app.' },
]

const faqs = [
  { q: 'Hoelang duurt de installatie?', a: 'Voor een standaard gezinssysteem (6–12 kWp) rekenen wij op 1 tot 2 werkdagen. Grotere of complexere projecten kunnen 3 tot 4 dagen duren.' },
  { q: 'Welke subsidies zijn er voor zonnepanelen?', a: 'In Vlaanderen kunt u aanspraak maken op verhoogde capaciteitsvergoeding via de distributienetbeheerder. Wij begeleiden u in elk premie- en subsidietraject.' },
  { q: 'Wat is de terugverdientijd?', a: 'Gemiddeld liggen we op 5 à 7 jaar voor een gezinssysteem, afhankelijk van uw verbruik en systeemgrootte. Na de terugverdientijd is de opbrengst volledig winst.' },
  { q: 'Werken panelen ook bij bewolkt weer?', a: 'Ja. Moderne zonnepanelen produceren ook bij bewolking en diffuus licht. De opbrengst is lager dan bij volle zon, maar de panelen stoppen nooit volledig.' },
  { q: 'Kan ik later een batterij bijplaatsen?', a: 'Absoluut. Wij installeren elk systeem batterij-ready. U kunt op elk moment een Sigenergy thuisbatterij bijplaatsen zonder extra bekabelingswerken.' },
]

const schemaData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://sunsolutions.be#business',
      'name': 'SunSolutions',
      'description': 'Sigenergy Gold Installer. Zonnepanelen installatie in heel Vlaanderen.',
      'url': 'https://sunsolutions.be',
      'telephone': '+32 (0)470294423',
      'email': 'jens@sunsolutions.be',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Berkenlaan 104',
        'addressLocality': 'Harelbeke',
        'postalCode': '8530',
        'addressCountry': 'BE',
      },
      'areaServed': {
        '@type': 'Region',
        'name': 'Vlaanderen',
      },
      'image': 'https://sunsolutions.be/Images/logo/logo-full.png',
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.9',
        'ratingCount': '130',
        'bestRating': '5',
      },
    },
    {
      '@type': 'Service',
      '@id': 'https://sunsolutions.be/diensten/zonnepanelen#service',
      'name': 'Zonnepanelen Installatie',
      'description': 'Professionele installatie van AIKO NEOSTAR zonnepanelen met 25 jaar productgarantie + 30 jaar opbrengstgarantie.',
      'areaServed': 'Vlaanderen',
      'provider': {
        '@type': 'LocalBusiness',
        '@id': 'https://sunsolutions.be#business',
      },
      'offers': [
        {
          '@type': 'Offer',
          'name': 'Starter · 6 kWp',
          'price': '6500',
          'priceCurrency': 'EUR',
          'description': '6 × AIKO NEOSTAR panelen, string omvormer, AREI-keuring',
        },
        {
          '@type': 'Offer',
          'name': 'Familie · 10 kWp',
          'price': '10200',
          'priceCurrency': 'EUR',
          'description': '10 × AIKO NEOSTAR panelen, hybride omvormer, batterij-ready',
        },
        {
          '@type': 'Offer',
          'name': 'Premium · 15+ kWp',
          'price': 'Maatwerk',
          'priceCurrency': 'EUR',
          'description': 'Maatwerk dakanalyse, optimale systeemkeuze',
        },
      ],
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.9',
        'ratingCount': '130',
        'bestRating': '5',
      },
    },
  ],
}

export default function ZonnepanelenPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      {/* Hero */}
      <section
        className="page-hero"
        style={{ background: 'radial-gradient(ellipse 70% 55% at 70% 50%, rgba(201,168,76,0.08) 0%, transparent 55%), linear-gradient(135deg, #0d1220 0%, #0a0c10 100%)' }}
      >
        <motion.div className="page-hero-orb" style={{ width: 480, height: 480, background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)', top: '-20%', right: '5%' }} animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 12, repeat: Infinity }} />
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <div className="page-hero-grid">
              {/* LEFT: text content */}
              <div>
                <div className="page-hero-eyebrow label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Sun size={14} strokeWidth={1.5} /> Dienst — Zonnepanelen</div>
                <h1 className="page-hero-title">Zonnepanelen op maat<br /><em>van uw woning</em></h1>
                <p className="page-hero-sub">
                  SunSolutions installeert hoogrendement zonnepanelen in heel Vlaanderen. Van dakanalyse tot oplevering — volledig ontzorgd, met 30 jaar opbrengstgarantie + 25 jaar productgarantie en RESCERT-certificering.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <Link href="/contact" className="btn-gold">Gratis offerte aanvragen</Link>
                  <a href="tel:+32470294423" className="btn-outline">Bel ons: +32 (0)470294423</a>
                </div>
              </div>

              {/* RIGHT: video with spoiler image */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                onClick={() => setIsVideoOpen(true)}
                style={{
                  position: 'relative', width: '100%', aspectRatio: '16/9',
                  borderRadius: '8px', border: '2px solid #c9a84c',
                  overflow: 'hidden', cursor: 'pointer',
                }}
              >
                {/* Spoiler image */}
                <Image
                  src="/Images/Afbeeldingen/spoiler_video_aiko.png"
                  alt="Video preview — Aiko zonnepanelen"
                  fill
                  priority
                  style={{ objectFit: 'cover' }}
                />

                {/* Persistent dark overlay, deepens on hover */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(0,0,0,0.4)',
                  transition: 'background 0.3s',
                }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.55)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.4)')}
                />

                {/* Play button */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                  whileHover={{ scale: 1.15, boxShadow: '0 0 40px rgba(201,168,76,0.6)' }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    position: 'absolute', inset: 0, margin: 'auto',
                    width: '6rem', height: '6rem', borderRadius: '50%',
                    background: '#c9a84c', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', color: '#0d1220', fontSize: '2rem',
                    paddingLeft: '5px', zIndex: 10,
                  }}
                >
                  ▶
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
      <div style={{ background: 'rgba(201,168,76,0.04)', borderTop: '1px solid rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.1)', padding: '1.5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
            {['130+ installaties', '30j opbrengst- & productgarantie', 'RESCERT 04382', 'Sigenergy Gold Installer', '4,9/5 ★ rating'].map((item) => (
              <span key={item} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--cream-dim)' }}>
                <span style={{ color: 'var(--gold)', marginRight: '0.4rem' }}>✓</span>{item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <WaarumSunSolutionsSection />

      <AIKOSection />

      {/* How it works */}
      <section style={{ background: 'var(--black)', padding: '6rem 0' }}>
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="label">Werkwijze</span>
            <h2>Van offerte tot oplevering</h2>
          </motion.div>
          <div className="process-steps">
            {steps.map((s, i) => (
              <motion.div key={i} className="process-step" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.6, ease: EASE }}>
                <div className="step-number">{s.n}</div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing-section" style={{ padding: '6rem 0' }}>
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="label">Prijsindicatie</span>
            <h2>Wat kost een zonnepanelen installatie?</h2>
            <p>Elke situatie is anders. Onderstaande prijzen zijn indicatief en exclusief eventuele dakwerken.</p>
          </motion.div>
          <div className="pricing-cards" style={{ maxWidth: 900, margin: '0 auto' }}>
            {[
              { label: 'Starter · 6 kWp', value: '€6.250', period: 'ideaal voor klein gezin', includes: ['Hybride omvormer 4.6 SP (batterij-ready)', '13× Aiko hoogrendement panelen ABC technologie full black', 'Plaatsing', 'Keuring', '25 jaar productgarantie', '30 jaar opbrengstgarantie'] },
              { label: 'Familie · 10 kWp', value: '€9.500', period: 'meest gevraagd systeem', includes: ['Hybride omvormer 10 TP (batterij-ready)', '21× Aiko hoogrendement panelen ABC technologie full black', 'Plaatsing', 'Keuring', '25 jaar productgarantie', '30 jaar opbrengstgarantie'], featured: true },
              { label: 'Premium · 15+ kWp', value: 'Op maat', period: 'voor grote daken of KMO', includes: ['Maatwerk dakanalyse', 'Optimale systeemkeuze', 'Uitgebreide monitoring', 'Dedicated projectbeheerder', 'Prioritaire after-sales'] },
            ].map((p, i) => (
              <motion.div key={i} className={`pricing-card${(p as {featured?: boolean}).featured ? ' featured' : ''}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}>
                <div className="pricing-label">{p.label}</div>
                <div className="pricing-value">{p.value}</div>
                <div className="pricing-period">{p.period}</div>
                <div className="pricing-includes">
                  {p.includes.map((inc) => <div key={inc} className="pricing-include">{inc}</div>)}
                </div>
                <Link href="/contact" className="btn-gold pricing-cta">Offerte aanvragen</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section" style={{ background: 'var(--navy)', padding: '6rem 0' }}>
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="label">Veelgestelde vragen</span>
            <h2>Uw vragen beantwoord</h2>
          </motion.div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <motion.div key={i} className={`faq-item${openFaq === i ? ' open' : ''}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.5, ease: EASE }}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <span className="faq-chevron">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </span>
                </button>
                {openFaq === i && <div className="faq-answer">{faq.a}</div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 60%), linear-gradient(135deg, #141b2d 0%, #0d1220 100%)', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>Aan de slag</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.25rem' }}>Klaar om te starten?</h2>
            <p style={{ color: 'var(--cream-dim)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.75 }}>Vraag vandaag nog uw gratis offerte aan. Wij contacteren u binnen 48u.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-gold">Gratis offerte aanvragen</Link>
              <a href="tel:+32470294423" className="btn-outline">+32 (0)470294423</a>
            </div>
          </motion.div>
        </div>
      </section>
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoSrc="/Video's/products_banner_video_Aiko.mp4"
      />
    </main>
  )
}
