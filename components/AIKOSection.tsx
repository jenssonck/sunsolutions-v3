'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, Zap, Trophy, Globe } from 'lucide-react'
import Image from 'next/image'
import AIKOResourcesModal from './AIKOResourcesModal'

const EASE = [0.22, 1, 0.36, 1] as const

const highlights = [
  {
    icon: Cpu,
    title: 'ABC Technologie',
    description: 'Geavanceerde back-contact technologie voor maximale efficiëntie en duurzaamheid',
  },
  {
    icon: Zap,
    title: '#1 Efficiëntie wereldwijd',
    description: 'Erkend als nummer één in efficiëntie sinds maart 2023 volgens TaiyangNews',
  },
  {
    icon: Trophy,
    title: 'Meervoudig bekroond',
    description: 'Red Dot Award, EUPD Top PV Brand, Bloomberg Tier 1, PVMag Award 2024',
  },
  {
    icon: Globe,
    title: '190+ GW vertrouwen',
    description: 'Meer dan 190 gigawatt geïnstalleerd in 20+ landen wereldwijd',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
}

export default function AIKOSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <section className="w-full bg-[#0a0c10] py-20 md:py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-center mb-16 md:mb-20"
          >
            <div className="flex justify-center mb-6">
              <Image
                src="/Images/logo/AIKO-logo-wit.png"
                alt="AIKO Logo"
                width={120}
                height={40}
                className="h-auto opacity-70"
                priority
              />
            </div>

            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-sm uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
                Onze paneelpartner
              </span>
              <div className="w-8 h-px bg-[#c9a84c]" />
            </div>

            <h2 className="font-cormorant text-5xl md:text-6xl text-[#f0ece4] mb-4">
              Aangedreven door AIKO
            </h2>
            <p className="text-base md:text-lg text-[#c9a84c]">
              De meest betrouwbare en efficiënte zonnepanelen ter wereld
            </p>
          </motion.div>

          {/* Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16"
          >
            {highlights.map((item, index) => {
              const IconComponent = item.icon
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="relative border border-[#c9a84c]/20 rounded-lg p-8 hover:border-[#c9a84c]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a84c]/10 overflow-hidden"
                  style={{ background: 'var(--navy-mid)' }}
                >
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#c9a84c]/60 to-transparent" />

                  <div className="mb-4">
                    <IconComponent width={40} height={40} strokeWidth={1.5} className="text-[#c9a84c]" />
                  </div>

                  <h3 className="font-cormorant text-2xl text-[#f0ece4] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-base text-[#f0ece4]/80 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center"
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-gold"
            >
              AIKO Resources downloaden
            </button>
          </motion.div>
        </div>
      </section>

      <AIKOResourcesModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
