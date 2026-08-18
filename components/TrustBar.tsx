'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface CounterProps {
  to: number
  decimals?: number
  suffix?: string
  prefix?: string
}

function Counter({ to, decimals = 0, suffix = '', prefix = '' }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const val = useMotionValue(0)
  const spring = useSpring(val, { mass: 0.6, stiffness: 60, damping: 14 })
  const display = useTransform(spring, (v) =>
    decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString()
  )

  useEffect(() => {
    if (isInView) val.set(to)
  }, [isInView, val, to])

  return (
    <span ref={ref} className="trust-value">
      {prefix}
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  )
}

const stats = [
  { prefix: '', value: 4.9, suffix: '★', decimals: 1, label: 'Google rating' },
  { prefix: '', value: 130, suffix: '+', decimals: 0, label: 'Tevreden klanten' },
  { prefix: '', value: 15, suffix: '+', decimals: 0, label: 'Jaar ervaring' },
  { prefix: '', value: 0, suffix: '', decimals: 0, label: 'Sigenergy Gold Installer', isText: true },
]

export default function TrustBar() {
  return (
    <div className="trust-bar">
      <div className="container">
        <div className="trust-inner">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="trust-item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {stat.isText ? (
                <span className="trust-value" style={{ fontSize: '1.2rem', letterSpacing: '0.02em' }}>
                  Gold Installer
                </span>
              ) : (
                <Counter to={stat.value} decimals={stat.decimals} suffix={stat.suffix} prefix={stat.prefix} />
              )}
              <span className="trust-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
