import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { kennisArtikelen, getArtikelBySlug, getRelatedItems, categoryColors, type KennisItem } from '@/lib/kenniscentrum'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return kennisArtikelen.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const artikel = getArtikelBySlug(slug)
  if (!artikel) return {}
  return {
    title: artikel.seoTitle,
    description: artikel.seoDescription,
    openGraph: {
      title: artikel.seoTitle,
      description: artikel.seoDescription,
      type: 'article',
      publishedTime: artikel.datum,
    },
  }
}

function RelatedCard({ item }: { item: KennisItem }) {
  const colors = categoryColors[item.categorie]
  const href = item.type === 'artikel'
    ? `/kenniscentrum/${item.slug}`
    : '/kenniscentrum'

  return (
    <Link href={href} className="kc-related-card">
      <div
        className="kc-related-thumb"
        style={{ background: `linear-gradient(135deg, ${colors.from}, ${colors.to})` }}
      >
        {item.type === 'artikel'
          ? <span style={{ fontSize: '2rem' }}>{item.icon}</span>
          : <span style={{ fontSize: '1.5rem', color: 'var(--gold)' }}>▶</span>
        }
      </div>
      <div className="kc-related-body">
        <span className="kc-tag" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
          {item.categorie}
        </span>
        <h4 className="kc-related-title">{item.title}</h4>
        {item.type === 'artikel' && (
          <span className="kc-related-meta">{item.leestijd} · {item.datum}</span>
        )}
        {item.type === 'video' && (
          <span className="kc-related-meta">Video · {item.datum}</span>
        )}
      </div>
    </Link>
  )
}

export default async function ArtikelPage({ params }: Props) {
  const { slug } = await params
  const artikel = getArtikelBySlug(slug)
  if (!artikel) notFound()

  const related = getRelatedItems(artikel, 3)
  const colors = categoryColors[artikel.categorie]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: artikel.title,
    description: artikel.seoDescription,
    author: {
      '@type': 'Person',
      name: 'Kobe Desmet',
      jobTitle: 'Zaakvoerder SunSolutions',
    },
    publisher: {
      '@type': 'Organization',
      name: 'SunSolutions',
      url: 'https://www.sunsolutions.be',
    },
    datePublished: artikel.datum,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.sunsolutions.be/kenniscentrum/${artikel.slug}`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main>
        {/* ── Artikel Hero ─────────────────────────────────────────────── */}
        <section
          className="page-hero artikel-hero"
          style={{
            background: `
              radial-gradient(ellipse 60% 80% at 80% 30%, ${colors.bg} 0%, transparent 60%),
              linear-gradient(180deg, var(--navy) 0%, var(--black) 100%)
            `,
          }}
        >
          <div className="container">
            <div className="artikel-hero-inner">
              <Link href="/kenniscentrum" className="artikel-back">
                <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                  <path d="M10 3L6 8l4 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Terug naar Kenniscentrum
              </Link>

              <div className="kc-card-top" style={{ marginBottom: '1rem', marginTop: '1.5rem' }}>
                <span className="kc-tag">{artikel.categorie}</span>
                <span className="kc-meta-date">{artikel.leestijd} · {artikel.datum}</span>
              </div>

              <h1 className="page-hero-title" style={{ maxWidth: '760px' }}>
                {artikel.title}
              </h1>

              <p className="page-hero-sub">{artikel.intro}</p>

              {/* Auteur */}
              <div className="artikel-author">
                <span className="kc-author-avatar">KD</span>
                <div>
                  <span className="artikel-author-name">Kobe Desmet</span>
                  <span className="artikel-author-role">Zaakvoerder SunSolutions · Sigenergy Gold Installer</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Artikel Body ─────────────────────────────────────────────── */}
        <section className="artikel-body-section">
          <div className="container">
            <div className="artikel-layout">
              <article
                className="artikel-body"
                dangerouslySetInnerHTML={{ __html: artikel.content }}
              />

              {/* Sidebar */}
              <aside className="artikel-sidebar">
                <div className="artikel-sidebar-card">
                  <span className="label" style={{ display: 'block', marginBottom: '0.75rem' }}>
                    Gratis advies
                  </span>
                  <p style={{ fontSize: '0.85rem', color: 'var(--cream-dim)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                    Heeft u vragen over {artikel.categorie.toLowerCase()}? Onze experts staan voor u klaar.
                  </p>
                  <Link href="/contact" className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                    Stel een vraag
                  </Link>
                </div>

                <div className="artikel-sidebar-card" style={{ marginTop: '1rem' }}>
                  <span className="label" style={{ display: 'block', marginBottom: '0.75rem' }}>
                    Lees meer
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {kennisArtikelen
                      .filter((a) => a.slug !== artikel.slug)
                      .slice(0, 2)
                      .map((a) => (
                        <Link key={a.slug} href={`/kenniscentrum/${a.slug}`} className="artikel-sidebar-link">
                          <span style={{ fontSize: '1.1rem' }}>{a.icon}</span>
                          <span>{a.title}</span>
                        </Link>
                      ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ── Gerelateerde items ────────────────────────────────────────── */}
        <section className="kc-related-section">
          <div className="container">
            <div className="section-header" style={{ textAlign: 'left', margin: '0 0 2rem' }}>
              <span className="label">Meer lezen</span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginTop: '0.5rem' }}>
                Gerelateerde artikelen &amp; video&apos;s
              </h2>
            </div>
            <div className="kc-related-grid">
              {related.map((item) => (
                <RelatedCard
                  key={item.type === 'video' ? item.id : item.slug}
                  item={item}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ───────────────────────────────────────────────── */}
        <section className="artikel-cta-section">
          <div className="container">
            <div className="artikel-cta-inner">
              <div>
                <span className="label" style={{ display: 'block', marginBottom: '0.75rem' }}>
                  Klaar om te starten?
                </span>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', marginBottom: '1rem' }}>
                  Heeft u vragen? Vraag een <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>gratis offerte</em> aan
                </h2>
                <p style={{ color: 'var(--cream-dim)', fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '520px' }}>
                  Onze experts analyseren uw dak, verbruik en situatie — en bezorgen u een transparante offerte zonder verplichtingen. 130+ tevreden klanten gingen u voor.
                </p>
              </div>
              <div className="artikel-cta-actions">
                <Link href="/contact" className="btn-gold">
                  Gratis offerte aanvragen
                </Link>
                <a href="tel:+3256XXXXXX" className="btn-outline">
                  Bel ons direct
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
