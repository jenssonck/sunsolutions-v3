'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, Package, Plug, Brain, BarChart2, Zap, Globe } from 'lucide-react'

const SLIDE_EASE = [0.34, 1.56, 0.64, 1] as const
const CONTENT_EASE = [0.22, 1, 0.36, 1] as const

// CSS keyframes injected once in the desktop render
const KEYFRAMES = `
  @keyframes batterij-pulse-ring {
    0%, 100% { transform: scale(1); opacity: 0.3; }
    50% { transform: scale(1.06); opacity: 0.1; }
  }
  @keyframes batterij-shine {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 0.8; }
  }
`

// Reusable golden frame wrapper — same structure for all 7 slides
function GoldenFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        position: 'relative',
        width: '340px',
        height: '340px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto',
      }}
    >
      {/* Pulsing outer ring — uses CSS transform: scale to stay within DOM bounds */}
      <div style={{
        position: 'absolute',
        width: '340px',
        height: '340px',
        borderRadius: '50%',
        border: '2px solid #D4AF37',
        animation: 'batterij-pulse-ring 3s ease-in-out infinite',
      }} />
      {/* Static golden frame */}
      <div style={{
        position: 'absolute',
        width: '310px',
        height: '310px',
        borderRadius: '12px',
        border: '3px solid #D4AF37',
        boxShadow: '0 0 30px rgba(212,175,55,0.4), inset 0 0 20px rgba(212,175,55,0.1), 0 10px 40px rgba(212,175,55,0.2)',
      }} />
      {/* Corner accents */}
      <div style={{ position: 'absolute', top: '-5px', left: '-5px', width: '20px', height: '20px', border: 'solid #D4AF37', borderWidth: '3px 0 0 3px' }} />
      <div style={{ position: 'absolute', top: '-5px', right: '-5px', width: '20px', height: '20px', border: 'solid #D4AF37', borderWidth: '3px 3px 0 0' }} />
      <div style={{ position: 'absolute', bottom: '-5px', left: '-5px', width: '20px', height: '20px', border: 'solid #D4AF37', borderWidth: '0 0 3px 3px' }} />
      <div style={{ position: 'absolute', bottom: '-5px', right: '-5px', width: '20px', height: '20px', border: 'solid #D4AF37', borderWidth: '0 3px 3px 0' }} />
      {/* Shine overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '12px',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.05) 100%)',
        pointerEvents: 'none',
        zIndex: 5,
        animation: 'batterij-shine 3s ease-in-out infinite',
      }} />
      {/* Slide content (image or placeholder) */}
      <div style={{ position: 'relative', zIndex: 10 }}>{children}</div>
    </div>
  )
}

// Placeholder used for slides 2–7 (replace inner content with <img> when ready)
function Placeholder({ id, label }: { id: string; label: string }) {
  return (
    <div
      id={id}
      style={{
        width: '280px',
        height: '280px',
        backgroundColor: 'rgba(212,175,55,0.08)',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'rgba(176,196,222,0.35)',
        fontSize: '11px',
        textAlign: 'center',
        padding: '1rem',
        lineHeight: 1.5,
      }}
    >
      {label}
    </div>
  )
}

interface SlideData {
  icon: React.ReactNode
  title: string
  p1: string
  p2: string
  visual: React.ReactNode
}

const SLIDES: SlideData[] = [
  {
    icon: <Award size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'Sigenergy Gold Installer',
    p1: 'Als erkende Sigenergy Gold Installer bieden wij gespecialiseerde expertise in LiFePO₄-batterijsystemen, premium dienst na verkoop en directe technische support.',
    p2: 'Met 15+ jaar ervaring in Vlaanderen installeren wij modulaire SigenStor-systemen met gecertificeerde veiligheid (UL 9540/1973) en duurzame klantrelaties.',
    visual: (
      <GoldenFrame>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Images/logo/sigenergy_gold_installer_transparent.png"
          alt="Sigenergy Gold Installer Certificate"
          style={{
            objectFit: 'contain',
            width: '310px',
            height: '310px',
            transform: 'scale(1.15)',
            filter: 'drop-shadow(0 0 20px rgba(212,175,55,0.45))',
          }}
        />
      </GoldenFrame>
    ),
  },
  {
    icon: <Package size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'Modulaire opbouw',
    p1: 'Kies uit modules van 6 kWh tot 9,06 kWh bruikbare capaciteit. Stack tot 54 kWh per controller of mix verschillende capaciteiten.',
    p2: 'Breid later moeiteloos uit met plug-and-play compatibiliteit. Geen dure herinstallatie nodig — uw systeem groeit mee met uw behoeften.',
    visual: <GoldenFrame><Placeholder id="image-modulaire" label="Modulaire opbouw" /></GoldenFrame>,
  },
  {
    icon: <Plug size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'Noodstroom & Backup',
    p1: 'Automatische backup met 0 ms schakeltijd — kritieke lasten blijven zonder onderbreking aangedreven. IP66-rated voor robuuste binnen- en buiteninstallatie.',
    p2: 'Tot 54 kWh capaciteit voor heel-huis backup. Onafhankelijk van het elektriciteitsnet, zelfs bij langdurige uitval.',
    visual: <GoldenFrame><Placeholder id="image-noodstroom" label="Noodstroom & Backup" /></GoldenFrame>,
  },
  {
    icon: <Brain size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'AI-gestuurd beheer',
    p1: 'Intelligente battery management optimaliseert laad-/ontlaadcycli voor maximale levensduur. De mySigen App biedt real-time monitoring en AI-predictive load management.',
    p2: 'Systeem ondersteunt volledige dieptelading voor maximaal rendement. Doeltreffend voor zelfconsumptie en dynamische tariefsystemen.',
    visual: <GoldenFrame><Placeholder id="image-ai-beheer" label="AI-gestuurd beheer" /></GoldenFrame>,
  },
  {
    icon: <BarChart2 size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'Live monitoring',
    p1: 'Volledige real-time inzicht via mySigen mobile app: zonneopbrengst, batterijstatus, energieverbruik en netexport op één scherm.',
    p2: "Beheer laadschema's, backup-triggering en kritieke lasten van overal ter wereld. Professioneel installateur-dashboard en gebruiksvriendelijk klantaportal.",
    visual: <GoldenFrame><Placeholder id="image-monitoring" label="Live monitoring" /></GoldenFrame>,
  },
  {
    icon: <Zap size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'Vehicle-to-Home (V2H) & Laadpalen',
    p1: "Uw EV-batterij wordt mobiele energiebron via bidirectionele laadpaal. V2H biedt 100+ kWh backup-capaciteit en 7–9,6 kW continu vermogen. Laadt u thuis op met zonne-energie, 's nachts voegt uw auto stroom aan huis toe.",
    p2: 'DC snellaad-module (25kW, 150 km/uur) voor snelladers onderweg. AC home-laadpaal (11kW) voor dagelijks thuisladen. CCS1/NACS connector compatibiliteit. ISO 15118-20 protocol voor toekomstige V2G (Vehicle-to-Grid) en OTA-updates.',
    visual: <GoldenFrame><Placeholder id="image-v2h-laadpaal" label="V2H & Laadpalen" /></GoldenFrame>,
  },
  {
    icon: <Globe size={32} strokeWidth={1.5} color="#c9a84c" />,
    title: 'Smart Grid Ready',
    p1: 'Smart grid-sturing: bij netbeheerder met demand response optimaliseert het systeem laad-/ontlaadmomenten op basis van capacity tariff en dynamische prijzen. Peak-shaving automatisch via 15-minuten monitoring. Kostenbesparingen tot 20–30% door pieklasten te vermijden.',
    p2: 'Zonder smart grid bereikbaar: intelligente verbruiksmonitoring van groot verbruik (warmtepomp, zwembad, EV-laadpunt, HVAC). AI leert uw patroon en spreidt lasten slim over de dag. Compatibel met toekomstige Vlaamse grid-services en demand response programma\'s.',
    visual: <GoldenFrame><Placeholder id="image-smart-grid" label="Smart Grid Ready" /></GoldenFrame>,
  },
]

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%' }),
  center: { x: '0%' },
  exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%' }),
}

function NavButton({ aria, label, onClick }: { aria: string; label: string; onClick: () => void }) {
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

export default function BatterijSlider() {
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

  // MOBILE: stacked card grid (no GoldenFrame, no animations needed)
  if (!isDesktop) {
    return (
      <section style={{ background: 'linear-gradient(135deg, #0f1f35 0%, #1a2d4d 100%)', padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {SLIDES.map((slide, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.55, ease: CONTENT_EASE }}
                style={{ background: '#141b2d', border: '1px solid rgba(201,168,76,0.12)', borderRadius: '6px', padding: '1.75rem' }}
              >
                <div style={{ marginBottom: '1rem' }}>{slide.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '1.25rem', fontWeight: 600, color: '#F5DEB3', letterSpacing: '1px', marginBottom: '0.75rem' }}>
                  {slide.title}
                </h3>
                <p style={{ color: '#B0C4DE', fontSize: '0.88rem', lineHeight: 1.85, marginBottom: '0.6rem' }}>{slide.p1}</p>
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
  // Right column: 420px — gives 40px margin on each side of the 340px frame,
  // so the CSS scale(1.06) ring (~360px) never touches the overflow:hidden boundary.
  return (
    <>
      <style>{KEYFRAMES}</style>
      <section style={{ background: 'linear-gradient(135deg, #0f1f35 0%, #1a2d4d 100%)', padding: '6rem 0' }}>
        <div className="container">
          {/* Top bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3.5rem' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c' }}>
              Voordelen Sigenergy
            </span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.12em', color: 'rgba(176,196,222,0.45)' }}>
              {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
          </div>

          {/* Slide track */}
          <div style={{ position: 'relative', overflow: 'hidden', height: '460px' }}>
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
                  gridTemplateColumns: '1fr 420px',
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
                  <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '3rem', fontWeight: 600, color: '#F5DEB3', letterSpacing: '1.5px', lineHeight: 1.15, marginBottom: '2rem' }}>
                    {slide.title}
                  </h2>
                  <p style={{ color: '#B0C4DE', fontSize: '1rem', lineHeight: 2, marginBottom: '1rem' }}>{slide.p1}</p>
                  <p style={{ color: '#B0C4DE', fontSize: '1rem', lineHeight: 2 }}>{slide.p2}</p>
                </motion.div>

                {/* RIGHT: GoldenFrame visual */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {slide.visual}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '3rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <NavButton aria="Vorige slide" label="←" onClick={goPrev} />
              <NavButton aria="Volgende slide" label="→" onClick={goNext} />
            </div>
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
    </>
  )
}
