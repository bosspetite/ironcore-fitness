import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { FinalCtaSection } from './components/sections/FinalCtaSection'
import { HeroSection } from './components/sections/HeroSection'
import { LocationSection } from './components/sections/LocationSection'
import { PricingSection } from './components/sections/PricingSection'
import { ProgramsSection } from './components/sections/ProgramsSection'
import { ResultsSection } from './components/sections/ResultsSection'
import { SocialProofSection } from './components/sections/SocialProofSection'
import { TrainersSection } from './components/sections/TrainersSection'

function App() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <HeroSection />
        <SocialProofSection />
        <ProgramsSection />
        <TrainersSection />
        <ResultsSection />
        <PricingSection />
        <LocationSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
