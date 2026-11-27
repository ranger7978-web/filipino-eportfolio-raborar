import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ColophonFooter } from './components/ColophonFooter'
import { HeroMasthead } from './components/HeroMasthead'
import { InkWashDivider } from './components/InkWashDivider'
import { PagtatayaSection } from './components/PagtatayaSection'
import { PambungadSection } from './components/PambungadSection'
import { PaperGrainOverlay } from './components/PaperGrainOverlay'
import { ReadingRoomModal } from './components/ReadingRoomModal'
import { RepleksyonSection } from './components/RepleksyonSection'
import { StickyChapterNav } from './components/StickyChapterNav'
import { TalaanSection } from './components/TalaanSection'
import { TintaBookmark } from './components/TintaBookmark'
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
      <div className="relative min-h-screen overflow-x-clip bg-[#F6EFE2] text-[#26211E]">
        <a href="#main-heading" className="skip-link">
          Lumaktaw sa Nilalaman
        </a>

        <PaperGrainOverlay />
        <TintaBookmark />

        <HeroMasthead />

        <InkWashDivider fromColor="#165344" toColor="#F6EFE2" />

        <StickyChapterNav />

        <main>
          <PambungadSection />
          <InkWashDivider fromColor="#F6EFE2" toColor="#EFE4CE" />

          <TalaanSection onOpenOutput={handleOpenOutput} />
          <InkWashDivider fromColor="#EFE4CE" toColor="#E3EAE0" />

          <PagtatayaSection />
          <InkWashDivider fromColor="#E3EAE0" toColor="#6E231C" />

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
