'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface VideoModalProps {
  isOpen: boolean
  onClose: () => void
  videoSrc: string
}

export default function VideoModal({ isOpen, onClose, videoSrc }: VideoModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 1000, cursor: 'pointer' }}
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1001, padding: '1.5rem' }}
          >
            <div style={{ position: 'relative', width: '100%', maxWidth: '1100px' }}>
              <video
                src={videoSrc}
                autoPlay
                controls
                style={{ width: '100%', height: 'auto', maxHeight: '80vh', borderRadius: '8px', display: 'block' }}
              />
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                style={{
                  position: 'absolute', top: '-3.5rem', right: 0,
                  width: '3rem', height: '3rem', borderRadius: '50%',
                  background: 'rgba(201,168,76,0.15)', border: '1.5px solid #c9a84c',
                  color: '#c9a84c', fontSize: '1.1rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'sans-serif',
                }}
              >
                ✕
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
