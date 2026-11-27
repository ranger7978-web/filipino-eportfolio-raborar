import { useCallback, useEffect, useRef, useState } from 'react'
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

function parseOutputFromHash(hash: string): PortfolioOutput | null {
  const match = /^#blg-(\d{1,2})$/i.exec(hash.trim())
  if (!match) return null
  const normalized = match[1].padStart(2, '0')
  return PORTFOLIO_OUTPUTS.find((item) => item.numberLabel === normalized) ?? null
}

function getOutputHash(output: PortfolioOutput): string {
  return `#blg-${output.numberLabel}`
}

export function App() {
  const pushedModalRef = useRef(false)
  const [activeOutput, setActiveOutput] = useState<PortfolioOutput | null>(() => {
    if (typeof window === 'undefined') return null
    return parseOutputFromHash(window.location.hash)
  })
  const [modalList, setModalList] = useState<PortfolioOutput[]>(PORTFOLIO_OUTPUTS)
  const [readIds, setReadIds] = useState<Set<number>>(() => {
    const ids = loadReadIds()
    if (typeof window !== 'undefined') {
      const initialOutput = parseOutputFromHash(window.location.hash)
      if (initialOutput && !ids.has(initialOutput.id)) {
        ids.add(initialOutput.id)
        try {
          window.sessionStorage.setItem(READ_STORAGE_KEY, JSON.stringify([...ids]))
        } catch {
          // Ignore storage errors
        }
      }
    }
    return ids
  })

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

  // Keep modal synced with browser / Android hardware Back button
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const hashOutput = parseOutputFromHash(window.location.hash)
      if (hashOutput) {
        markAsRead(hashOutput.id)
        pushedModalRef.current = Boolean(
          (event.state as { modal?: boolean } | null)?.modal,
        )
        setActiveOutput(hashOutput)
        return
      }

      pushedModalRef.current = false
      setActiveOutput(null)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [markAsRead])

  const handleOpenOutput = (
    output: PortfolioOutput,
    visibleList: PortfolioOutput[],
  ) => {
    markAsRead(output.id)
    setModalList(visibleList)
    setActiveOutput(output)

    const targetHash = getOutputHash(output)
    if (window.location.hash !== targetHash) {
      pushedModalRef.current = true
      window.history.pushState({ modal: true, id: output.id }, '', targetHash)
    }
  }

  const handleSelectOutput = useCallback(
    (next: PortfolioOutput) => {
      markAsRead(next.id)
      setActiveOutput(next)

      const targetHash = getOutputHash(next)
      if (window.location.hash !== targetHash) {
        const currentState =
          (window.history.state as { modal?: boolean } | null) ?? {}
        window.history.replaceState(
          { ...currentState, modal: pushedModalRef.current, id: next.id },
          '',
          targetHash,
        )
      }
    },
    [markAsRead],
  )

  const handleCloseModal = useCallback(() => {
    setActiveOutput(null)

    if (pushedModalRef.current) {
      pushedModalRef.current = false
      window.history.back()
      return
    }

    if (parseOutputFromHash(window.location.hash)) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`,
      )
    }
  }, [])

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
          onClose={handleCloseModal}
        />
      </div>
    </MotionConfig>
  )
}

export default App
