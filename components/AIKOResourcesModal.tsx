'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download } from 'lucide-react'
import Image from 'next/image'

interface AIKOResourcesModalProps {
  isOpen: boolean
  onClose: () => void
}

const resources = [
  {
    title: 'AIKO Brand Deck',
    description: 'Volledige bedrijfsoverzicht, technologie highlights en globale expertise',
    file: 'aiko-brand-deck.pdf',
    pages: "18 pagina's",
    size: '~7 MB',
  },
  {
    title: 'AIKO Product Flyer',
    description: 'Scenario-specifieke modules en performance specificaties',
    file: 'aiko-fold-flyer.pdf',
    pages: "2 pagina's",
    size: '~3 MB',
  },
]

const EASE = [0.22, 1, 0.36, 1] as const

const AIKOResourcesModal: React.FC<AIKOResourcesModalProps> = ({ isOpen, onClose }) => {
  const handleDownload = (fileName: string) => {
    const link = document.createElement('a')
    link.href = `/PDF/Aiko/${fileName}`
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
          >
            <div className="bg-[#0d1220] border border-[#c9a84c]/30 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="relative bg-gradient-to-r from-[#c9a84c]/10 to-[#0d1220] border-b border-[#c9a84c]/20 p-8">
                <button
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 hover:bg-[#c9a84c]/10 rounded-lg transition-colors"
                  aria-label="Sluit modal"
                >
                  <X width={24} height={24} strokeWidth={1.5} className="text-[#c9a84c]" />
                </button>

                <div className="mb-4">
                  <Image
                    src="/Images/logo/AIKO-logo-wit.png"
                    alt="AIKO Logo"
                    width={100}
                    height={32}
                    className="h-auto opacity-70"
                  />
                </div>

                <h2 className="font-cormorant text-3xl md:text-4xl text-[#f0ece4]">
                  AIKO Branding Assets
                </h2>
                <p className="text-[#f0ece4]/70 text-base mt-3">
                  Ontdek meer over AIKO&apos;s innovatieve ABC-technologie en globale expertise
                </p>
              </div>

              {/* Resources */}
              <div className="p-8 space-y-6">
                {resources.map((resource, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative border border-[#c9a84c]/20 rounded-lg p-6 hover:border-[#c9a84c]/40 transition-all duration-300 overflow-hidden"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#f0ece4] text-lg mb-2">
                          📄 {resource.title}
                        </h3>
                        <p className="text-[#f0ece4]/70 text-base mb-4">
                          {resource.description}
                        </p>
                        <div className="flex gap-4 text-sm text-[#c9a84c]/80" style={{ fontFamily: 'var(--font-mono)' }}>
                          <span>• {resource.pages}</span>
                          <span>• PDF</span>
                          <span>• {resource.size}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDownload(resource.file)}
                        className="px-4 py-2 bg-[#c9a84c] text-[#0d1220] rounded-lg hover:bg-[#d4b563] transition-all duration-300 flex items-center gap-2 font-medium whitespace-nowrap"
                      >
                        <Download width={18} height={18} strokeWidth={1.5} />
                        Download
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <div className="border-t border-[#c9a84c]/20 px-8 py-6">
                <p className="text-center text-[#f0ece4]/60 text-sm">
                  Bron: AIKO Energy |{' '}
                  <a
                    href="https://www.aikosolar.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#c9a84c] hover:underline"
                  >
                    www.aikosolar.com
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default AIKOResourcesModal
