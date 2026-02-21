import Hero from '@/components/sections/Hero'
import MarqueeStrip from '@/components/sections/MarqueeStrip'
import Stats from '@/components/sections/Stats'
import Solutions from '@/components/sections/Solutions'
import Services from '@/components/sections/Services'
import TechStack from '@/components/sections/TechStack'
import CTA from '@/components/sections/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <Stats />
      <Solutions />
      <Services />
      <TechStack />
      <CTA />
    </>
  )
}
