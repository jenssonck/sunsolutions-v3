'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

export default function CTA() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ naam: '', email: '', telefoon: '', dienst: '', bericht: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Offerte aanvraag - ${form.dienst || 'Algemeen'}`)
    const body = encodeURIComponent(
      `Naam: ${form.naam}\nEmail: ${form.email}\nTelefoon: ${form.telefoon}\nDienst: ${form.dienst}\n\n${form.bericht}`
    )
    window.location.href = `mailto:info@sunsolutions.be?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  const set = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }))

  return (
    <section className="cta-section" id="contact">
      <div className="container">
        <div className="cta-inner">
          <motion.div
            className="cta-text"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="label">Vrijblijvend contact</span>
            <h2>Klaar om te besparen op uw energiefactuur?</h2>
            <p>
              Vraag vandaag nog een gratis offerte aan. Binnen 48 uur ontvangt u een persoonlijk voorstel op maat van uw situatie — zonder verplichtingen.
            </p>
            <p>
              Of bel ons rechtstreeks: <a href="tel:+32470294423" style={{ color: 'var(--gold)', fontWeight: 400 }}>+32 (0)470294423</a>
            </p>
            <div className="cta-trust">
              <span className="label">✓ Gratis &amp; vrijblijvend</span>
              <span style={{ color: 'var(--cream-dim)' }}>·</span>
              <span className="label">✓ Binnen 48u reactie</span>
              <span style={{ color: 'var(--cream-dim)' }}>·</span>
              <span className="label">✓ Geen verborgen kosten</span>
            </div>
          </motion.div>

          <motion.div
            className="cta-form"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}><CheckCircle size={48} color="var(--gold)" strokeWidth={1.5} /></div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--cream)', marginBottom: '0.75rem' }}>
                  Uw aanvraag is verstuurd
                </h3>
                <p style={{ color: 'var(--cream-dim)', fontSize: '0.9rem' }}>
                  We nemen binnen 48 uur contact op. Dank u!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Naam</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Jan Janssen"
                      required
                      value={form.naam}
                      onChange={(e) => set('naam', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Telefoon</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+32 ..."
                      value={form.telefoon}
                      onChange={(e) => set('telefoon', e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">E-mailadres</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="jan@voorbeeld.be"
                    required
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Gewenste dienst</label>
                  <select
                    className="form-select"
                    value={form.dienst}
                    onChange={(e) => set('dienst', e.target.value)}
                  >
                    <option value="">Selecteer een dienst...</option>
                    <option>Zonnepanelen</option>
                    <option>Thuisbatterij (Sigenergy)</option>
                    <option>Warmtepomp</option>
                    <option>Laadpaal</option>
                    <option>Dakrenovatie</option>
                    <option>Zonneboiler</option>
                    <option>Totaalpakket</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Bericht (optioneel)</label>
                  <textarea
                    className="form-input"
                    style={{ minHeight: 90, resize: 'vertical' }}
                    placeholder="Vertel ons meer over uw project..."
                    value={form.bericht}
                    onChange={(e) => set('bericht', e.target.value)}
                  />
                </div>
                <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                  Vraag gratis offerte aan
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
