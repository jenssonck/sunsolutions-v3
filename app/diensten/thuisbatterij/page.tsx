'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { BatteryCharging } from 'lucide-react'
import VideoModal from '@/components/VideoModal'
import BatterijSlider from '@/components/BatterijSlider'

const EASE = [0.22, 1, 0.36, 1] as const


const models = [
  { label: 'Sigenergy 5 kWh', value: '€4.900', period: 'voor kleine verbruikers', includes: ['5 kWh bruikbare capaciteit', 'Hybride omvormer inbegrepen', 'Noodstroomfunctie', 'App-monitoring', '10 jaar batterijgarantie'] },
  { label: 'Sigenergy 10 kWh', value: '€7.800', period: 'meest gevraagde keuze', includes: ['10 kWh bruikbare capaciteit', 'Hybride omvormer', 'Noodstroomfunctie', 'AI-energiebeheer', '10 jaar batterijgarantie', 'Smart grid ready'], featured: true },
  { label: 'Sigenergy 20 kWh', value: '€13.200', period: 'voor grote gezinnen & KMO', includes: ['20 kWh bruikbare capaciteit', '3-fase omvormer', 'Noodstroom alle circuits', 'V2H ready', 'Piekafvlakking', '10 jaar batterijgarantie'] },
]

const faqs = [
  { q: 'Hoelang gaat een Sigenergy batterij mee?', a: 'Sigenergy batterijen hebben een gegarandeerde levensduur van 10 jaar en een verwachte levensduur van 15-20 jaar. Na 10 jaar behoudt de batterij min. 80% van haar oorspronkelijke capaciteit.' },
  { q: 'Werkt de batterij samen met mijn bestaande omvormer?', a: 'In de meeste gevallen ja — Sigenergy is compatibel met de gangbare omvormermerken. Wij doen eerst een technische compatibiliteitscheck alvorens een offerte te opmaken.' },
  { q: 'Kan ik later bijschalen naar een groter systeem?', a: 'Absoluut. De modulaire Sigenergy-architectuur laat uitbreiding toe zonder extra bekabelingswerken. U voegt simpelweg extra batterijmodules toe.' },
  { q: 'Wat is de terugverdientijd van een batterij?', a: 'Gecombineerd met zonnepanelen bedraagt de terugverdientijd doorgaans 6-9 jaar, afhankelijk van uw verbruiksprofiel en de netkosten in uw gemeente.' },
]

export default function ThuisbatterijPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <main>
      {/* Hero */}
      <section
        className="page-hero"
        style={{ background: 'radial-gradient(ellipse 65% 50% at 30% 50%, rgba(45,212,191,0.06) 0%, transparent 55%), radial-gradient(ellipse 50% 60% at 80% 30%, rgba(201,168,76,0.07) 0%, transparent 50%), linear-gradient(135deg, #0d1220 0%, #0a0c10 100%)' }}
      >
        <motion.div className="page-hero-orb" style={{ width: 480, height: 480, background: 'radial-gradient(circle, rgba(201,168,76,0.10) 0%, transparent 70%)', top: '-20%', left: '5%' }} animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 12, repeat: Infinity }} />
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <div className="page-hero-grid">
              {/* LEFT: text content */}
              <div>
                <div className="page-hero-eyebrow label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><BatteryCharging size={14} strokeWidth={1.5} /> Dienst — Thuisbatterijen</div>
                <h1 className="page-hero-title">Sla uw zonne-energie op<br /><em>voor dag én nacht</em></h1>
                <p className="page-hero-sub">
                  Als Sigenergy Gold Installer installeert SunSolutions de beste thuisbatterijen op de markt. Maximale zelfconsumptie, noodstroomfunctie en AI-gestuurd energiebeheer.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <Link href="/contact" className="btn-gold">Gratis offerte aanvragen</Link>
                  <a href="tel:+32470294423" className="btn-outline">+32 (0)470294423</a>
                </div>
              </div>

              {/* RIGHT: video frame */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                onClick={() => setIsVideoOpen(true)}
                style={{
                  position: 'relative', width: '100%', aspectRatio: '16/9',
                  borderRadius: '8px', border: '2px solid #c9a84c',
                  overflow: 'hidden', cursor: 'pointer',
                  background: '#0d1220',
                }}
              >
                {/* First frame van de video als thumbnail */}
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  src="/Video's/products_banner_video_Sigenstor.mp4"
                  preload="auto"
                  muted
                  playsInline
                />

                {/* Dark overlay, deepens on hover */}
                <div
                  style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', transition: 'background 0.3s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.5)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.35)')}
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

      <BatterijSlider />

      {/* Models / Pricing */}
      <section className="pricing-section" style={{ padding: '6rem 0' }}>
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="label">Aanbod Sigenergy</span>
            <h2>Kies het systeem dat bij u past</h2>
            <p>Indicatieve prijzen inclusief installatie, inbedrijfstelling en 10 jaar batterijgarantie. Hybride omvormer indien nog niet aanwezig.</p>
          </motion.div>
          <div className="pricing-cards" style={{ maxWidth: 900, margin: '0 auto' }}>
            {models.map((m, i) => (
              <motion.div key={i} className={`pricing-card${m.featured ? ' featured' : ''}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}>
                <div className="pricing-label">{m.label}</div>
                <div className="pricing-value">{m.value}</div>
                <div className="pricing-period">{m.period}</div>
                <div className="pricing-includes">
                  {m.includes.map((inc) => <div key={inc} className="pricing-include">{inc}</div>)}
                </div>
                <Link href="/contact" className="btn-gold pricing-cta">Offerte aanvragen</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section" style={{ background: 'var(--black)', padding: '6rem 0' }}>
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="label">FAQ</span>
            <h2>Veelgestelde vragen</h2>
          </motion.div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <motion.div key={i} className={`faq-item${openFaq === i ? ' open' : ''}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.5, ease: EASE }}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <span className="faq-chevron"><svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></span>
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
            <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>Sigenergy Gold Installer</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.25rem' }}>Maximale onafhankelijkheid van het net</h2>
            <p style={{ color: 'var(--cream-dim)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.75 }}>Laat ons berekenen welk Sigenergy-systeem het best bij uw situatie past. Gratis advies, geen verplichtingen.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-gold">Gratis adviesgesprek</Link>
              <a href="tel:+32470294423" className="btn-outline">+32 (0)470294423</a>
            </div>
          </motion.div>
        </div>
      </section>
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoSrc="/Video's/products_banner_video_Sigenstor.mp4"
      />
    </main>
  )
}
