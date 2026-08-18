'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

// ── Constants ─────────────────────────────────────────────────────────────────

const RADIUS     = 275
const COUNT      = 5
const ANGLE_STEP = 360 / COUNT
const CARD_W     = 200
const CARD_H     = 280
const AUTO_SPD   = 16
const HOVER_SPD  = 3
const DECAY      = 0.94
const DRAG_SCALE = 0.35
const CLICK_MAX  = 6

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

// ── Data ──────────────────────────────────────────────────────────────────────

type Vid = {
  id:             string
  tag:            string
  categorie:      string
  titel:          string
  beschrijving:   string
  seoTitle:       string
  seoDescription: string
}

const videos: Vid[] = [
  {
    id:             'ONdAvU64B_A',
    tag:            'Monitoring',
    categorie:      'Thuisbatterij',
    titel:          'Sigenergy EMS: meer zelfverbruik & minder energiekosten',
    beschrijving:   'Ontdek hoe de MySigen EMS-sturing uw zelfverbruik maximaliseert en uw energiefactuur verlaagt. Kobe legt stap voor stap uit hoe u slimmer omgaat met uw eigen zonne-energie in Vlaanderen.',
    seoTitle:       'Sigenergy EMS sturing uitgelegd | Meer zelfverbruik & lagere energiekosten',
    seoDescription: 'Leer hoe MySigen EMS uw thuisbatterij slim aanstuurt voor maximaal zelfverbruik en lagere energiekosten in Vlaanderen.',
  },
  {
    id:             'AxPvqz603h4',
    tag:            'Laadpaal',
    categorie:      'Laadpalen',
    titel:          'AC vs. DC laden uitgelegd: wat is het verschil?',
    beschrijving:   'Wat is het verschil tussen AC en DC laden bij uw elektrische wagen? Kobe legt beide systemen helder uit zodat u de juiste keuze maakt voor uw situatie.',
    seoTitle:       'AC vs DC laden uitgelegd | Verschil laadpaal thuisbatterij Sigenergy',
    seoDescription: 'Begrijp het verschil tussen AC en DC laden voor uw elektrische wagen. Praktische uitleg door een Sigenergy Gold Installer uit Vlaanderen.',
  },
  {
    id:             'gbGqurBxbvE',
    tag:            'Capaciteitstarief',
    categorie:      'Thuisbatterij',
    titel:          'Capaciteitstarief in Vlaanderen: wat nu? MySigen import-beperking',
    beschrijving:   'Het capaciteitstarief in Vlaanderen zorgt voor extra kosten als u te veel vermogen afneemt. Kobe toont hoe u via de MySigen APP uw importvermogen beperkt en uw factuur onder controle houdt.',
    seoTitle:       'Capaciteitstarief Vlaanderen vermijden | MySigen import-beperking instellen',
    seoDescription: 'Hoe voorkomt u hoge kosten door het capaciteitstarief in Vlaanderen? Leer de MySigen import-beperking instellen met een Sigenergy Gold Installer.',
  },
  {
    id:             'f6mGJPZD8sQ',
    tag:            'Besparing',
    categorie:      'Thuisbatterij',
    titel:          'Peak shaving uitgelegd: bespaar op uw capaciteitstarief',
    beschrijving:   'Peak shaving is dé manier om uw capaciteitstarief drastisch te verlagen. Kobe demonstreert live in de MySigen APP hoe u pieken afvlakt en zo structureel bespaart op uw energiefactuur.',
    seoTitle:       'Peak shaving met MySigen APP | Bespaar op capaciteitstarief Vlaanderen',
    seoDescription: 'Ontdek hoe peak shaving via de MySigen APP u helpt besparen op het capaciteitstarief. Uitgelegd door SunSolutions, Sigenergy Gold Installer.',
  },
  {
    id:             'YvG5hQGNTT0',
    tag:            'Slim laden',
    categorie:      'Thuisbatterij',
    titel:          'Ontladen bij hoge energieprijzen via AI-sturing',
    beschrijving:   'Uw Sigenergy thuisbatterij laadt op wanneer energie goedkoop is en ontlaadt automatisch bij hoge prijzen. Kobe toont hoe de AI-sturing van MySigen dit volledig automatisch regelt.',
    seoTitle:       'Slim ontladen bij hoge energieprijzen | Sigenergy AI-sturing MySigen',
    seoDescription: 'Hoe stuurt Sigenergy automatisch uw thuisbatterij op basis van energieprijzen? Bekijk de AI-sturing van MySigen uitgelegd door een Gold Installer.',
  },
]

// ── Helper: single front card ─────────────────────────────────────────────────
// World-space rotation of card i = i*ANGLE_STEP + sceneAngle.
// Smallest normalized distance from 0° = closest to viewer.

function calcFront(angle: number): number {
  let best = 0
  let min  = Infinity
  for (let i = 0; i < COUNT; i++) {
    const facing     = ((i * ANGLE_STEP + angle) % 360 + 360) % 360
    const normalized = facing > 180 ? 360 - facing : facing
    if (normalized < min) { min = normalized; best = i }
  }
  return best
}

// ── Play button ───────────────────────────────────────────────────────────────

function PlayBtn({ size = 40 }: { size?: number }) {
  return (
    <span style={{
      width: `${size}px`, height: `${size}px`,
      borderRadius: '50%',
      border: '1.5px solid rgba(201,168,76,0.4)',
      background: 'rgba(10,12,16,0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#c9a84c', flexShrink: 0,
    }}>
      <svg viewBox="0 0 24 24" fill="currentColor" width={size * 0.4} height={size * 0.4}>
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  )
}

// ── Lightbox Modal ────────────────────────────────────────────────────────────

function Modal({ video, onClose }: { video: Vid; onClose: () => void }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const handleClose = useCallback(() => {
    if (iframeRef.current) iframeRef.current.src = ''
    onClose()
  }, [onClose])

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [handleClose])

  return (
    <motion.div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(10,12,16,0.92)',
        backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)',
        padding: '1rem',
      }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={handleClose}
    >
      <motion.div
        style={{
          position: 'relative', width: 'min(900px, 92vw)',
          background: '#141b2d',
          border: '1px solid rgba(201,168,76,0.3)',
          borderRadius: '4px', overflow: 'hidden',
        }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          aria-label="Sluit video"
          style={{
            position: 'absolute', top: '0.75rem', right: '0.75rem', zIndex: 10,
            background: 'rgba(13,18,32,0.85)',
            border: '1px solid rgba(201,168,76,0.25)',
            borderRadius: '4px', width: '2rem', height: '2rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(201,168,76,0.7)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(201,168,76,0.25)' }}
        >
          <X size={16} strokeWidth={1.5} color="#c9a84c" />
        </button>

        {/* Iframe 16:9 */}
        <div style={{ width: '100%', aspectRatio: '16 / 9', position: 'relative' }}>
          <iframe
            ref={iframeRef}
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            title={video.titel}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none', display: 'block' }}
          />
        </div>

        {/* Info */}
        <div style={{ padding: '1rem 1.25rem 1.5rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: '0.4rem' }}>
            {video.tag}
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontStyle: 'italic', fontSize: 'clamp(1rem, 2vw, 1.3rem)', color: '#f0ece4', marginBottom: '0.5rem', lineHeight: 1.3 }}>
            {video.titel}
          </h3>
          <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '0.85rem', color: '#c8c3b8', lineHeight: 1.65 }}>
            {video.beschrijving}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

export default function VideoCarousel3D() {
  const [modal,    setModal]    = useState<Vid | null>(null)
  const [hovered,  setHovered]  = useState(false)
  const [frontIdx, setFrontIdx] = useState(0)

  const sceneRef = useRef<HTMLDivElement>(null)
  const wrapRef  = useRef<HTMLDivElement>(null)

  // cardRefs → FRONT FACE divs (not the preserve-3d container).
  // Applying filter to the preserve-3d container itself flattens 3D and hides the back face.
  // Applying it to a child face avoids this.
  const cardRefs = useRef<(HTMLDivElement | null)[]>(Array.from({ length: COUNT }, () => null))

  const angle        = useRef(0)
  const vel          = useRef(0)
  const dragging     = useRef(false)
  const dragStartX   = useRef(0)
  const lastX        = useRef(0)
  const moved        = useRef(false)
  const hovRef       = useRef(false)
  const modalRef     = useRef(false)
  const frontRef     = useRef(0)
  const clickCardIdx = useRef(-1)
  const rafId        = useRef(0)

  useEffect(() => { hovRef.current  = hovered   }, [hovered])
  useEffect(() => { modalRef.current = !!modal  }, [modal])

  // ── RAF loop ──────────────────────────────────────────────────────────────
  useEffect(() => {
    let last = 0

    function tick(now: number) {
      const dt = last ? Math.min((now - last) / (1000 / 60), 3) : 1
      last = now

      if (!dragging.current) {
        if (Math.abs(vel.current) > 0.05) {
          vel.current   *= Math.pow(DECAY, dt)
          angle.current += vel.current * dt
        } else {
          vel.current = 0
          if (!modalRef.current) {
            const spd = (hovRef.current ? HOVER_SPD : AUTO_SPD) / 60
            angle.current += spd * dt
          }
        }
      }

      angle.current = ((angle.current % 360) + 360) % 360

      if (sceneRef.current) {
        sceneRef.current.style.transform = `rotateY(${angle.current}deg)`
      }

      // Single front card — smallest angular distance from 0°
      const fi = calcFront(angle.current)
      if (fi !== frontRef.current) {
        frontRef.current = fi
        setFrontIdx(fi)
      }

      // Per-card brightness + glow — applied to front face divs only
      for (let i = 0; i < COUNT; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        const facing   = ((i * ANGLE_STEP + angle.current) % 360 + 360) % 360
        const n        = facing > 180 ? facing - 360 : facing
        const frontCos = Math.cos((n * Math.PI) / 180)
        const isFront  = i === fi
        const bri      = isFront ? 1.0 : 0.32 + 0.68 * Math.max(0, frontCos)

        el.style.filter    = `brightness(${bri.toFixed(3)})`
        el.style.boxShadow = isFront
          ? 'inset 0 0 0 1.5px rgba(201,168,76,0.6), 0 0 28px rgba(201,168,76,0.18)'
          : 'inset 0 0 0 1.5px rgba(201,168,76,0.12)'
      }

      rafId.current = requestAnimationFrame(tick)
    }

    rafId.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId.current)
  }, [])

  // ── Modal helpers ─────────────────────────────────────────────────────────
  const open = useCallback((v: Vid) => {
    setModal(v)
    document.body.style.overflow = 'hidden'
  }, [])

  const close = useCallback(() => {
    setModal(null)
    document.body.style.overflow = ''
  }, [])

  // ── Pointer drag ──────────────────────────────────────────────────────────
  // setPointerCapture redirects pointerup to the wrapper, so onClick on card
  // divs never fires. Instead, track the clicked card via data-ci in onDown
  // and open the modal in onUp when no drag occurred.
  const onDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current   = true
    moved.current      = false
    dragStartX.current = e.clientX
    lastX.current      = e.clientX
    vel.current        = 0
    clickCardIdx.current = -1

    // Walk up from event target to find card container with data-ci
    let target = e.target as HTMLElement | null
    while (target && target !== wrapRef.current) {
      if (target.dataset.ci !== undefined) {
        clickCardIdx.current = parseInt(target.dataset.ci)
        break
      }
      target = target.parentElement
    }

    if (wrapRef.current) wrapRef.current.style.cursor = 'grabbing'
    e.currentTarget.setPointerCapture(e.pointerId)
  }, [])

  const onMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return
    const dx = e.clientX - lastX.current
    if (Math.abs(e.clientX - dragStartX.current) > CLICK_MAX) moved.current = true
    angle.current += dx * DRAG_SCALE
    vel.current    = dx * DRAG_SCALE
    lastX.current  = e.clientX
  }, [])

  const onUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false
    if (wrapRef.current) wrapRef.current.style.cursor = 'grab'

    if (!moved.current && clickCardIdx.current !== -1) {
      open(videos[clickCardIdx.current])
    }

    try { e.currentTarget.releasePointerCapture(e.pointerId) } catch { /* noop */ }
  }, [open])

  const info = videos[frontIdx]

  return (
    <section style={{
      background: `
        radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.04) 0%, transparent 70%),
        linear-gradient(180deg, #0a0c10 0%, #0d1220 100%)
      `,
      padding: '5rem 0 4rem',
    }}>
      <div className="container">

        {/* Section header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '3rem' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', display: 'block', marginBottom: '0.75rem' }}>
            Video&apos;s
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', color: '#f0ece4' }}>
            Leer van onze <em style={{ color: '#c9a84c' }}>experts</em>
          </h2>
        </motion.div>

        {/* ── DESKTOP: 3D CYLINDER ─────────────────────────────────────────── */}
        <div
          className="hidden md:block"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div
            ref={wrapRef}
            style={{
              width: '100%', height: '420px',
              perspective: '900px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'grab', touchAction: 'none', userSelect: 'none',
            }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
          >
            {/* Scene — rotated each RAF frame */}
            <div
              ref={sceneRef}
              style={{ width: 0, height: 0, transformStyle: 'preserve-3d', position: 'relative' }}
            >
              {videos.map((v, i) => (
                // Card container: pure 3D transform — NO filter here, it would flatten preserve-3d
                <div
                  key={v.id}
                  data-ci={String(i)}
                  style={{
                    position: 'absolute',
                    width:    `${CARD_W}px`,
                    height:   `${CARD_H}px`,
                    left:     `${-CARD_W / 2}px`,
                    top:      `${-CARD_H / 2}px`,
                    transform:      `rotateY(${i * ANGLE_STEP}deg) translateZ(${RADIUS}px)`,
                    transformStyle: 'preserve-3d',
                    cursor: 'pointer',
                  }}
                >
                  {/* ── Front face: receives filter + boxShadow via cardRefs ── */}
                  <div
                    ref={el => { cardRefs.current[i] = el }}
                    style={{
                      position: 'absolute', inset: 0,
                      borderRadius: '4px',
                      background: '#0d1220',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      display: 'flex', flexDirection: 'column',
                    }}
                  >
                    {/* Thumbnail */}
                    <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', flexShrink: 0, overflow: 'hidden', borderRadius: '4px 4px 0 0' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`}
                        alt={v.titel}
                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(10,12,16,0) 35%, rgba(10,12,16,0.65))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <PlayBtn size={40} />
                      </div>
                    </div>
                    {/* Body */}
                    <div style={{ padding: '0.7rem 0.8rem', flex: 1, overflow: 'hidden' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: '0.3rem' }}>
                        {v.tag}
                      </div>
                      <p style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.8rem', color: '#f0ece4', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' } as React.CSSProperties}>
                        {v.titel}
                      </p>
                    </div>
                  </div>

                  {/* ── Back face ── */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    borderRadius: '5px',
                    border: '1.5px solid rgba(201,168,76,0.18)',
                    background: '#0d1220',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    gap: '0.15rem',
                    padding: '1.5rem',
                    textAlign: 'center',
                  }}>
                    <div style={{ color: '#c9a84c', fontSize: '2rem', lineHeight: 1, marginBottom: '0.4rem' }}>★</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', lineHeight: 1.6 }}>
                      Sigenergy
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', lineHeight: 1.6 }}>
                      Gold Installer
                    </div>
                    <div style={{ width: '32px', height: '1px', background: 'rgba(201,168,76,0.35)', margin: '0.45rem 0' }} />
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.5)', lineHeight: 1.6 }}>
                      SunSolutions · Vlaanderen
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div style={{ minHeight: '120px', textAlign: 'center', marginTop: '1.5rem' }}>
            <AnimatePresence mode="wait">
              {hovered && (
                <motion.div
                  key={frontIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: '0.35rem' }}>
                    {info.tag}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '1rem', color: '#f0ece4', marginBottom: '0.4rem' }}>
                    {info.titel}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '0.85rem', color: '#c8c3b8', maxWidth: '480px', margin: '0 auto 0.9rem', lineHeight: 1.65 }}>
                    {info.beschrijving}
                  </p>
                  <button
                    onClick={() => open(info)}
                    style={{ background: '#c9a84c', color: '#0a0c10', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '0.6rem 1.5rem', border: 'none', borderRadius: '2px', cursor: 'pointer' }}
                  >
                    Bekijk video
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p style={{ textAlign: 'center', marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#c9a84c', opacity: 0.45 }}>
            Sleep om te draaien · klik voor video
          </p>
        </div>

        {/* ── MOBILE: VERTICAL STACK ───────────────────────────────────────── */}
        <div className="md:hidden">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {videos.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                style={{ background: '#0d1220', border: '1.5px solid rgba(201,168,76,0.18)', borderRadius: '4px', overflow: 'hidden', cursor: 'pointer' }}
                onClick={() => open(v)}
              >
                <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`} alt={v.titel} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,12,16,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <PlayBtn size={48} />
                  </div>
                </div>
                <div style={{ padding: '1rem 1rem 1.1rem' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: '0.4rem' }}>{v.tag}</div>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.95rem', color: '#f0ece4', marginBottom: '0.75rem', lineHeight: 1.4 }}>{v.titel}</h3>
                  <button
                    onClick={e => { e.stopPropagation(); open(v) }}
                    style={{ background: '#c9a84c', color: '#0a0c10', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '0.55rem 1.25rem', border: 'none', borderRadius: '2px', cursor: 'pointer' }}
                  >
                    Bekijk video
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {modal && <Modal video={modal} onClose={close} />}
      </AnimatePresence>
    </section>
  )
}
