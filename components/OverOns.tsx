'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Award, MapPin, ShieldCheck } from 'lucide-react'

const cards = [
  {
    icon: <Award size={28} color="var(--gold)" strokeWidth={1.5} />,
    title: 'Sigenergy Gold Installer',
    text: 'SunSolutions is officieel erkend Sigenergy Gold Installer — exclusief gecertificeerd voor Oost- en West-Vlaanderen. Deze status garandeert u de beste garantievoorwaarden, snelste service en toegang tot de volledige Sigenergy productlijn — inclusief de nieuwste generatie batterijen.',
  },
  {
    icon: <MapPin size={28} color="var(--gold)" strokeWidth={1.5} />,
    title: 'Actief in heel Vlaanderen',
    text: 'Vanuit Harelbeke bedienen wij particulieren en KMO\'s van kust tot Kempen — snel, persoonlijk en zonder tussenpersonen.',
  },
  {
    icon: <ShieldCheck size={28} color="var(--teal)" strokeWidth={1.5} />,
    title: 'RESCERT gecertificeerd',
    text: 'Al onze installateurs zijn RESCERT-erkend (nr. 04382). U werkt altijd met gecertificeerde vakmensen die voldoen aan de strengste Belgische normen.',
  },
]

export default function OverOns() {
  return (
    <section className="over-ons" id="over-ons">
      <div className="container">
        <div className="over-grid">
          <motion.div
            className="over-text"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/Images/logo/SunsolutionsTransparant.png"
              alt="SunSolutions"
              width={200}
              height={133}
              style={{ width: '160px', height: 'auto', display: 'block', objectFit: 'contain', opacity: 0.8, marginBottom: '1.5rem' }}
            />
            <span className="label">Over SunSolutions</span>
            <h2>15 jaar vakmanschap in hernieuwbare energie</h2>
            <p>
              SunSolutions werd opgericht vanuit een eenvoudige overtuiging: duurzame energie moet toegankelijk, betrouwbaar en betaalbaar zijn voor elke Vlaming. Vandaag zijn we uitgegroeid tot een van de meest vertrouwde installateurs in de regio.
            </p>
            <p>
              Elk project wordt persoonlijk begeleid — van de eerste offerte tot de definitieve oplevering. Geen callcenters, geen tussenpersonen. U spreekt rechtstreeks met de mensen die de installatie uitvoeren.
            </p>
            <a href="#contact" className="btn-gold" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Maak een afspraak
            </a>
          </motion.div>

          <div className="over-visual">
            {cards.map((card, i) => (
              <motion.div
                key={i}
                className="over-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="over-card-icon">{card.icon}</div>
                <div className="over-card-title">{card.title}</div>
                <div className="over-card-text">{card.text}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
