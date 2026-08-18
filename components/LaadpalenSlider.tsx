'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, BatteryCharging, Plug, Brain, Sun } from 'lucide-react'

const SLIDE_EASE = [0.34, 1.56, 0.64, 1] as const
const CONTENT_EASE = [0.22, 1, 0.36, 1] as const

interface SlideData {
  icon: React.ReactNode
  title: string
  p1: string
  p2: string
  imageId: string
}

const SLIDES: SlideData[] = [
  {
    icon: <Zap size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'DC Fast Charging (25kW)',
    p1: '25kW DC snellaading voegt tot 150 km rijbereik per uur toe. Direct zonnestroom naar uw EV zonder AC-conversie verliezen — maximale efficiency.',
    p2: 'CCS1 en NACS connector compatibiliteit. Robuuste IP66 behuizing voor alle weersomstandigheden. Plug-and-play integratie met SigenStor batterijsystemen.',
    imageId: 'image-dc-charging',
  },
  {
    icon: <BatteryCharging size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'Vehicle-to-Home (V2H)',
    p1: 'Uw EV-batterij wordt een mobiele energiebron. V2H biedt 100+ kWh backup-capaciteit voor heel-huis blackout-beveiliging. Laadt u thuis op met zonne-energie, \'s nachts voegt uw auto stroom aan huis toe.',
    p2: 'Bidirectionele DC-laadmodule schakelt automatisch. Uitsluitende mogelijkheden voor toekomstige Vehicle-to-Grid (V2G) verdiensten.',
    imageId: 'image-v2h',
  },
  {
    icon: <Plug size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'AC Laadpaal Home',
    p1: '11kW AC home-laadpaal, ideaal voor dagelijks opladen. Inbouwmodule in uw elektriciteitskasten, discreet en netjes. Wi-Fi-verbonden voor app-controle en planningstijden.',
    p2: 'Compatibel met alle EV-modellen (Type 2 connector). Laad \'s nachts met groene stroom van uw zonnepanelen en batterij via intelligente scheduling.',
    imageId: 'image-ac-laadpaal',
  },
  {
    icon: <Brain size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'Smart Scheduling',
    p1: 'AI-gestuurde laadplanning optimaliseert EV-laden rond uw zonneopbrengst en dynamische tariefsystemen. Laad gratis op zonige middagen, goedkoop \'s nachts.',
    p2: 'Prioriteer laadmomenten: werk? Elektrische huishoudapparaten? EV-batterij? Systeem leert uw patroon en optimaliseert automatisch.',
    imageId: 'image-scheduling',
  },
  {
    icon: <Sun size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'Energie-onafhankelijkheid',
    p1: 'Combineer zonnepanelen + SigenStor batterij + EV-laadpaal voor complete energie-onafhankelijkheid. Rijd gratis op zonne-energie, thuis voorzien van backup.',
    p2: 'Geen elektriciteitsfacturen meer voor EV-laden. Sell excess terug aan grid via V2G (toekomstig). Compleet gesloten energie-ecosysteem voor uw gezin.',
    imageId: 'image-ecosystem',
  },
]

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%' }),
  center: { x: '0%' },
  exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%' }),
}

function NavButton({
  aria,
  label,
  onClick,
}: {
  aria: string
  label: string
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const active = hovered || focused
  return (
    <button
      onClick={onClick}
      aria-label={aria}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: '48px',
        height: '48px',
        borderRadius: '2px',
        border: '2px solid #D4AF37',
        background: active ? '#D4AF37' : 'transparent',
        color: active ? '#0f1f35' : '#D4AF37',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.1rem',
        transition: 'background 0.2s, color 0.2s',
        outline: active ? '2px solid #D4AF37' : 'none',
        outlineOffset: '2px',
      }}
    >
      {label}
    </button>
  )
}

export default function LaadpalenSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isMounted, setIsMounted] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const check = () => setIsDesktop(window.innerWidth >= 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const navigate = useCallback((index: number, dir: number) => {
    setDirection(dir)
    setCurrent(index)
  }, [])

  const goPrev = useCallback(() => {
    navigate((current - 1 + SLIDES.length) % SLIDES.length, -1)
  }, [current, navigate])

  const goNext = useCallback(() => {
    navigate((current + 1) % SLIDES.length, 1)
  }, [current, navigate])

  useEffect(() => {
    if (!isDesktop) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [goPrev, goNext, isDesktop])

  if (!isMounted) return null

  // MOBILE: stacked card grid
  if (!isDesktop) {
    return (
      <section
        style={{
          background: 'linear-gradient(135deg, #0f1f35 0%, #1a2d4d 100%)',
          padding: '4rem 0',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {SLIDES.map((slide, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.55, ease: CONTENT_EASE }}
                style={{
                  background: '#141b2d',
                  border: '1px solid rgba(201,168,76,0.12)',
                  borderRadius: '6px',
                  padding: '1.75rem',
                }}
              >
                <div style={{ marginBottom: '1rem' }}>{slide.icon}</div>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#F5DEB3',
                    letterSpacing: '1px',
                    marginBottom: '0.75rem',
                  }}
                >
                  {slide.title}
                </h3>
                <p style={{ color: '#B0C4DE', fontSize: '0.88rem', lineHeight: 1.85, marginBottom: '0.6rem' }}>
                  {slide.p1}
                </p>
                <p style={{ color: '#B0C4DE', fontSize: '0.88rem', lineHeight: 1.85 }}>{slide.p2}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const slide = SLIDES[current]

  // DESKTOP: full-width slider
  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #0f1f35 0%, #1a2d4d 100%)',
        padding: '6rem 0',
      }}
    >
      <div className="container">
        {/* Top bar: label + counter */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '3.5rem',
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.7rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#c9a84c',
            }}
          >
            Voordelen Laadpalen
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              color: 'rgba(176,196,222,0.45)',
            }}
          >
            {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
        </div>

        {/* Slide track */}
        <div style={{ position: 'relative', overflow: 'hidden', height: '440px' }}>
          <AnimatePresence custom={direction} mode="sync">
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.8, ease: SLIDE_EASE }}
              style={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                gridTemplateColumns: '1fr 500px',
                gap: '4rem',
                alignItems: 'center',
              }}
            >
              {/* LEFT: text content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5, ease: CONTENT_EASE }}
              >
                <div style={{ marginBottom: '1.5rem' }}>{slide.icon}</div>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '3rem',
                    fontWeight: 600,
                    color: '#F5DEB3',
                    letterSpacing: '1.5px',
                    lineHeight: 1.15,
                    marginBottom: '2rem',
                  }}
                >
                  {slide.title}
                </h2>
                <p style={{ color: '#B0C4DE', fontSize: '1rem', lineHeight: 2, marginBottom: '1rem' }}>
                  {slide.p1}
                </p>
                <p style={{ color: '#B0C4DE', fontSize: '1rem', lineHeight: 2 }}>{slide.p2}</p>
              </motion.div>

              {/* RIGHT: image placeholder */}
              {/* IMAGE PLACEHOLDER — vervang inhoud met <img src="..." alt="..." className="w-full h-full object-cover" /> wanneer afbeeldingen klaar zijn */}
              <div
                id={slide.imageId}
                role="img"
                aria-label={`Afbeelding: ${slide.title}`}
                style={{
                  width: '100%',
                  height: '380px',
                  flexShrink: 0,
                  borderRadius: '6px',
                  border: '1px solid rgba(201,168,76,0.18)',
                  background: 'linear-gradient(135deg, #141b2d 0%, #1c2540 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                }}
              >
                <div style={{ opacity: 0.2 }}>{slide.icon}</div>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.58rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'rgba(201,168,76,0.3)',
                  }}
                >
                  #{slide.imageId}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '3rem',
          }}
        >
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <NavButton aria="Vorige slide" label="←" onClick={goPrev} />
            <NavButton aria="Volgende slide" label="→" onClick={goNext} />
          </div>

          {/* Progress dots */}
          <div role="tablist" aria-label="Slides" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {SLIDES.map((s, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Slide ${i + 1}: ${s.title}`}
                onClick={() => navigate(i, i > current ? 1 : -1)}
                style={{
                  width: i === current ? '28px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: i === current ? '#D4AF37' : 'rgba(201,168,76,0.22)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.35s ease',
                  outline: 'none',
                }}
                onFocus={(e) => (e.currentTarget.style.outline = '2px solid #D4AF37')}
                onBlur={(e) => (e.currentTarget.style.outline = 'none')}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
