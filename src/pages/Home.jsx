import { Hero } from '../components/home/Hero'
import { SocialProof } from '../components/home/SocialProof'
import { Problem } from '../components/home/Problem'
import { Features } from '../components/home/Features'
import { RevenueCalculator } from '../components/home/RevenueCalculator'
import { Testimonials } from '../components/home/Testimonials'
import { Pricing } from '../components/home/Pricing'
import { ClosingCTA } from '../components/home/ClosingCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Problem />
      <Features />
      <RevenueCalculator />
      <Testimonials />
      <Pricing />
      <ClosingCTA />
    </>
  )
}
