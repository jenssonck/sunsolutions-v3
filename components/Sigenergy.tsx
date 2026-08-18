'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const features = [
  'Exclusieve garanties en prioritaire technische support',
  'Toegang tot de meest geavanceerde Sigenergy systemen',
  'Directe lijn met Sigenergy engineering team',
  'Gecertificeerde installatie volgens fabrieksstandaarden',
  'Intelligent energiemanagement via Sigenergy app',
]

export default function Sigenergy() {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <section className="sigenergy-section" id="sigenergy">
      <div className="container">
        <div className="sigenergy-grid">
          <motion.div
            className="sigenergy-content"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="label">Onze partnerstatus</span>
            <h2>Sigenergy<br /><em style={{ color: 'var(--gold)' }}>Gold Installer</em></h2>
            <p>
              Niet elke installateur draagt de officiële Sigenergy Gold status. SunSolutions is exclusief gecertificeerd voor Oost- en West-Vlaanderen — een onderscheid dat wordt verdiend door consistente technische kwaliteit en bewezen klanttevredenheid.
            </p>
            <p>
              Als Gold Installer ontvangt u bij ons de beste garantievoorwaarden, snelste service en toegang tot de volledige Sigenergy productlijn inclusief de nieuwste generatie batterijen.
            </p>
            <div className="sigenergy-features">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  className="sigenergy-feature"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {f}
                </motion.div>
              ))}
            </div>
            <a href="#contact" className="btn-gold" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Bereken uw besparing
            </a>
          </motion.div>

          <motion.div
            className="sigenergy-visual"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Flip card wrapper */}
            <div
              style={{ perspective: '1200px', width: '100%', cursor: 'pointer' }}
              onMouseEnter={() => setIsFlipped(true)}
              onMouseLeave={() => setIsFlipped(false)}
              onClick={() => setIsFlipped(f => !f)}
            >
              <motion.div
                style={{ transformStyle: 'preserve-3d', position: 'relative', width: '100%' }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >

                {/* VOORKANT */}
                <div
                  className="sigenergy-badge"
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' } as React.CSSProperties}
                >
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <Image
                      src="/Images/logo/sigenergy_gold_installer_transparent.png"
                      alt="Sigenergy Gold Installer"
                      width={320}
                      height={107}
                      className="sigenergy-gold-logo"
                    />
                  </div>
                  <div className="sigenergy-badge-title">Gold Installer</div>
                  <span className="sigenergy-badge-sub">Sigenergy Certified Partner · 2026</span>
                  <div style={{ color: 'var(--cream-dim)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                    Erkend door Sigenergy als toppresterende installateur in België voor uitmuntende technische kwaliteit en klanttevredenheid.
                  </div>
                  <div className="sigenergy-stats">
                    <div className="sig-stat">
                      <span className="sig-stat-value">15+</span>
                      <span className="sig-stat-label">Jaar ervaring</span>
                    </div>
                    <div className="sig-stat">
                      <span className="sig-stat-value">130+</span>
                      <span className="sig-stat-label">Installaties</span>
                    </div>
                    <div className="sig-stat">
                      <span className="sig-stat-value">4,9★</span>
                      <span className="sig-stat-label">Google rating</span>
                    </div>
                    <div className="sig-stat">
                      <span className="sig-stat-value">Gold</span>
                      <span className="sig-stat-label">Certified · Vlaanderen</span>
                    </div>
                  </div>
                  {/* Hover hint */}
                  <p style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.58rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'rgba(201,168,76,0.45)',
                    marginTop: '1.5rem',
                    marginBottom: 0,
                  }}>
                    Hover voor product ›
                  </p>
                </div>

                {/* ACHTERKANT */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    position: 'absolute',
                    inset: 0,
                    background: '#141b2d',
                    border: '1px solid rgba(201,168,76,0.2)',
                    borderRadius: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '2rem',
                    gap: '1rem',
                  } as React.CSSProperties}
                >
                  <p style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.18em',
                    color: '#c9a84c',
                    textTransform: 'uppercase',
                    margin: 0,
                  }}>
                    Sigenergy SigenStor
                  </p>

                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', maxHeight: '340px' }}>
                    <Image
                      src="/Images/belangrijke_content/SigenStor_left_transparent.png"
                      alt="Sigenergy SigenStor thuisbatterij"
                      width={220}
                      height={367}
                      style={{ width: '100%', maxWidth: '220px', height: 'auto', objectFit: 'contain' }}
                    />
                  </div>

                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.4rem',
                    fontWeight: 600,
                    color: '#f0ece4',
                    margin: 0,
                    textAlign: 'center',
                  }}>
                    Thuisbatterij op maat
                  </p>

                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    fontWeight: 300,
                    color: '#c8c3b8',
                    margin: 0,
                    textAlign: 'center',
                    lineHeight: 1.6,
                  }}>
                    Exclusief beschikbaar via Gold Installers.<br />
                    Maximale garantie. Directe support.
                  </p>

                  <a
                    href="#contact"
                    style={{
                      background: '#c9a84c',
                      color: '#0a0c10',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      padding: '0.85rem 2.25rem',
                      borderRadius: '2px',
                      textDecoration: 'none',
                      marginTop: '0.5rem',
                      display: 'inline-block',
                    }}
                    onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                  >
                    Vraag gratis offerte aan
                  </a>
                </div>

              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
