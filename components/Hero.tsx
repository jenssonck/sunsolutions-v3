'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
}

export default function Hero() {
  // wrapperRef: tall div (250vh) that drives the sticky scroll phase
  const wrapperRef  = useRef<HTMLDivElement>(null)
  const sectionRef  = useRef<HTMLElement>(null)
  const bgWrapRef   = useRef<HTMLDivElement>(null)
  const contentRef  = useRef<HTMLDivElement>(null)
  const eyebrowRef  = useRef<HTMLDivElement>(null)
  const titleRef    = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef      = useRef<HTMLDivElement>(null)
  const badgesRef   = useRef<HTMLDivElement>(null)
  const goldSpanRef = useRef<HTMLSpanElement>(null)
  const orb1Ref     = useRef<HTMLDivElement>(null)
  const orb2Ref     = useRef<HTMLDivElement>(null)
  const orb3Ref     = useRef<HTMLDivElement>(null)
  const logoRef     = useRef<HTMLDivElement>(null)

  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 1,
        duration: Math.random() * 8 + 14,
        delay: Math.random() * 8,
      }))
    )
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const wrapper = wrapperRef.current
    if (!section || !wrapper) return

    const ctx = gsap.context(() => {
      // ── 4. Background zoom — scale 1 → 1.12 over 13s, continuous ──────
      gsap.to(bgWrapRef.current, {
        scale: 1.12,
        duration: 13,
        ease: 'none',
        repeat: -1,
        yoyo: true,
      })

      // ── Decorative orbs ─────────────────────────────────────────────────
      gsap.to(orb1Ref.current, {
        x: 50, y: -30, scale: 1.08,
        duration: 11, repeat: -1, yoyo: true, ease: 'sine.inOut',
      })
      gsap.to(orb2Ref.current, {
        x: -40, y: 40, scale: 0.94,
        duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 3,
      })
      gsap.to(orb3Ref.current, {
        x: 30, y: -25,
        duration: 12.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 7,
      })

      // ── 2. Scroll reveal — each element drops in from above on its own trigger
      //
      //  Wrapper is 250vh → hero section is sticky for 150vh of scroll.
      //  Trigger positions as % of wrapper height (250vh):
      //    5%  = 12.5vh scroll → eyebrow
      //   14%  = 35vh  scroll → heading
      //   24%  = 60vh  scroll → subtext
      //   34%  = 85vh  scroll → buttons
      //   44%  = 110vh scroll → badges
      //  Hero unsticks at 60% (150vh) — giving 40vh of read-time after last reveal.
      // ─────────────────────────────────────────────────────────────────────
      const ctaChildren = Array.from(ctaRef.current?.children ?? [])

      gsap.set(logoRef.current,     { opacity: 0, scale: 0.88 })
      gsap.set(eyebrowRef.current,  { opacity: 0, y: -55 })
      gsap.set(titleRef.current,    { opacity: 0, y: -45 })
      gsap.set(subtitleRef.current, { opacity: 0, y: -40 })
      gsap.set(ctaChildren,         { opacity: 0, y: -35 })
      gsap.set(badgesRef.current,   { opacity: 0, y: -25 })

      const st = (pct: string) => ({
        trigger: wrapper,
        start: `top+=${pct} top`,
        once: true,
      })

      // Logo: reveals first (branding anchor), then breathes very subtly
      gsap.to(logoRef.current, {
        opacity: 0.92, scale: 1, duration: 0.8, ease: 'power2.out',
        scrollTrigger: st('2%'),
        onComplete: () => {
          gsap.to(logoRef.current, {
            scale: 1.04, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut',
          })
        },
      })

      gsap.to(titleRef.current, {
        opacity: 1, y: 0, duration: 1.2, ease: 'power2.out',
        scrollTrigger: st('5%'),
      })
      gsap.to(eyebrowRef.current, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: st('14%'),
      })
      gsap.to(subtitleRef.current, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
        scrollTrigger: st('24%'),
      })
      gsap.to(ctaChildren, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.15,
        scrollTrigger: st('34%'),
      })
      gsap.to(badgesRef.current, {
        opacity: 1, y: 0, duration: 0.5, ease: 'power1.out',
        scrollTrigger: st('44%'),
      })

      // ── 3. Gold glow pulse — continuous 2.5s sine loop ──────────────────
      gsap.to(goldSpanRef.current, {
        textShadow:
          '0 0 16px rgba(201,168,76,0.7), 0 0 40px rgba(201,168,76,0.35), 0 0 80px rgba(201,168,76,0.12)',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // ── 1. Mouse tracking parallax — desktop only (≥768px) ──────────────
      let rafId: number | null = null

      const onMouseMove = (e: MouseEvent) => {
        if (window.innerWidth < 768) return
        if (rafId !== null) cancelAnimationFrame(rafId)
        rafId = requestAnimationFrame(() => {
          const rect = section.getBoundingClientRect()
          const dx = (e.clientX - rect.left  - rect.width  / 2) / (rect.width  / 2)
          const dy = (e.clientY - rect.top   - rect.height / 2) / (rect.height / 2)
          gsap.to(contentRef.current, {
            x: dx * 18,
            y: dy * 12,
            duration: 0.9,
            ease: 'power2.out',
            overwrite: 'auto',
          })
          rafId = null
        })
      }

      const onMouseLeave = () => {
        gsap.to(contentRef.current, {
          x: 0, y: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          overwrite: 'auto',
        })
      }

      section.addEventListener('mousemove', onMouseMove, { passive: true })
      section.addEventListener('mouseleave', onMouseLeave)

      return () => {
        section.removeEventListener('mousemove', onMouseMove)
        section.removeEventListener('mouseleave', onMouseLeave)
        if (rafId !== null) cancelAnimationFrame(rafId)
      }
    }, wrapper)

    return () => ctx.revert()
  }, [])

  // Logo hover: gold glow + slight scale
  const onLogoEnter = () => {
    gsap.to(logoRef.current, {
      scale: 1.08,
      filter: 'drop-shadow(0 0 8px rgba(212,175,55,0.75)) drop-shadow(0 0 22px rgba(212,175,55,0.4))',
      duration: 0.4, ease: 'power2.out', overwrite: 'auto',
    })
  }
  const onLogoLeave = () => {
    gsap.to(logoRef.current, {
      scale: 1.04,
      filter: 'drop-shadow(0 0 0px rgba(212,175,55,0))',
      duration: 0.4, ease: 'power2.inOut', overwrite: 'auto',
    })
  }

  // Button hover: gold glow intensifies
  const onBtnEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      boxShadow: '0 0 20px rgba(201,168,76,0.5), 0 0 48px rgba(201,168,76,0.22)',
      duration: 0.25,
      overwrite: 'auto',
    })
  }
  const onBtnLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      boxShadow: '0 0 0px rgba(201,168,76,0)',
      duration: 0.35,
      overwrite: 'auto',
    })
  }

  return (
    // Tall wrapper creates 150vh of sticky scroll space (250vh - 100vh section)
    <div ref={wrapperRef} style={{ height: '250vh' }}>
      <section
        className="hero"
        id="hero"
        ref={sectionRef}
        style={{ position: 'sticky', top: 0, height: '100vh' }}
      >
        {/* Particle keyframe — React 19 hoists <style> to <head> and dedupes it */}
        <style>{`
          @keyframes heroParticleFade {
            0%, 100% { opacity: 0; transform: scale(1); }
            40%, 60%  { opacity: 0.65; transform: scale(1.4); }
          }
        `}</style>

        {/* ── Background with zoom ───────────────────────────────────── */}
        <div
          ref={bgWrapRef}
          style={{ position: 'absolute', inset: 0, zIndex: 0, willChange: 'transform' }}
        >
          <Image
            src="/Images/projecten/Hero-dak.jpg"
            alt="SunSolutions zonnepanelen installatie"
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
          />
        </div>

        {/* ── Cinematic overlay ──────────────────────────────────────── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
            background:
              'linear-gradient(180deg, rgba(10,12,16,0.72) 0%, rgba(10,12,16,0.55) 40%, rgba(10,12,16,0.88) 80%, rgba(10,12,16,0.97) 100%)',
          }}
        />

        {/* ── Ambient orbs ──────────────────────────────────────────── */}
        <div
          ref={orb1Ref}
          aria-hidden="true"
          className="hero-orb"
          style={{
            width: 560, height: 560,
            background: 'radial-gradient(circle, rgba(201,168,76,0.14) 0%, transparent 70%)',
            top: '-15%', left: '-8%',
          }}
        />
        <div
          ref={orb2Ref}
          aria-hidden="true"
          className="hero-orb"
          style={{
            width: 480, height: 480,
            background: 'radial-gradient(circle, rgba(45,212,191,0.07) 0%, transparent 70%)',
            bottom: '-10%', right: '-5%',
          }}
        />
        <div
          ref={orb3Ref}
          aria-hidden="true"
          className="hero-orb"
          style={{
            width: 320, height: 320,
            background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)',
            top: '40%', right: '20%',
          }}
        />

        {/* ── Gold particles ────────────────────────────────────────── */}
        <div className="hero-particles" aria-hidden="true">
          {particles.map((p) => (
            <div
              key={p.id}
              className="hero-particle"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                animation: `heroParticleFade ${p.duration}s ${p.delay}s ease-in-out infinite`,
                opacity: 0,
              }}
            />
          ))}
        </div>

        {/* ── Sigenergy Gold Installer logo — top-right, outside parallax ── */}
        <div
          ref={logoRef}
          className="hero-logo-badge"
          onMouseEnter={onLogoEnter}
          onMouseLeave={onLogoLeave}
        >
          <Image
            src="/Images/logo/sigenergy_gold_installer_transparent.png"
            alt="Sigenergy Gold Installer — officieel gecertificeerd"
            width={160}
            height={160}
            style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }}
          />
        </div>

        {/* ── Hero content ──────────────────────────────────────────── */}
        <div className="container" style={{ position: 'relative', zIndex: 4 }}>
          <div className="hero-content" ref={contentRef} style={{ willChange: 'transform' }}>

            <h1 className="hero-title" ref={titleRef}>
              Zonnepanelen + Besparing:<br />
              <span className="gold" ref={goldSpanRef}>
                Van offerte tot installatie in enkele weken
              </span>
            </h1>

            <div
              ref={eyebrowRef}
              className="hero-eyebrow"
              style={{ marginTop: '0.75rem', marginBottom: '1rem' }}
            >
              Sigenergy Gold Installer · Exclusief gecertificeerd voor Vlaanderen
            </div>

            <p className="hero-subtitle" ref={subtitleRef}>
              130+ families besparen al op hun energiefactuur — van enkele honderden tot
              duizenden euro's per jaar afhankelijk van hun verbruik.
              <br /><br />
              Gratis offerte. Geen verborgen kosten. Geen callcenters. Alleen vakmanschap.
            </p>

            <div className="hero-cta" ref={ctaRef}>
              <a
                href="tel:+32470294423"
                className="btn-gold"
                onMouseEnter={onBtnEnter}
                onMouseLeave={onBtnLeave}
              >
                📞 Bel SunSolutions voor gratis offerte: +32 (0)470294423
              </a>
              <a
                href="#contact"
                className="btn-outline"
                onMouseEnter={onBtnEnter}
                onMouseLeave={onBtnLeave}
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Of bereken uw besparing online →
              </a>
            </div>

            <div
              ref={badgesRef}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0 0.75rem',
                fontSize: '0.78rem',
                color: 'rgba(201,168,76,0.85)',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.03em',
              }}
            >
              <span>✓ Sigenergy Gold Installer</span>
              <span style={{ color: 'rgba(201,168,76,0.3)' }}>|</span>
              <span>✓ RESCERT 04382</span>
              <span style={{ color: 'rgba(201,168,76,0.3)' }}>|</span>
              <span>✓ 130+ reviews (4,9★)</span>
              <span style={{ color: 'rgba(201,168,76,0.3)' }}>|</span>
              <span>✓ €18M+ besparing gerealiseerd</span>
            </div>

          </div>
        </div>

        {/* ── Scroll indicator ──────────────────────────────────────── */}
        <div className="hero-scroll-hint">
          <span className="hero-scroll-text">Scroll</span>
          <span className="hero-scroll-line" />
        </div>
      </section>
    </div>
  )
}
