'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Flame, Thermometer, TrendingUp, Home, VolumeX, Sun, Banknote, Snowflake } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const

const features = [
  { icon: <TrendingUp size={28} strokeWidth={1.5} color="#c9a84c" />, title: 'COP tot 5', text: 'Een warmtepomp levert 3 tot 5 kWh warmte per kWh elektriciteit. Dat is tot 5x efficiënter dan een traditionele elektrische weerstand.' },
  { icon: <Home size={28} strokeWidth={1.5} color="#c9a84c" />, title: 'Lucht-water of lucht-lucht', text: 'Lucht-water voor centrale verwarming + sanitair warm water. Lucht-lucht voor klimaatregeling (verwarmen én koelen). Wij adviseren de beste keuze voor uw situatie.' },
  { icon: <VolumeX size={28} strokeWidth={1.5} color="#c9a84c" />, title: 'Stille werking', text: 'Moderne warmtepompen werken op max. 45 dB(A) — stiller dan een koelkast. Geen geluidsoverlast voor u of uw buren.' },
  { icon: <Sun size={28} strokeWidth={1.5} color="#c9a84c" />, title: 'Synergie met zonnepanelen', text: 'Een warmtepomp en zonnepanelen zijn de perfecte combinatie. U gebruikt uw eigen groene stroom om te verwarmen — gratis warmte op zonnige dagen.' },
  { icon: <Banknote size={28} strokeWidth={1.5} color="#c9a84c" />, title: 'Aanzienlijke subsidies', text: 'Via het Vlaams Energie- en Klimaatplan en netbeheerders zijn er substantiële subsidies beschikbaar. Wij begeleiden u door het volledige subsidietraject.' },
  { icon: <Thermometer size={28} strokeWidth={1.5} color="#c9a84c" />, title: 'Zomer & winter comfort', text: 'Lucht-lucht warmtepompen koelen uw woning in de zomer en verwarmen in de winter. Jaar-rond comfortbeheer via één systeem.' },
]

const faqs = [
  { q: 'Kan een warmtepomp mijn gasketel volledig vervangen?', a: 'In goed geïsoleerde woningen (EPC-label D of beter): ja. Voor oudere woningen raden we soms een hybride systeem aan waarbij de warmtepomp samenwerkt met de bestaande ketel.' },
  { q: 'Welke subsidies zijn beschikbaar voor warmtepompen?', a: 'Via Fluvius en het renovatiepremiestelsel kunt u tot €4.500 premie ontvangen. Combineer met een REG-lening voor maximale financiële voordelen. Wij helpen u met de aanvraag.' },
  { q: 'Tot hoe warm wordt het sanitair water?', a: 'Een lucht-water warmtepomp brengt uw sanitair warm water tot 55-60°C — ruim voldoende voor normaal huishoudelijk gebruik.' },
  { q: 'Werkt een warmtepomp ook bij vriesweer?', a: 'Ja. Moderne inverter-warmtepompen werken efficiënt tot -20°C buitentemperatuur. De COP daalt bij koudere temperaturen, maar de verwarming werkt door.' },
  { q: 'Hoe lang duurt de installatie van een warmtepomp?', a: 'Een lucht-lucht systeem plaatsen we in 1-2 dagen. Een lucht-water systeem dat de volledige verwarming overneemt vraagt doorgaans 3-5 dagen, inclusief aanpassingen aan het distributiesysteem.' },
]

export default function WarmtepompPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <main>
      {/* Hero */}
      <section className="page-hero" style={{ background: 'radial-gradient(ellipse 60% 55% at 75% 50%, rgba(45,212,191,0.07) 0%, transparent 55%), radial-gradient(ellipse 50% 40% at 20% 60%, rgba(201,168,76,0.06) 0%, transparent 50%), linear-gradient(135deg, #0d1220 0%, #0a0c10 100%)' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <div className="page-hero-eyebrow label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Flame size={14} strokeWidth={1.5} /> Dienst — Warmtepompen</div>
            <h1 className="page-hero-title">Slim en duurzaam<br /><em>verwarmen</em></h1>
            <p className="page-hero-sub">
              Tot 5x efficiënter dan traditionele verwarming. SunSolutions installeert lucht-water en lucht-lucht warmtepompen in heel Vlaanderen — met aandacht voor subsidies en synergie met zonnepanelen.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-gold">Gratis adviesgesprek</Link>
              <a href="tel:+32470294423" className="btn-outline">+32 (0)470294423</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Types */}
      <section style={{ background: 'rgba(201,168,76,0.03)', borderTop: '1px solid rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.1)', padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {[
              { icon: <Thermometer size={28} strokeWidth={1.5} color="#c9a84c" />, title: 'Lucht-water warmtepomp', desc: 'Vervangt uw volledige verwarmingsinstallatie. Ideal voor verwarming via radiatoren of vloerverwarming én sanitair warm water. Geschikt voor goed geïsoleerde woningen.' },
              { icon: <Snowflake size={28} strokeWidth={1.5} color="#c9a84c" />, title: 'Lucht-lucht warmtepomp', desc: 'Verwarmen in de winter, koelen in de zomer — met hetzelfde systeem. Geen buiswerk of radiatoren nodig. Snel installeerbaar, ook in appartement.' },
            ].map((t, i) => (
              <motion.div key={i} className="over-card" initial={{ opacity: 0, x: i === 0 ? -24 : 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.6, ease: EASE }}>
                <div className="over-card-icon">{t.icon}</div>
                <div className="over-card-title">{t.title}</div>
                <div className="over-card-text">{t.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ background: 'var(--black)', padding: '6rem 0' }}>
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
            <span className="label">Voordelen</span>
            <h2>Waarom kiezen voor een warmtepomp?</h2>
          </motion.div>
          <div className="features-grid">
            {features.map((f, i) => (
              <motion.div key={i} className="feature-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-text">{f.text}</p>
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
            <h2>Investering & terugverdientijd</h2>
            <p>Exclusief subsidies. Bruto investering — netto ligt de kost aanzienlijk lager na premies en REG-lening.</p>
          </motion.div>
          <div className="pricing-cards" style={{ maxWidth: 750, margin: '0 auto' }}>
            {[
              { label: 'Lucht-lucht systeem', value: '€3.800', period: 'klimaatregeling woon/werkkamer', includes: ['Binnen- en buitenunit', 'Installatie & inbedrijfstelling', 'Wi-Fi bediening', '5 jaar garantie'] },
              { label: 'Lucht-water systeem', value: '€8.500', period: 'volledige verwarmingsrenovatie', includes: ['Buitenunit + hydraulisch module', 'Warmwatertank 200L', 'Aansluiting bestaande radiatoren', 'Smart bediening', '5 jaar garantie', 'Subsidieaanvraag inbegrepen'], featured: true },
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
      <section style={{ background: 'var(--navy)', padding: '6rem 0' }}>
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
            <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>Vrijblijvend advies</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.25rem' }}>Laat ons uw situatie analyseren</h2>
            <p style={{ color: 'var(--cream-dim)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.75 }}>Welk type warmtepomp past bij uw woning? Wij geven u eerlijk en deskundig advies — zonder verplichtingen.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-gold">Gratis adviesgesprek</Link>
              <a href="tel:+32470294423" className="btn-outline">+32 (0)470294423</a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
