import type { Metadata } from 'next'
import { Cormorant_Garamond, Outfit, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import ScrollProgressBar from '@/components/ScrollProgressBar'
import FloatingContact from '@/components/FloatingContact'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const cormorant = Cormorant_Garamond({
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
})

const outfit = Outfit({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SunSolutions – Sigenergy Gold Installer · Exclusief voor Vlaanderen',
  description:
    'SunSolutions is officieel Sigenergy Gold Installer, exclusief gecertificeerd voor Vlaanderen. Zonnepanelen, thuisbatterijen, warmtepompen en laadpalen. 130+ reviews · 4,9/5. Gratis offerte.',
  keywords: 'zonnepanelen, thuisbatterijen, warmtepompen, laadpalen, Sigenergy, Gold Installer, Vlaanderen, Harelbeke',
  openGraph: {
    title: 'SunSolutions – Sigenergy Gold Installer · Exclusief voor Vlaanderen',
    description: 'SunSolutions is officieel Sigenergy Gold Installer, exclusief gecertificeerd voor Vlaanderen. Zonnepanelen, thuisbatterijen & warmtepompen. 130+ reviews · 4,9/5.',
    locale: 'nl_BE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SunSolutions – Sigenergy Gold Installer · Exclusief voor Vlaanderen',
    description: 'SunSolutions is officieel Sigenergy Gold Installer, exclusief gecertificeerd voor Vlaanderen. Zonnepanelen, thuisbatterijen & warmtepompen. 130+ reviews · 4,9/5.',
  },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'SunSolutions',
  description: 'Installateur van zonnepanelen, thuisbatterijen, warmtepompen en laadpalen in heel Vlaanderen.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Berkenlaan 104',
    addressLocality: 'Harelbeke',
    postalCode: '8530',
    addressCountry: 'BE',
  },
  telephone: '+32470294423',
  email: 'info@sunsolutions.be',
  url: 'https://sunsolutions.be',
  vatID: 'BE0823053314',
  areaServed: 'Vlaanderen',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '130',
    bestRating: '5',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="nl"
      className={`${cormorant.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body>
        <ScrollProgressBar />
        <Navbar />
        {children}
        <Footer />
        <FloatingContact />
      </body>
    </html>
  )
}
