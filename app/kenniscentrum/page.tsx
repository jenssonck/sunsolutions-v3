import type { Metadata } from 'next'
import KenniscentrumContent from './KenniscentrumContent'

export const metadata: Metadata = {
  title: 'Kenniscentrum — Zonne-energie, Thuisbatterij & Warmtepomp | SunSolutions',
  description:
    'Alles over zonne-energie, thuisbatterijen en warmtepompen — uitgelegd door de experts van SunSolutions. Lees onze artikelen en bekijk onze video\'s.',
  openGraph: {
    title: 'Kenniscentrum | SunSolutions',
    description:
      'Artikelen en video\'s over zonnepanelen, thuisbatterijen, warmtepompen en laadpalen — door de experts van SunSolutions.',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'SunSolutions Kenniscentrum',
  description:
    'Artikelen en video\'s over zonne-energie, thuisbatterijen, warmtepompen en laadpalen.',
  url: 'https://www.sunsolutions.be/kenniscentrum',
  publisher: {
    '@type': 'Organization',
    name: 'SunSolutions',
    url: 'https://www.sunsolutions.be',
  },
}

export default function KenniscentrumPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <KenniscentrumContent />
    </>
  )
}
