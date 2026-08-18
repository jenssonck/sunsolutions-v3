'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Sun, Building2, Flame, Zap, Leaf, Home, MapPin } from 'lucide-react'

export const projects = [
  {
    id: 1,
    location: 'Kortrijk',
    title: 'Gezinswoning totaalpakket',
    desc: '12 kWp zonnepanelen gecombineerd met een Sigenergy 10kWh thuisbatterij. Op maat afgestemd op het gezinsverbruik van 7.200 kWh/jaar.',
    tags: ['Zonnepanelen', 'Sigenergy Batterij'],
    capaciteit: '12 kWp + 10kWh',
    besparing: '€1.850',
    zelfverbruik: '82%',
    icon: <Sun size={48} strokeWidth={1.5} color="#c9a84c" />,
    gradient: 'linear-gradient(145deg, #0d1220 0%, #1c2540 60%, #141b2d 100%)',
    categorie: 'zonnepanelen',
  },
  {
    id: 2,
    location: 'Gent',
    title: 'KMO productiehal',
    desc: '48 kWp installatie op een industrieel dak. Maximale ROI door hoog zelfverbruik overdag, tijdens piekuren van de productielijn.',
    tags: ['Zonnepanelen', 'KMO', 'Grootschalig'],
    capaciteit: '48 kWp',
    besparing: '€7.200',
    zelfverbruik: '91%',
    icon: <Building2 size={48} strokeWidth={1.5} color="#c9a84c" />,
    gradient: 'linear-gradient(145deg, #141b2d 0%, #0d1220 60%, #1c2540 100%)',
    categorie: 'zonnepanelen',
  },
  {
    id: 3,
    location: 'Brugge',
    title: 'Renovatie met warmtepomp',
    desc: 'Volledige dakrenovatie gecombineerd met 10 kWp zonnepanelen en een lucht-water warmtepomp voor verwarming én sanitair warm water.',
    tags: ['Dakrenovatie', 'Zonnepanelen', 'Warmtepomp'],
    capaciteit: '10 kWp + Warmtepomp',
    besparing: '€2.400',
    zelfverbruik: '76%',
    icon: <Flame size={48} strokeWidth={1.5} color="#c9a84c" />,
    gradient: 'linear-gradient(145deg, #1c2540 0%, #0d1220 55%, #141b2d 100%)',
    categorie: 'warmtepomp',
  },
  {
    id: 4,
    location: 'Antwerpen',
    title: 'Smart charging hub',
    desc: '4 slimme laadpalen voor een KMO met elektrische vloot, gekoppeld aan een Sigenergy 20kWh batterij voor intelligente piekafvlakking.',
    tags: ['Laadpalen', 'Sigenergy Batterij', 'Smart Grid'],
    capaciteit: '4× laadpaal + 20kWh',
    besparing: '€3.100',
    zelfverbruik: '88%',
    icon: <Zap size={48} strokeWidth={1.5} color="#c9a84c" />,
    gradient: 'linear-gradient(145deg, #141b2d 0%, #0a0c10 55%, #1c2540 100%)',
    categorie: 'laadpalen',
  },
  {
    id: 5,
    location: 'Leuven',
    title: 'Energieneutraal nieuwbouw',
    desc: '14 kWp zonnepanelen, lucht-water warmtepomp én Sigenergy 15kWh batterij. Nagenoeg volledig energieautonoom — E-peil 20.',
    tags: ['Zonnepanelen', 'Warmtepomp', 'Sigenergy Batterij'],
    capaciteit: '14 kWp + 15kWh',
    besparing: '€3.600',
    zelfverbruik: '94%',
    icon: <Leaf size={48} strokeWidth={1.5} color="#c9a84c" />,
    gradient: 'linear-gradient(145deg, #0d1220 0%, #1c2540 55%, #141b2d 100%)',
    categorie: 'thuisbatterij',
  },
  {
    id: 6,
    location: 'Hasselt',
    title: 'Langgevelboerderij',
    desc: '22 kWp met Sigenergy 30kWh opslag op een renovatieproject. Een van onze grootste residentiële installaties in de Kempen.',
    tags: ['Zonnepanelen', 'Sigenergy Batterij', 'Zelfvoorzienend'],
    capaciteit: '22 kWp + 30kWh',
    besparing: '€4.200',
    zelfverbruik: '97%',
    icon: <Home size={48} strokeWidth={1.5} color="#c9a84c" />,
    gradient: 'linear-gradient(145deg, #1c2540 0%, #141b2d 55%, #0d1220 100%)',
    categorie: 'thuisbatterij',
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function Realisaties() {
  return (
    <section className="realisaties-section" id="realisaties">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <span className="label">Onze realisaties</span>
          <h2>Projecten verspreid over heel Vlaanderen</h2>
          <p>Van Kortrijk tot Hasselt — elk project is maatwerk. Bekijk hieronder een selectie van onze recent afgeronde installaties.</p>
        </motion.div>

        <motion.div
          className="realisaties-grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {projects.map((project) => (
            <motion.div key={project.id} className="realisatie-card" variants={item}>
              {/* Image placeholder */}
              <div
                className="realisatie-image"
                style={{ background: project.gradient }}
              >
                <div className="realisatie-image-inner">
                  <span className="realisatie-image-icon">{project.icon}</span>
                  <span className="realisatie-image-text">{project.location}</span>
                  <span className="realisatie-kw">{project.capaciteit}</span>
                </div>
              </div>

              {/* Content */}
              <div className="realisatie-content">
                <div className="realisatie-location">
                  <MapPin size={14} strokeWidth={1.5} color="#c9a84c" style={{ display: 'inline', verticalAlign: 'middle' }} /> {project.location}
                </div>
                <h3 className="realisatie-title">{project.title}</h3>
                <p className="realisatie-desc">{project.desc}</p>
                <div className="realisatie-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="realisatie-tag">{tag}</span>
                  ))}
                </div>
                <div className="realisatie-stats">
                  <div>
                    <span className="realisatie-stat-value">{project.besparing}</span>
                    <span className="realisatie-stat-label">Jaarlijkse besparing</span>
                  </div>
                  <div>
                    <span className="realisatie-stat-value">{project.zelfverbruik}</span>
                    <span className="realisatie-stat-label">Zelfverbruik</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          style={{ textAlign: 'center', marginTop: '3rem' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <Link href="/realisaties" className="btn-outline">
            Bekijk alle realisaties →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
