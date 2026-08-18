'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Zap } from 'lucide-react'
import LaadpalenSlider from '@/components/LaadpalenSlider'

const EASE = [0.22, 1, 0.36, 1] as const


const faqs = [
  { q: 'Hoe snel laadt een EV met een thuislaadpaal?', a: 'Met een 1-fase laadpaal (7,4 kW) laadt een gemiddelde EV (60 kWh batterij) in ca. 8 uur volledig op. Een 3-fase laadpaal (11 kW) doet dit in ca. 5-6 uur — ideaal om \'s nachts te laden.' },
  { q: 'Kan ik mijn EV op mijn eigen zonne-energie laden?', a: 'Ja, zeker! Met een slimme laadpaal die communiceert met uw omvormer of Sigenergy-batterij laadt uw wagen automatisch op uw zelf geproduceerde stroom. Volledig groen én gratis.' },
  { q: 'Hoe werkt smart charging precies?', a: 'De laadpaal detecteert wanneer uw zonnepanelen overproduceren en start automatisch met laden. Bij te weinig productie past het systeem het laadvermogen aan of wacht tot de stroom goedkoper is.' },
  { q: 'Is er een vergunning nodig voor een laadpaal?', a: 'Voor een thuislaadpaal tot 11 kW op een bestaande aansluiting is doorgaans geen vergunning nodig. Wij regelen de melding bij uw netbeheerder.' },
  { q: 'Zijn er premies voor een laadpaal?', a: 'Ja. Via Fluvius en bepaalde Vlaamse premies kunt u subsidies ontvangen voor de aankoop en installatie. Wij informeren u over de actuele premies bij uw offerte.' },
]

export default function LaadpalenPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <main>
      {/* Hero */}
      <section className="page-hero" style={{ background: 'radial-gradient(ellipse 60% 55% at 70% 40%, rgba(201,168,76,0.08) 0%, transparent 55%), linear-gradient(135deg, #0d1220 0%, #0a0c10 100%)' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <div className="page-hero-eyebrow label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Zap size={14} strokeWidth={1.5} /> Dienst — Laadpalen</div>
            <h1 className="page-hero-title">Laad uw EV thuis op<br /><em>met eigen groene stroom</em></h1>
            <p className="page-hero-sub">
              SunSolutions installeert slimme laadpalen die perfect samenwerken met uw zonnepanelen en Sigenergy batterij. Van thuislaadpaal tot professionele laadinfrastructuur voor KMO&apos;s.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-gold">Gratis offerte aanvragen</Link>
              <a href="tel:+32470294423" className="btn-outline">+32 (0)470294423</a>
            </div>
          </motion.div>
        </div>
      </section>

      <LaadpalenSlider />

      {/* Pricing */}
      <section className="pricing-section" style={{ padding: '6rem 0' }}>
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="label">Aanbod</span>
            <h2>Kies uw laadpaal</h2>
            <p>Indicatieve prijzen inclusief installatie, kabel en netmelding.</p>
          </motion.div>
          <div className="pricing-cards" style={{ maxWidth: 900, margin: '0 auto' }}>
            {[
              { label: 'Thuislader 1-fase · 7,4 kW', value: '€850', period: 'ideaal voor dagelijks laden', includes: ['7,4 kW laadvermogen', '5m laadkabel type 2', 'Wandmontage', 'Netmelding bij beheerder', '2 jaar garantie'] },
              { label: 'Thuislader 3-fase · 11 kW', value: '€1.100', period: 'sneller laden, meer capaciteit', includes: ['11 kW laadvermogen', '5m laadkabel type 2', 'RFID authenticatie', 'App-bediening', 'Load-balancing', '2 jaar garantie'], featured: true },
              { label: 'Smart lader + Sigenergy', value: '€1.350', period: 'maximale zelfconsumptie', includes: ['11 kW smart laadpaal', 'Sigenergy integratie', 'Zonne-energieprioritisering', 'Laadschema & app', 'V2H ready', '2 jaar garantie'] },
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
      <section style={{ background: 'var(--black)', padding: '6rem 0' }}>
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
            <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>Klaar om te rijden op groen</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.25rem' }}>Uw laadpaal in &lt; 2 weken geïnstalleerd</h2>
            <p style={{ color: 'var(--cream-dim)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.75 }}>Vraag vandaag een offerte aan en rijd binnenkort op uw eigen zonne-energie.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-gold">Gratis offerte aanvragen</Link>
              <a href="tel:+32470294423" className="btn-outline">+32 (0)470294423</a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
