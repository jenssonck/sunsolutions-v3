'use client'

import Image from 'next/image'
import { MapPin, Phone, Mail, Globe } from 'lucide-react'

const ICON_PROPS = { size: 20, color: 'var(--gold)', strokeWidth: 1.5 }

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1 — Brand */}
          <div>
            <Image
              src="/Images/logo/SunsolutionsTransparant.png"
              alt="SunSolutions"
              width={180}
              height={120}
              style={{ width: '180px', height: 'auto', display: 'block', objectFit: 'contain', marginBottom: '0.75rem', opacity: 0.9 }}
            />
            <div className="footer-logo-name">SunSolutions</div>
            <span className="footer-logo-sub">Sigenergy Gold Installer</span>
            <Image
              src="/Images/logo/sigenergy_gold_installer_transparent.png"
              alt="Sigenergy Gold Installer"
              width={1536}
              height={1024}
              style={{ width: '150px', height: 'auto', display: 'block', marginBottom: '1rem' }}
            />
            <p className="footer-desc">
              Officieel Sigenergy Gold Installer · Exclusief gecertificeerd voor Vlaanderen. Uw specialist in zonnepanelen, thuisbatterijen, warmtepompen en laadpalen — 15+ jaar vakmanschap in heel Vlaanderen.
            </p>
            <div className="footer-badges">
              <span className="footer-badge">Sigenergy Gold</span>
              <span className="footer-badge">RESCERT 04382</span>
              <span className="footer-badge">BTW BE0823053314</span>
            </div>
          </div>

          {/* Col 2 — Diensten */}
          <div>
            <span className="footer-col-title">Diensten</span>
            <ul className="footer-links">
              {['Zonnepanelen', 'Thuisbatterijen', 'Warmtepompen', 'Laadpalen', 'Dakrenovatie', 'Zonneboilers'].map((d) => (
                <li key={d}>
                  <a href="#diensten" className="footer-link" onClick={(e) => { e.preventDefault(); document.querySelector('#diensten')?.scrollIntoView({ behavior: 'smooth' }) }}>{d}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Bedrijf */}
          <div>
            <span className="footer-col-title">Bedrijf</span>
            <ul className="footer-links">
              {[
                { label: 'Over ons', href: '#over-ons' },
                { label: 'Ons team', href: '#team' },
                { label: 'Sigenergy partner', href: '#sigenergy' },
                { label: 'Klantreviews', href: '#reviews' },
                { label: 'Werkwijze', href: '#proces' },
                { label: 'Gratis offerte', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer-link" onClick={(e) => { e.preventDefault(); document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' }) }}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <span className="footer-col-title">Contact</span>
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><MapPin {...ICON_PROPS} /></span>
              <div className="footer-contact-text">Berkenlaan 104<br />8530 Harelbeke</div>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><Phone {...ICON_PROPS} /></span>
              <div className="footer-contact-text">
                <a href="tel:+32470294423">+32 (0)470294423</a>
              </div>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><Mail {...ICON_PROPS} /></span>
              <div className="footer-contact-text">
                <a href="mailto:info@sunsolutions.be">info@sunsolutions.be</a>
              </div>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><Globe {...ICON_PROPS} /></span>
              <div className="footer-contact-text">Werkgebied: heel Vlaanderen</div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <span className="footer-copyright">
              © {year} SunSolutions · BTW BE0823053314 · RESCERT 04382
            </span>
            <div className="footer-legal">
              <a href="#">Privacybeleid</a>
              <a href="#">Algemene voorwaarden</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
