'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface HeroVideoIntroProps {
  videoSrc?: string
  poster?: string
}

export default function HeroVideoIntro({
  videoSrc = "/Video's/products_banner_video_Aiko.mp4",
  poster = '/Images/Afbeeldingen/spoiler_video_aiko.png',
}: HeroVideoIntroProps) {
  const [showVideo, setShowVideo] = useState(true)
  const [showBranding, setShowBranding] = useState(false)
  const [isDesktop, setIsDesktop] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    setIsMounted(true)
    const checkDevice = () => {
      const isDesk = window.innerWidth >= 1024
      setIsDesktop(isDesk)
      if (!isDesk) setShowVideo(false)
    }
    checkDevice()
    window.addEventListener('resize', checkDevice)
    return () => window.removeEventListener('resize', checkDevice)
  }, [])

  useEffect(() => {
    if (!isMounted || !isDesktop || !showVideo) return
    const videoElement = videoRef.current
    if (!videoElement) return
    const timer = setTimeout(() => {
      videoElement.play().catch((err) => {
        console.log('Video autoplay prevented:', err)
      })
    }, 100)
    return () => clearTimeout(timer)
  }, [isMounted, isDesktop, showVideo])

  const handleVideoEnd = () => {
    // Show branding text, then close overlay after 3s
    setShowBranding(true)
    setTimeout(() => setShowVideo(false), 3000)
  }

  const handleClose = () => {
    if (videoRef.current) videoRef.current.pause()
    setShowVideo(false)
  }

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (videoRef.current) videoRef.current.pause()
        setShowVideo(false)
      }
    }
    window.addEventListener('keydown', handleEscKey)
    return () => window.removeEventListener('keydown', handleEscKey)
  }, [])

  if (!isMounted || !isDesktop) return null

  return (
    <AnimatePresence>
      {showVideo && isMounted && (
        <>
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-[9999] bg-[#0d1220] flex items-center justify-center overflow-hidden"
          >
            <video
              ref={videoRef}
              src={videoSrc}
              className="w-full h-full object-cover"
              onEnded={handleVideoEnd}
              muted={false}
              autoPlay
              controls={false}
              preload="metadata"
              poster={poster}
            />

            {/* Bottom gradient */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-transparent" />

            {/* Close button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.5 }}
              onClick={handleClose}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#c9a84c]/20 border-2 border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#0d1220] transition-all flex items-center justify-center z-10 font-bold text-2xl"
            >
              ✕
            </motion.button>

            {/* Branding — triggered by onEnded, works for any video duration */}
            <AnimatePresence>
              {showBranding && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-12 left-0 right-0 text-center z-20"
                >
                  <motion.h2 className="font-cormorant text-4xl md:text-5xl text-[#f0ece4] mb-2">
                    SunSolutions
                  </motion.h2>
                  <motion.p className="text-[#c9a84c] text-sm uppercase tracking-widest">
                    Sigenergy Gold Installer
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
