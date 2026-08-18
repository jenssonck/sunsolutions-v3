'use client'

import { useRef, useEffect } from 'react'

// ── Constants ─────────────────────────────────────────────────────────────────

const NODE_COUNT = 52
const SPEED      = 0.28
const MAX_DIST   = 140
const BASE_ALPHA = 0.18

// ── Types ─────────────────────────────────────────────────────────────────────

type NodeColor = 'gold' | 'teal' | 'cream'

interface Node {
  x:          number
  y:          number
  vx:         number
  vy:         number
  r:          number
  color:      NodeColor
  pulseSpeed: number
  pulsePhase: number
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function makeNode(w: number, h: number, color: NodeColor): Node {
  const a = Math.random() * Math.PI * 2
  return {
    x:          Math.random() * w,
    y:          Math.random() * h,
    vx:         Math.cos(a) * SPEED,
    vy:         Math.sin(a) * SPEED,
    r:          0.8 + Math.random() * 1.6,
    color,
    pulseSpeed: 0.008 + Math.random() * 0.012,
    pulsePhase: Math.random() * Math.PI * 2,
  }
}

function initNodes(w: number, h: number): Node[] {
  const goldCount  = Math.round(NODE_COUNT * 0.22)   // ~11
  const tealCount  = Math.round(NODE_COUNT * 0.08)   // ~4
  const creamCount = NODE_COUNT - goldCount - tealCount

  const ns: Node[] = [
    ...Array.from({ length: goldCount  }, () => makeNode(w, h, 'gold')),
    ...Array.from({ length: tealCount  }, () => makeNode(w, h, 'teal')),
    ...Array.from({ length: creamCount }, () => makeNode(w, h, 'cream')),
  ]

  // Shuffle
  for (let i = ns.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[ns[i], ns[j]] = [ns[j], ns[i]]
  }
  return ns
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef  = useRef<Node[]>([])
  const mouseRef  = useRef({ x: -999, y: -999 })
  const rafId     = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // ── Resize ──────────────────────────────────────────────────────────────
    const resize = () => {
      const p = canvas.parentElement
      if (!p) return
      canvas.width  = p.offsetWidth
      canvas.height = p.offsetHeight
      nodesRef.current = initNodes(canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    // ── Mouse tracking (document-level, position relative to canvas) ────────
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top  && e.clientY <= rect.bottom
      ) {
        mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
      } else {
        mouseRef.current = { x: -999, y: -999 }
      }
    }
    window.addEventListener('mousemove', onMove)

    // ── RAF loop ─────────────────────────────────────────────────────────────
    const tick = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      // Move + bounce nodes
      for (const n of nodesRef.current) {
        n.x += n.vx; n.y += n.vy
        if (n.x < 0) { n.x = 0; n.vx =  Math.abs(n.vx) }
        if (n.x > w) { n.x = w; n.vx = -Math.abs(n.vx) }
        if (n.y < 0) { n.y = 0; n.vy =  Math.abs(n.vy) }
        if (n.y > h) { n.y = h; n.vy = -Math.abs(n.vy) }
        n.pulsePhase += n.pulseSpeed
      }

      // Draw connections
      for (let i = 0; i < nodesRef.current.length; i++) {
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const a = nodesRef.current[i]
          const b = nodesRef.current[j]
          const dx   = a.x - b.x
          const dy   = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist > MAX_DIST) continue

          const midX = (a.x + b.x) * 0.5
          const midY = (a.y + b.y) * 0.5
          const md   = Math.sqrt((midX - mx) ** 2 + (midY - my) ** 2)
          const base = (1 - dist / MAX_DIST) * BASE_ALPHA

          let R: number, G: number, B: number, alpha: number, lw: number

          if (md < 80) {
            // Near mouse — gold highlight
            R = 201; G = 168; B = 76; alpha = base * 4.5; lw = 0.9
          } else if (a.color === 'gold' || b.color === 'gold') {
            R = 201; G = 168; B = 76; alpha = base * 1.6; lw = 0.45
          } else if (a.color === 'teal' || b.color === 'teal') {
            R = 45;  G = 212; B = 191; alpha = base * 1.4; lw = 0.45
          } else {
            R = 240; G = 236; B = 228; alpha = base * 0.9; lw = 0.45
          }

          ctx.strokeStyle = `rgba(${R},${G},${B},${Math.min(alpha, 1)})`
          ctx.lineWidth   = lw
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      // Draw nodes
      for (const n of nodesRef.current) {
        const pulse = (Math.sin(n.pulsePhase) + 1) * 0.5
        const dm    = Math.sqrt((n.x - mx) ** 2 + (n.y - my) ** 2)
        const nearM = dm < 90

        let R: number, G: number, B: number
        if      (n.color === 'gold') { R = 201; G = 168; B = 76  }
        else if (n.color === 'teal') { R = 45;  G = 212; B = 191 }
        else                         { R = 240; G = 236; B = 228 }

        const nr = n.r + pulse * 0.5 + (nearM ? 1.4 : 0)

        // Radial glow for gold + teal
        if (n.color !== 'cream') {
          const ga = nearM ? 0.12 : 0.06
          const gr = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, nr * 3.5)
          gr.addColorStop(0, `rgba(${R},${G},${B},${ga})`)
          gr.addColorStop(1, `rgba(${R},${G},${B},0)`)
          ctx.fillStyle = gr
          ctx.beginPath()
          ctx.arc(n.x, n.y, nr * 3.5, 0, Math.PI * 2)
          ctx.fill()
        }

        // Node dot
        const da = (n.color === 'cream' ? 0.45 : 0.65) + pulse * 0.25 + (nearM ? 0.2 : 0)
        ctx.fillStyle = `rgba(${R},${G},${B},${Math.min(da, 1)})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, nr, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId.current = requestAnimationFrame(tick)
    }

    rafId.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      'absolute',
        inset:         0,
        zIndex:        0,
        pointerEvents: 'none',
        display:       'block',
      }}
    />
  )
}
