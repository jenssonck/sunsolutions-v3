'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Phone, Mail, Globe, Award, Star, ShieldCheck, Building2, CheckCircle } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ naam: '', email: '', telefoon: '', dienst: '', bericht: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Offerte aanvraag - ${form.dienst || 'Algemeen'} - ${form.naam}`)
    const body = encodeURIComponent(
      `Naam: ${form.naam}\nEmail: ${form.email}\nTelefoon: ${form.telefoon}\nDienst: ${form.dienst}\n\n${form.bericht}`
    )
    window.location.href = `mailto:info@sunsolutions.be?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  const set = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }))

  return (
    <main>
      {/* Hero */}
      <section className="page-hero" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(201,168,76,0.07) 0%, transparent 60%), linear-gradient(180deg, #0d1220 0%, #0a0c10 100%)' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <div className="page-hero-eyebrow label">Vrijblijvend contact</div>
            <h1 className="page-hero-title">Neem contact<br /><em>met ons op</em></h1>
            <p className="page-hero-sub">
              Stuur ons een bericht en we contacteren u binnen 48 uur met een persoonlijk antwoord. Of bel ons rechtstreeks — we helpen u graag.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact section */}
      <section style={{ background: 'linear-gradient(180deg, #0d1220 0%, #0a0c10 100%)', padding: '6rem 0' }}>
        <div className="container">
          <div className="contact-page-grid">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <div className="cta-form">
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--cream)' }}>
                  Offerte aanvragen
                </h2>

                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                    <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}><CheckCircle size={40} strokeWidth={1.5} color="var(--gold)" /></div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--cream)', marginBottom: '0.75rem' }}>
                      Bericht verstuurd!
                    </h3>
                    <p style={{ color: 'var(--cream-dim)', fontSize: '0.9rem' }}>
                      We nemen binnen 48 uur contact op. Dank u voor uw interesse in SunSolutions.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Voornaam & naam *</label>
                        <input type="text" className="form-input" placeholder="Jan Janssen" required value={form.naam} onChange={(e) => set('naam', e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Telefoon</label>
                        <input type="tel" className="form-input" placeholder="+32 ..." value={form.telefoon} onChange={(e) => set('telefoon', e.target.value)} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">E-mailadres *</label>
                      <input type="email" className="form-input" placeholder="jan@voorbeeld.be" required value={form.email} onChange={(e) => set('email', e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Waarvoor wenst u een offerte?</label>
                      <select className="form-select" value={form.dienst} onChange={(e) => set('dienst', e.target.value)}>
                        <option value="">Selecteer een dienst...</option>
                        <option>Zonnepanelen</option>
                        <option>Thuisbatterij (Sigenergy)</option>
                        <option>Warmtepomp</option>
                        <option>Laadpaal</option>
                        <option>Dakrenovatie</option>
                        <option>Zonneboiler</option>
                        <option>Totaalpakket</option>
                        <option>Andere vraag</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Uw bericht</label>
                      <textarea
                        className="form-input"
                        style={{ minHeight: 100, resize: 'vertical' }}
                        placeholder="Vertel ons over uw project, woning of specifieke vragen..."
                        value={form.bericht}
                        onChange={(e) => set('bericht', e.target.value)}
                      />
                    </div>
                    <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                      Verstuur aanvraag
                    </button>
                    <p style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--gray-mid)', textAlign: 'center' }}>
                      Gratis, vrijblijvend en zonder verplichtingen. Reactie binnen 48u.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Info */}
            <motion.div initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}>
              <h2 className="contact-info-title">Contactgegevens</h2>
              <p className="contact-info-text">
                SunSolutions is bereikbaar op werkdagen van maandag tot vrijdag. Buiten kantooruren kunt u een bericht achterlaten — we contacteren u zo snel mogelijk.
              </p>

              {[
                { icon: <MapPin size={18} strokeWidth={1.5} color="var(--gold)" />, title: 'Adres', content: 'Berkenlaan 104\n8530 Harelbeke' },
                { icon: <Phone size={18} strokeWidth={1.5} color="var(--gold)" />, title: 'Telefoon', content: '+32 (0)470294423', href: 'tel:+32470294423' },
                { icon: <Mail size={18} strokeWidth={1.5} color="var(--gold)" />, title: 'E-mail', content: 'info@sunsolutions.be', href: 'mailto:info@sunsolutions.be' },
                { icon: <Globe size={18} strokeWidth={1.5} color="var(--gold)" />, title: 'Werkgebied', content: 'Heel Vlaanderen' },
                { icon: <Award size={18} strokeWidth={1.5} color="var(--gold)" />, title: 'RESCERT', content: 'Erkenningsnr. 04382' },
                { icon: <Building2 size={18} strokeWidth={1.5} color="var(--gold)" />, title: 'BTW-nummer', content: 'BE0823053314' },
              ].map((item) => (
                <div key={item.title} className="footer-contact-item">
                  <span className="footer-contact-icon">{item.icon}</span>
                  <div className="footer-contact-text">
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: '0.2rem' }}>{item.title}</span>
                    {item.href ? (
                      <a href={item.href}>{item.content}</a>
                    ) : (
                      <span style={{ whiteSpace: 'pre-line' }}>{item.content}</span>
                    )}
                  </div>
                </div>
              ))}

              <div className="contact-hours">
                <div className="contact-hours-title">Openingsuren</div>
                {[
                  { day: 'Maandag – vrijdag', time: '08:00 – 18:00' },
                  { day: 'Zaterdag', time: 'Op afspraak' },
                  { day: 'Zondag', time: 'Gesloten' },
                ].map((h) => (
                  <div key={h.day} className="contact-hour-row">
                    <span className="contact-hour-day">{h.day}</span>
                    <span className="contact-hour-time">{h.time}</span>
                  </div>
                ))}
              </div>

              {/* Direct action buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
                <a href="tel:+32470294423" className="btn-gold" style={{ justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={16} strokeWidth={1.5} /> Bel ons direct
                </a>
                <a href="https://wa.me/32470294423" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ justifyContent: 'center' }}>
                  WhatsApp ons
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom trust */}
      <section style={{ background: 'var(--navy)', padding: '4rem 0', borderTop: '1px solid rgba(201,168,76,0.08)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', textAlign: 'center' }}>
            {[
              { icon: <Award size={32} strokeWidth={1.5} color="#c9a84c" />, title: 'Sigenergy Gold Installer', desc: 'Exclusieve partner voor de beste energieopslagsystemen' },
              { icon: <Star size={32} strokeWidth={1.5} color="#c9a84c" />, title: '4,9/5 op Google', desc: '130+ tevreden klanten gingen u voor' },
              { icon: <ShieldCheck size={32} strokeWidth={1.5} color="#2dd4bf" />, title: 'RESCERT 04382', desc: 'Erkend installateur met alle vereiste certifcaten' },
            ].map((t) => (
              <motion.div key={t.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
                <div style={{ marginBottom: '0.75rem', display: 'flex', justifyContent: 'center' }}>{t.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: 'var(--cream)', marginBottom: '0.5rem' }}>{t.title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--cream-dim)', lineHeight: 1.6 }}>{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
