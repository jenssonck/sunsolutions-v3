'use client'

import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Sun, Shield, CheckCircle2, Activity, Wrench, DollarSign } from 'lucide-react'

interface CardProps {
  icon: ReactNode
  title: string
  description: string
  links?: Array<{ text: string; href: string; isDownload?: boolean }>
  delay: number
}

function ServiceCard({ icon, title, description, links, delay }: CardProps) {
  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <div className="border border-white/20 bg-transparent rounded-lg h-full hover:border-white/30 transition-colors duration-300" style={{ padding: '1.5rem' }}>
        <div className="mb-6">{icon}</div>
        <h3 className="font-cormorant text-2xl text-[#f0ece4] mb-4">{title}</h3>
        <p className="text-[#f0ece4]/80 text-base leading-relaxed">{description}</p>
        {links && links.length > 0 && (
          <div className="space-y-2 mt-4 pt-4 border-t border-white/5">
            {links.map((link, idx) => (
              <div key={idx}>
                <a
                  href={link.href}
                  download={link.isDownload || undefined}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-[#c9a84c] hover:text-white text-sm font-semibold underline transition-colors"
                >
                  {link.text}
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function WaarumSunSolutionsSection() {
  const cards: CardProps[] = [
    {
      icon: <Sun className="w-12 h-12 text-[#c9a84c]" strokeWidth={1.5} />,
      title: 'Hoge opbrengst',
      description:
        'AIKO NEOSTAR 3S+54 zonnepanelen — 23,8% efficiëntie, 460-475W per paneel. Dual-glass bifaciale constructie met N-type ABC technologie. Intersolar Award 2023 winnaar. Maximale productie per m² dakoppervlak.',
      links: [
        { text: 'Download NEOSTAR datasheet', href: '/PDF/Aiko/aiko-neostar-3s54-datasheet-nl.pdf', isDownload: true },
      ],
      delay: 0,
    },
    {
      icon: <Shield className="w-12 h-12 text-[#c9a84c]" strokeWidth={1.5} />,
      title: '30 jaar garantie',
      description:
        '25 jaar productgarantie + 30 jaar prestatiegarantie (opbrengst). Uw investering is volledig beschermd over de volledige levensduur.',
      links: [],
      delay: 0.1,
    },
    {
      icon: <CheckCircle2 className="w-12 h-12 text-[#c9a84c]" strokeWidth={1.5} />,
      title: 'RESCERT erkend',
      description:
        'Alle installateurs zijn RESCERT-gecertificeerd (nr. 04382). Verifieer onze certificering op rescert.be. U werkt met vakmensen die voldoen aan de strengste Belgische veiligheidsnormen.',
      links: [{ text: 'Controleer op rescert.be →', href: 'https://rescert.be' }],
      delay: 0.2,
    },
    {
      icon: <Activity className="w-12 h-12 text-[#c9a84c]" strokeWidth={1.5} />,
      title: 'Slimme monitoring',
      description:
        'Real-time opvolging via de Sigenergy app. U ziet uw productie, verbruik en besparing live op uw smartphone.',
      links: [],
      delay: 0.3,
    },
    {
      icon: <Wrench className="w-12 h-12 text-[#c9a84c]" strokeWidth={1.5} />,
      title: 'Volledige service',
      description:
        'Van dakanalyse en netaanvraag tot AREI-keuring en inbedrijfstelling — wij regelen alles. U doet niets, wij regelen alles.',
      links: [],
      delay: 0.4,
    },
    {
      icon: <DollarSign className="w-12 h-12 text-[#c9a84c]" strokeWidth={1.5} />,
      title: 'Beste prijs-kwaliteit',
      description:
        'Transparante offerte zonder verborgen kosten. Wij helpen u ook met het aanvragen van alle beschikbare premies en subsidies.',
      links: [],
      delay: 0.5,
    },
  ]

  return (
    <section className="bg-[#0d1220] py-20 px-4 md:px-8 w-full">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 flex flex-col items-center w-full"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#c9a84c]" />
            <span className="text-[#c9a84c] text-sm uppercase tracking-widest">Waarom SunSolutions</span>
            <div className="w-8 h-px bg-[#c9a84c]" />
          </div>
          <h2 className="font-cormorant text-5xl md:text-6xl text-[#f0ece4] mb-6">
            Wat u van ons kunt verwachten
          </h2>
          <p className="text-[#f0ece4] text-lg max-w-2xl mx-auto">
            Kwaliteit, transparantie en vakmanschap — dat zijn de drie pijlers van elke installatie die we uitvoeren.
          </p>
        </motion.div>

        <div className="flex justify-center w-full px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
            {cards.map((card, idx) => (
              <ServiceCard key={idx} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
