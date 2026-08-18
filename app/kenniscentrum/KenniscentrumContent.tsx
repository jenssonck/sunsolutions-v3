'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { kennisItems, type KennisArtikel, type Categorie, categoryColors } from '@/lib/kenniscentrum'
import VideoCarousel3D from '@/components/VideoCarousel3D'
import NeuralCanvas from '@/components/NeuralCanvas'

const EASE = [0.22, 1, 0.36, 1] as const

const filters: { key: 'alles' | Categorie; label: string }[] = [
  { key: 'alles',        label: 'Alles' },
  { key: 'Zonnepanelen', label: 'Zonnepanelen' },
  { key: 'Thuisbatterij',label: 'Thuisbatterij' },
  { key: 'Warmtepomp',   label: 'Warmtepomp' },
  { key: 'Laadpalen',    label: 'Laadpalen' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE, delay: i * 0.08 },
  }),
}

// ── Artikel Card ─────────────────────────────────────────────────────────────

function ArtikelCard({ item }: { item: KennisArtikel }) {
  const colors = categoryColors[item.categorie]

  return (
    <Link href={`/kenniscentrum/${item.slug}`} className="kc-artikel-card">
      {/* Header afbeelding */}
      <div
        className="kc-artikel-header"
        style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
      >
        <span className="kc-artikel-header-icon">{item.icon}</span>
        <span className="kc-artikel-leestijd">{item.leestijd}</span>
      </div>

      {/* Content */}
      <div className="kc-card-body">
        <div className="kc-card-top">
          <span className="kc-tag">{item.categorie}</span>
          <span className="kc-meta-date">{item.datum}</span>
        </div>
        <h3 className="kc-card-title">{item.title}</h3>
        <p className="kc-card-desc">{item.intro}</p>
        <span className="kc-lees-meer">
          Lees meer
          <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function KenniscentrumContent() {
  const [activeFilter, setActiveFilter] = useState<'alles' | Categorie>('alles')

  const filtered: KennisArtikel[] = (activeFilter === 'alles'
    ? kennisItems
    : kennisItems.filter((item) => item.categorie === activeFilter)
  ).filter((item): item is KennisArtikel => item.type === 'artikel')

  return (
    <>
      {/* Override VideoCarousel3D's opaque section background so NeuralCanvas is visible behind it */}
      <style>{`[data-neural-bg] > div > section { background: transparent !important; }`}</style>
      <main>
        {/* Hero */}
        <section
          className="page-hero kc-hero"
          style={{
            background: `
              radial-gradient(ellipse 70% 60% at 70% 40%, rgba(201,168,76,0.07) 0%, transparent 60%),
              radial-gradient(ellipse 50% 40% at 20% 60%, rgba(45,212,191,0.04) 0%, transparent 60%),
              linear-gradient(180deg, var(--navy) 0%, var(--black) 100%)
            `,
          }}
        >
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <div className="page-hero-eyebrow label">
                Kenniscentrum
              </div>
              <h1 className="page-hero-title">
                Alles over <em>zonne-energie</em>
              </h1>
              <p className="page-hero-sub">
                Thuisbatterijen en warmtepompen — uitgelegd door onze experts. Lees onze SEO-artikelen of bekijk onze video&apos;s voor praktisch advies op maat.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 3D Video Carousel with neural canvas background */}
        <div
          data-neural-bg=""
          style={{ position: 'relative', background: '#0d1220', overflow: 'hidden' }}
        >
          <NeuralCanvas />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <VideoCarousel3D />
          </div>
        </div>

        {/* Filter + Grid */}
        <section className="kc-section">
          <div className="container">
            {/* Filter bar */}
            <motion.div
              className="kc-filter-bar"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
            >
              {filters.map((f) => (
                <button
                  key={f.key}
                  className={`filter-tab${activeFilter === f.key ? ' active' : ''}`}
                  onClick={() => setActiveFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </motion.div>

            {/* Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                className="kc-grid"
                initial="hidden"
                animate="visible"
              >
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.slug}
                    variants={cardVariants}
                    custom={i}
                  >
                    <ArtikelCard item={item} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {filtered.length === 0 && (
              <p className="kc-empty">Geen items gevonden voor deze categorie.</p>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
