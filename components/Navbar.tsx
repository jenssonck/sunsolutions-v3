'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Sun, BatteryCharging, Flame, Zap } from 'lucide-react'

const dienstenLinks = [
  { href: '/diensten/zonnepanelen', label: 'Zonnepanelen', icon: <Sun strokeWidth={1.5} size={18} color="#c9a84c" />, desc: 'Installatie & advies' },
  { href: '/diensten/thuisbatterij', label: 'Thuisbatterij', icon: <BatteryCharging strokeWidth={1.5} size={18} color="#c9a84c" />, desc: 'Sigenergy Gold' },
  { href: '/diensten/warmtepomp', label: 'Warmtepomp', icon: <Flame strokeWidth={1.5} size={18} color="#c9a84c" />, desc: 'Lucht-water / lucht-lucht' },
  { href: '/diensten/laadpalen', label: 'Laadpalen', icon: <Zap strokeWidth={1.5} size={18} color="#c9a84c" />, desc: 'Slim laden thuis' },
]

const sectionLinks = [
  { href: '#over-ons', label: 'Over ons', gold: false },
  { href: '#sigenergy', label: 'Sigenergy Gold', gold: true },
  { href: '#team', label: 'Team', gold: false },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === '/'

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const dropdownRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSectionClick = (e: React.MouseEvent, hash: string) => {
    setMenuOpen(false)
    if (isHome) {
      e.preventDefault()
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      // Navigate to homepage then scroll — browser handles hash navigation
    }
  }

  const handleContactClick = (e: React.MouseEvent) => {
    setMenuOpen(false)
    if (isHome) {
      e.preventDefault()
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const isDienstenActive = pathname.startsWith('/diensten')

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <div className="nav-inner">
            {/* Logo */}
            <Link href="/" className="nav-logo">
              <Image
                src="/Images/logo/SunsolutionsTransparant.png"
                alt="SunSolutions"
                width={160}
                height={107}
                className="nav-sunsolutions-logo"
                priority
              />
            </Link>

            {/* Desktop links */}
            <ul className="nav-links">
              {/* Diensten dropdown */}
              <li
                className={`nav-item-has-dropdown${dropdownOpen ? ' open' : ''}`}
                ref={dropdownRef}
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  className={`nav-dropdown-trigger${isDienstenActive ? ' active' : ''}`}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  Diensten
                  <span className="nav-chevron">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      className="nav-dropdown-panel"
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                    >
                      {dienstenLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="nav-dropdown-item"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <span className="nav-dropdown-item-icon">{link.icon}</span>
                          <div>
                            <div className="nav-dropdown-label">{link.label}</div>
                            <div className="nav-dropdown-desc">{link.desc}</div>
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {/* Section links */}
              {sectionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={isHome ? link.href : `/${link.href}`}
                    className="nav-link"
                    style={link.gold ? { color: 'var(--gold)' } : undefined}
                    onClick={(e) => handleSectionClick(e, link.href)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              {/* Page links */}
              <li>
                <Link
                  href="/realisaties"
                  className={`nav-link${pathname === '/realisaties' ? ' active' : ''}`}
                >
                  Realisaties
                </Link>
              </li>
              <li>
                <Link
                  href="/kenniscentrum"
                  className={`nav-link${pathname.startsWith('/kenniscentrum') ? ' active' : ''}`}
                >
                  Kenniscentrum
                </Link>
              </li>
              <li>
                <Link
                  href={isHome ? '#contact' : '/contact'}
                  className={`nav-link${pathname === '/contact' ? ' active' : ''}`}
                  onClick={isHome ? handleContactClick : undefined}
                >
                  Contact
                </Link>
              </li>
            </ul>

            <Link
              href={isHome ? '#contact' : '/contact'}
              className="btn-gold nav-cta"
              onClick={isHome ? handleContactClick : undefined}
            >
              Gratis offerte
            </Link>

            {/* Hamburger */}
            <button
              className={`hamburger${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <ul className="mobile-nav-links">
              {/* Diensten accordion */}
              <li>
                <button
                  className="mobile-diensten-toggle"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                >
                  Diensten
                  <span style={{ fontSize: '1rem', color: 'var(--gold)', transform: mobileServicesOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', display: 'inline-block' }}>▾</span>
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      className="mobile-diensten-sub"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      {dienstenLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="mobile-diensten-link"
                          onClick={() => setMenuOpen(false)}
                        >
                          {link.icon} {link.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {/* Section links */}
              {sectionLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.07 }}
                >
                  <Link
                    href={isHome ? link.href : `/${link.href}`}
                    className="mobile-nav-link"
                    style={link.gold ? { color: 'var(--gold)' } : undefined}
                    onClick={(e) => handleSectionClick(e, link.href)}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}

              <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.19 }}>
                <Link href="/realisaties" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  Realisaties
                </Link>
              </motion.li>
              <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
                <Link href="/kenniscentrum" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  Kenniscentrum
                </Link>
              </motion.li>
              <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.31 }}>
                <Link
                  href={isHome ? '#contact' : '/contact'}
                  className="mobile-nav-link"
                  onClick={isHome ? (e) => { handleContactClick(e); } : () => setMenuOpen(false)}
                >
                  Contact
                </Link>
              </motion.li>
            </ul>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Link
                href={isHome ? '#contact' : '/contact'}
                className="btn-gold"
                onClick={isHome ? handleContactClick : () => setMenuOpen(false)}
              >
                Gratis offerte aanvragen
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
