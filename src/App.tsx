import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ColophonFooter } from './components/ColophonFooter'
import { HeroMasthead } from './components/HeroMasthead'
import { PagtatayaSection } from './components/PagtatayaSection'
import { PambungadSection } from './components/PambungadSection'
import { PaperGrainOverlay } from './components/PaperGrainOverlay'
import { ReadingRoomModal } from './components/ReadingRoomModal'
import { RepleksyonSection } from './components/RepleksyonSection'
import { StickyChapterNav } from './components/StickyChapterNav'
import { TalaanSection } from './components/TalaanSection'
import { PORTFOLIO_OUTPUTS, type PortfolioOutput } from './data/outputs'

export function App() {
  const [activeOutput, setActiveOutput] = useState<PortfolioOutput | null>(null)
  const [modalList, setModalList] = useState<PortfolioOutput[]>(PORTFOLIO_OUTPUTS)

  const handleOpenOutput = (
    output: PortfolioOutput,
    visibleList: PortfolioOutput[],
  ) => {
    setModalList(visibleList)
    setActiveOutput(output)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F6EFE2] text-[#26211E]">
        <a href="#main-heading" className="skip-link">
          Lumaktaw sa Nilalaman
        </a>

        <PaperGrainOverlay />

        <HeroMasthead />

        <StickyChapterNav />

        <main>
          <PambungadSection />
          <TalaanSection onOpenOutput={handleOpenOutput} />
          <PagtatayaSection />
          <RepleksyonSection />
        </main>

        <ColophonFooter />

        <ReadingRoomModal
          activeOutput={activeOutput}
          visibleOutputs={modalList}
          onSelectOutput={(next) => setActiveOutput(next)}
          onClose={() => setActiveOutput(null)}
        />
      </div>
    </MotionConfig>
  )
}

export default App
