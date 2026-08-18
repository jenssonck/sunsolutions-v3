'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { projects } from '@/components/Realisaties'
import { MapPin, Search } from 'lucide-react'

const categories = [
  { key: 'alles', label: 'Alle projecten' },
  { key: 'zonnepanelen', label: 'Zonnepanelen' },
  { key: 'thuisbatterij', label: 'Thuisbatterij' },
  { key: 'warmtepomp', label: 'Warmtepomp' },
  { key: 'laadpalen', label: 'Laadpalen' },
]

const EASE = [0.22, 1, 0.36, 1] as const

export default function RealisatiesPage() {
  const [activeFilter, setActiveFilter] = useState('alles')

  const filtered = activeFilter === 'alles'
    ? projects
    : projects.filter((p) => p.categorie === activeFilter)

  return (
    <main>
      {/* Hero */}
      <section
        className="page-hero"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(201,168,76,0.07) 0%, transparent 60%), linear-gradient(180deg, #0d1220 0%, #0a0c10 100%)',
        }}
      >
        <motion.div
          className="page-hero-orb"
          style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 70%)', top: '-20%', left: '-10%' }}
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <div className="page-hero-eyebrow label">
              Onze realisaties · Heel Vlaanderen
            </div>
            <h1 className="page-hero-title">
              Projecten die <em>spreken</em>
            </h1>
            <p className="page-hero-sub">
              Van kleine gezinsinstallaties tot grootschalige KMO-projecten — SunSolutions heeft in heel Vlaanderen bewezen kwaliteit te leveren. Bekijk onze gerealiseerde projecten per categorie.
            </p>
            <Link href="#contact-cta" className="btn-gold">Vraag gratis offerte aan</Link>
          </motion.div>
        </div>
      </section>

      {/* Filter + grid */}
      <section style={{ background: 'var(--navy)', padding: '5rem 0' }}>
        <div className="container">
          <motion.div
            className="filter-tabs"
            style={{ marginBottom: '2.5rem' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          >
            {categories.map((cat) => (
              <button
                key={cat.key}
                className={`filter-tab${activeFilter === cat.key ? ' active' : ''}`}
                onClick={() => setActiveFilter(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          <div className="realisaties-grid">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                className="realisatie-card"
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
              >
                <div className="realisatie-image" style={{ background: project.gradient }}>
                  <div className="realisatie-image-inner">
                    <span className="realisatie-image-icon">{project.icon}</span>
                    <span className="realisatie-image-text">{project.location}</span>
                    <span className="realisatie-kw">{project.capaciteit}</span>
                  </div>
                </div>
                <div className="realisatie-content">
                  <div className="realisatie-location"><MapPin size={14} strokeWidth={1.5} color="#c9a84c" style={{ display: 'inline', verticalAlign: 'middle' }} /> {project.location}</div>
                  <h3 className="realisatie-title">{project.title}</h3>
                  <p className="realisatie-desc">{project.desc}</p>
                  <div className="realisatie-tags">
                    {project.tags.map((tag) => <span key={tag} className="realisatie-tag">{tag}</span>)}
                  </div>
                  <div className="realisatie-stats">
                    <div>
                      <span className="realisatie-stat-value">{project.besparing}</span>
                      <span className="realisatie-stat-label">Jaarlijkse besparing</span>
                    </div>
                    <div>
                      <span className="realisatie-stat-value">{project.zelfverbruik}</span>
                      <span className="realisatie-stat-label">Zelfverbruik</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--cream-dim)' }}>
              <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}><Search size={32} strokeWidth={1.5} color="var(--cream-dim)" /></div>
              <p>Geen projecten gevonden voor deze categorie.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact-cta"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 60%), linear-gradient(135deg, #141b2d 0%, #0d1220 100%)',
          padding: '6rem 0',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="label" style={{ display: 'block', marginBottom: '1rem' }}>Uw project</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.25rem' }}>
              Klaar om uw eigen realisatie te starten?
            </h2>
            <p style={{ color: 'var(--cream-dim)', maxWidth: '520px', margin: '0 auto 2rem', lineHeight: 1.75 }}>
              Neem contact op voor een vrijblijvend gesprek. Binnen 48u ontvangt u een persoonlijke offerte op maat.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn-gold">Vraag gratis offerte aan</Link>
              <a href="tel:+32470294423" className="btn-outline">+32 (0)470294423</a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
