'use client'

import { motion } from 'framer-motion'
import { Sun, Battery, Thermometer, Zap, Home, Droplets } from 'lucide-react'

const ICON_PROPS = { size: 28, color: 'var(--gold)', strokeWidth: 1.5 }

const diensten = [
  {
    icon: <Sun {...ICON_PROPS} />,
    title: 'Zonnepanelen',
    desc: 'Hoogrendement zonnepanelen op maat van uw dak en verbruik. Wij selecteren de beste panelen voor uw situatie en installeren ze met de grootste zorg.',
  },
  {
    icon: <Battery {...ICON_PROPS} />,
    title: 'Thuisbatterijen',
    desc: 'Sla uw zonne-energie op voor gebruik \'s avonds en \'s nachts. Met een Sigenergy thuisbatterij wordt u maximaal onafhankelijk van het net.',
  },
  {
    icon: <Thermometer {...ICON_PROPS} />,
    title: 'Warmtepompen',
    desc: 'Een lucht-water of lucht-lucht warmtepomp verwarmt uw woning tot 4x efficiënter dan een traditionele verwarmingsinstallatie.',
  },
  {
    icon: <Zap {...ICON_PROPS} />,
    title: 'Laadpalen',
    desc: 'Laad uw elektrisch voertuig thuis op met groene stroom. Slimme laadpalen die communiceren met uw zonnepanelen en batterij.',
  },
  {
    icon: <Home {...ICON_PROPS} />,
    title: 'Dakrenovatie',
    desc: 'Een nieuw dak en zonnepanelen in één werkaanbesteding. Wij coördineren alles van A tot Z, inclusief premies en netaanvraag.',
  },
  {
    icon: <Droplets {...ICON_PROPS} />,
    title: 'Zonneboilers',
    desc: 'Verwarm uw sanitair water gratis met zonne-energie. Een zonneboiler recupereert tot 65% van uw jaarlijks verbruik voor warm water.',
  },
]

const EASE = [0.22, 1, 0.36, 1] as const

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const card = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export default function Diensten() {
  return (
    <section className="diensten" id="diensten">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">Wat wij doen</span>
          <h2>Ons volledige dienstenpakket</h2>
          <p>Van zonnepanelen tot warmtepompen — wij bieden een totaaloplossing voor uw energiebehoeften, volledig op maat.</p>
        </motion.div>

        <motion.div
          className="diensten-grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {diensten.map((d, i) => (
            <motion.div key={i} className="dienst-card" variants={card}>
              <div className="dienst-icon">{d.icon}</div>
              <div className="dienst-title">{d.title}</div>
              <p className="dienst-desc">{d.desc}</p>
              <a href="#contact" className="dienst-link" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                Meer info →
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
