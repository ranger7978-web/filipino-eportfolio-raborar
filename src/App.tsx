import { useCallback, useEffect, useState } from 'react'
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
import { warmPdfWorker } from './utils/pdfCache'

const READ_STORAGE_KEY = 'filipino-eportfolio:read-ids'

function loadReadIds(): Set<number> {
  try {
    const raw = window.sessionStorage.getItem(READ_STORAGE_KEY)
    if (!raw) return new Set()
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((n): n is number => typeof n === 'number'))
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return new Set()
}

export function App() {
  const [activeOutput, setActiveOutput] = useState<PortfolioOutput | null>(null)
  const [modalList, setModalList] = useState<PortfolioOutput[]>(PORTFOLIO_OUTPUTS)
  const [readIds, setReadIds] = useState<Set<number>>(() => loadReadIds())

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(() => warmPdfWorker(), {
        timeout: 1500,
      })
      return () => win.cancelIdleCallback?.(idleId)
    }
    const timeoutId = window.setTimeout(() => warmPdfWorker(), 1500)
    return () => window.clearTimeout(timeoutId)
  }, [])

  const markAsRead = useCallback((id: number) => {
    setReadIds((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      try {
        window.sessionStorage.setItem(READ_STORAGE_KEY, JSON.stringify([...next]))
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }, [])

  const handleOpenOutput = (
    output: PortfolioOutput,
    visibleList: PortfolioOutput[],
  ) => {
    markAsRead(output.id)
    setModalList(visibleList)
    setActiveOutput(output)
  }

  const handleSelectOutput = (next: PortfolioOutput) => {
    markAsRead(next.id)
    setActiveOutput(next)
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

        <InkWashDivider
          fromColor="#165344"
          toColor="#F6EFE2"
          bleedColor="#E8B53E"
        />

        <StickyChapterNav />

        <main>
          <PambungadSection />
          <InkWashDivider
            fromColor="#F6EFE2"
            toColor="#EFE4CE"
            bleedColor="#D8C29C"
          />

          <TalaanSection onOpenOutput={handleOpenOutput} readIds={readIds} />
          <InkWashDivider
            fromColor="#EFE4CE"
            toColor="#E3EAE0"
            bleedColor="#79A896"
          />

          <PagtatayaSection />
          <InkWashDivider
            fromColor="#E3EAE0"
            toColor="#6E231C"
            bleedColor="#BE3A2C"
          />

          <RepleksyonSection />
        </main>

        <ColophonFooter />

        <ReadingRoomModal
          activeOutput={activeOutput}
          visibleOutputs={modalList}
          onSelectOutput={handleSelectOutput}
          onClose={() => setActiveOutput(null)}
        />
      </div>
    </MotionConfig>
  )
}

export default App
