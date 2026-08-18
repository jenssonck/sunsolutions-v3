'use client'

import { motion } from 'framer-motion'
import { Handshake, ClipboardList, Wrench, CheckCircle } from 'lucide-react'

const ICON_PROPS = { size: 28, color: 'var(--gold)', strokeWidth: 1.5 }

const steps = [
  {
    number: '01',
    icon: <Handshake {...ICON_PROPS} />,
    title: 'Kennismaking',
    desc: 'Telefonisch of op locatie bespreken we uw noden, situatie en verwachtingen — volledig vrijblijvend.',
  },
  {
    number: '02',
    icon: <ClipboardList {...ICON_PROPS} />,
    title: 'Offerte op maat',
    desc: 'Binnen 48u ontvangt u een duidelijke offerte zonder verborgen kosten. Transparant, eerlijk en volledig.',
  },
  {
    number: '03',
    icon: <Wrench {...ICON_PROPS} />,
    title: 'Installatie',
    desc: 'Onze gecertificeerde installateurs voeren het werk vakkundig uit. Inclusief netaanvraag en AREI-keuring.',
  },
  {
    number: '04',
    icon: <CheckCircle {...ICON_PROPS} />,
    title: 'Oplevering',
    desc: 'Volledige ingebruikname, technische uitleg en permanente after-sales support. U staat er nooit alleen voor.',
  },
]

export default function Process() {
  return (
    <section className="process-section" id="proces">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">Hoe het werkt</span>
          <h2>Van offerte tot oplevering</h2>
          <p>Ons gestroomlijnd proces zorgt ervoor dat uw installatie soepel, snel en zonder zorgen verloopt.</p>
        </motion.div>

        <div className="process-steps">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="process-step"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
