'use client'

import { motion } from 'framer-motion'

const team = [
  {
    initials: 'KD',
    name: 'Kobe Desmet',
    role: 'Zaakvoerder & Lead Installer',
    bio: 'Oprichter van SunSolutions met 15+ jaar ervaring in hernieuwbare energie. Kobe staat persoonlijk in voor kwaliteitscontrole bij elke installatie.',
    tags: ['Sigenergy Certified', 'RESCERT 04382'],
  },
  {
    initials: 'LV',
    name: 'Lowie Vandenberghe',
    role: 'Senior Installateur',
    bio: 'Specialist in complexe dak- en zonnepaneelinstallaties. 10+ jaar ervaring en een passie voor technische perfectie bij elk project.',
    tags: ['RESCERT', 'Dakspecialist'],
  },
  {
    initials: 'ND',
    name: 'Nathalie Declercq',
    role: 'Klantenbeheer & Offertes',
    bio: 'Eerste aanspreekpunt voor al uw vragen. Nathalie begeleidt elk dossier van het eerste contact tot de definitieve oplevering.',
    tags: ['Klantenbeheer', 'Premies & Subsidies'],
  },
  {
    initials: 'RP',
    name: 'Ruben Pieters',
    role: 'Elektricien & Installateur',
    bio: 'Erkend elektricien gespecialiseerd in thuisbatterijen en laadpalen. Elke installatie wordt afgewerkt met de hoogste precisie.',
    tags: ['Erkend Elektricien', 'Laadpalen'],
  },
]

const EASE = [0.22, 1, 0.36, 1] as const

const teamCardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: EASE },
  }),
}

export default function Team() {
  return (
    <section className="team-section" id="team">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">Ons team</span>
          <h2>De mensen achter SunSolutions</h2>
          <p>15+ jaar ervaring, vakmanschap en persoonlijke service — dat zijn de mensen die elke installatie tot een succes maken.</p>
        </motion.div>

        <div className="team-grid">
          {team.map((member, i) => (
            <motion.div
              key={i}
              className="team-card"
              custom={i}
              variants={teamCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <div className="team-photo-wrap">
                <motion.div
                  className="team-photo"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="team-photo-placeholder">{member.initials}</div>
                </motion.div>
                <div className="team-photo-glow" />
              </div>

              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p className="team-bio">{member.bio}</p>
                <div className="team-tags">
                  {member.tags.map((tag, j) => (
                    <span key={j} className="team-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
