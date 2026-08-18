'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

const reviews = [
  { id: 1, name: 'K. Vermeersch', location: 'Kortrijk', rating: 5, text: 'Uitstekend bedrijf! Van de eerste offerte tot de eindoplevering alles vlekkeloos geregeld. De Sigenergy batterij werkt perfect samen met onze zonnepanelen.', service: 'Zonnepanelen + Thuisbatterij' },
  { id: 2, name: 'M. De Smedt', location: 'Gent', rating: 5, text: 'Professioneel team dat zijn beloften nakomt. Geen verborgen kosten, eerlijke communicatie en installatie op slechts 4 dagen na bevestiging. Echte aanrader!', service: 'Warmtepomp' },
  { id: 3, name: 'P. Janssen', location: 'Antwerpen', rating: 5, text: 'Als Gold Installer van Sigenergy leveren ze echt topkwaliteit. De opbrengst van onze installatie overtreft de beloofde cijfers — meer dan tevreden.', service: 'Zonnepanelen 12 kWp' },
  { id: 4, name: 'S. Van Acker', location: 'Brugge', rating: 5, text: 'Kobe nam de tijd om alles grondig uit te leggen en de juiste keuzes te maken voor onze woning. De laadpaal werkt perfect in combinatie met de panelen.', service: 'Laadpaal + Zonnepanelen' },
  { id: 5, name: 'H. Claes', location: 'Hasselt', rating: 5, text: 'Buitengewone service. Ze communiceren proactief, werken netjes en respecteren afspraken. Zelden een bedrijf meegemaakt dat zo klantgericht werkt.', service: 'Dakrenovatie + Zonnepanelen' },
  { id: 6, name: 'E. Willems', location: 'Leuven', rating: 5, text: 'Na vergelijken met meerdere installateurs viel onze keuze op SunSolutions. Achteraf de beste beslissing: prijs-kwaliteit uitstekend, begeleiding top.', service: 'Thuisbatterij Sigenergy' },
  { id: 7, name: 'F. Bogaert', location: 'Mechelen', rating: 5, text: 'De warmtepomp is al maanden in gebruik en we besparen enorm op energiekosten. Installatie was snel en zonder rompslomp. Absolute aanrader.', service: 'Warmtepomp + Zonnepanelen' },
  { id: 8, name: 'A. Goossens', location: 'Dendermonde', rating: 5, text: 'SunSolutions combineerde onze dakrenovatie met zonnepanelen en een batterij. Volledig ontzorgd van A tot Z. Het resultaat is werkelijk prachtig.', service: 'Dakrenovatie + Zonnepanelen + Batterij' },
]

const DRAG_THRESHOLD = 50

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStartX, setDragStartX] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const n = reviews.length

  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % n)
    }, 4500)
  }, [n])

  useEffect(() => {
    startAutoPlay()
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [startAutoPlay])

  const goTo = useCallback((idx: number) => {
    setCurrent(((idx % n) + n) % n)
    startAutoPlay()
  }, [n, startAutoPlay])

  const getOffset = (idx: number) => {
    let off = idx - current
    if (off > n / 2) off -= n
    if (off < -n / 2) off += n
    return off
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    setDragStartX(e.clientX)
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return
    const delta = e.clientX - dragStartX
    if (delta < -DRAG_THRESHOLD) goTo(current + 1)
    else if (delta > DRAG_THRESHOLD) goTo(current - 1)
    setIsDragging(false)
    startAutoPlay()
  }

  return (
    <section className="reviews-section" id="reviews">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">Klantenervaringen</span>
          <h2>Wat onze klanten zeggen</h2>
          <p>130+ Google-reviews · gemiddeld 4,9 op 5 sterren</p>
        </motion.div>

        <div
          className="reviews-stage"
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={(e) => { if (isDragging) handlePointerUp(e) }}
        >
          {reviews.map((review, i) => {
            const offset = getOffset(i)
            if (Math.abs(offset) > 2) return null
            const abs = Math.abs(offset)
            const isActive = offset === 0

            return (
              <div
                key={review.id}
                className={`review-card${isActive ? ' is-active' : ''}`}
                style={{
                  transform: `translateX(${offset * 54}%) rotateY(${offset * -30}deg) scale(${1 - abs * 0.11})`,
                  opacity: abs >= 2 ? 0.3 : abs === 1 ? 0.6 : 1,
                  zIndex: 10 - abs,
                  filter: abs > 0 ? `blur(${abs * 0.6}px)` : 'none',
                  pointerEvents: isActive ? 'auto' : 'none',
                }}
              >
                <div className="review-stars">{'★'.repeat(review.rating)}</div>
                <p className="review-text">&ldquo;{review.text}&rdquo;</p>
                <div className="review-author">
                  <div className="review-avatar">{review.name[0]}</div>
                  <div>
                    <div className="review-name">{review.name}</div>
                    <div className="review-meta">{review.location}</div>
                    <span className="review-service">{review.service}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="reviews-nav">
          <button className="reviews-arrow" onClick={() => goTo(current - 1)} aria-label="Vorige">←</button>
          <div className="reviews-dots">
            {reviews.map((_, i) => (
              <button
                key={i}
                className={`reviews-dot${i === current ? ' active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
          <button className="reviews-arrow" onClick={() => goTo(current + 1)} aria-label="Volgende">→</button>
        </div>
      </div>
    </section>
  )
}
