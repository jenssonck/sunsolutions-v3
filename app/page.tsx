import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import OverOns from '@/components/OverOns'
import Diensten from '@/components/Diensten'
import Sigenergy from '@/components/Sigenergy'
import Realisaties from '@/components/Realisaties'
import Team from '@/components/Team'
import Reviews from '@/components/Reviews'
import Process from '@/components/Process'
import CTA from '@/components/CTA'

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <OverOns />
      <Diensten />
      <Sigenergy />
      <Realisaties />
      <Team />
      <Reviews />
      <Process />
      <CTA />
    </main>
  )
}
