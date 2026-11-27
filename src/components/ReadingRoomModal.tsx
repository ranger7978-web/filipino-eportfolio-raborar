import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Download, X } from 'lucide-react'
import type { PortfolioOutput } from '../data/outputs'
import { PdfCanvasViewer } from './PdfCanvasViewer'
import { PendingStampGraphic } from './PendingStampGraphic'
import { ScoreStamp } from './ScoreStamp'
import { WatercolorBloom } from './WatercolorBloom'

interface ReadingRoomModalProps {
  activeOutput: PortfolioOutput | null
  visibleOutputs: PortfolioOutput[]
  onSelectOutput: (output: PortfolioOutput) => void
  onClose: () => void
}

export function ReadingRoomModal({
  activeOutput,
  visibleOutputs,
  onSelectOutput,
  onClose,
}: ReadingRoomModalProps) {
  const prefersReduced = useReducedMotion()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [direction, setDirection] = useState<number>(1)
  const [pageProgress, setPageProgress] = useState<{
    docId: number
    current: number
    total: number
  }>({
    docId: -1,
    current: 1,
    total: 1,
  })

  const currentPage =
    activeOutput && pageProgress.docId === activeOutput.id
      ? pageProgress.current
      : 1
  const totalPages =
    activeOutput && pageProgress.docId === activeOutput.id
      ? pageProgress.total
      : 1

  const currentIndex = activeOutput
    ? visibleOutputs.findIndex((item) => item.id === activeOutput.id)
    : -1

  const prevOutput =
    currentIndex > 0 ? visibleOutputs[currentIndex - 1] : null
  const nextOutput =
    currentIndex >= 0 && currentIndex < visibleOutputs.length - 1
      ? visibleOutputs[currentIndex + 1]
      : null

  const pdfUrl = activeOutput
    ? `${import.meta.env.BASE_URL}docs/${activeOutput.slug}.pdf`
    : ''

  const closeStage = useCallback(() => {
    const dialog = dialogRef.current
    if (dialog && dialog.open) {
      dialog.close()
    }
  }, [])

  // Open/close native <dialog> when activeOutput changes
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activeOutput) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [activeOutput])

  const goPrev = useCallback(() => {
    if (!prevOutput) return
    setDirection(-1)
    onSelectOutput(prevOutput)
  }, [prevOutput, onSelectOutput])

  const goNext = useCallback(() => {
    if (!nextOutput) return
    setDirection(1)
    onSelectOutput(nextOutput)
  }, [nextOutput, onSelectOutput])

  // ArrowLeft / ArrowRight navigation while stage is open
  useEffect(() => {
    if (!activeOutput) return

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        return
      }
      if (event.key === 'ArrowLeft' && prevOutput) {
        event.preventDefault()
        goPrev()
      } else if (event.key === 'ArrowRight' && nextOutput) {
        event.preventDefault()
        goNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeOutput, prevOutput, nextOutput, goPrev, goNext])

  const activeDocId = activeOutput?.id ?? -1
  const handlePageProgress = useCallback(
    (current: number, total: number) => {
      setPageProgress((prev) =>
        prev.docId === activeDocId &&
        prev.current === current &&
        prev.total === total
          ? prev
          : { docId: activeDocId, current, total },
      )
    },
    [activeDocId],
  )

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="modal-output-title"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = ''
        }
        onClose()
      }}
      className="folio-stage-dialog"
    >
      {activeOutput && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeStage()
            }
          }}
          className="dark-band fixed inset-0 z-50 flex flex-col bg-[#1B1714]/72 backdrop-blur-md"
        >
          {/* Organic Watercolor Bloom Behind PDF Column */}
          <WatercolorBloom category={activeOutput.category} docKey={activeOutput.id} />

          {/* Weightless Floating Top Bar (Transparent, No Box) */}
          <header
            onClick={(e) => {
              if (e.target === e.currentTarget) closeStage()
            }}
            className="relative z-10 mx-auto flex w-full max-w-[960px] shrink-0 items-start justify-between gap-4 px-4 pt-4 pb-3 sm:px-6"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-sans text-[11px] font-bold tracking-[0.18em] text-[#E8B53E] uppercase">
                  BLG. {activeOutput.numberLabel}
                </span>
                <span aria-hidden="true" className="text-[#FBF7EE]/40">
                  ·
                </span>
                <span className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#FBF7EE]/80 uppercase">
                  {activeOutput.category}
                </span>
                <span className="inline-block bg-[#FBF7EE] px-1.5 py-0.5 shadow-sm">
                  <ScoreStamp
                    score={activeOutput.score}
                    status={activeOutput.status}
                    statusLabel={activeOutput.statusLabel}
                    index={activeOutput.id}
                  />
                </span>
              </div>

              <h1
                id="modal-output-title"
                className="font-display mt-1 text-lg leading-snug font-bold text-[#FBF7EE] sm:text-2xl"
              >
                {activeOutput.title}
              </h1>

              <p className="font-serif mt-0.5 hidden truncate text-sm text-[#FBF7EE]/75 md:block">
                {activeOutput.summary}
              </p>
            </div>

            {/* Circular Floating Download & Close Controls */}
            <div className="flex shrink-0 items-center gap-2.5 pt-1">
              {activeOutput.pdfAvailable && (
                <a
                  href={pdfUrl}
                  download={`${activeOutput.slug}.pdf`}
                  aria-label={`I-download ang PDF para sa ${activeOutput.title}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FBF7EE]/15 text-[#FBF7EE] backdrop-blur-sm transition-colors hover:bg-[#E8B53E] hover:text-[#26211E]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                autoFocus
                onClick={closeStage}
                aria-label="Isara ang silid-basahan"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FBF7EE]/15 text-[#FBF7EE] backdrop-blur-sm transition-colors hover:bg-[#BE3A2C] hover:text-[#FBF7EE]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Centered Scrollable PDF Stage */}
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeStage()
              }
            }}
            className="relative z-10 min-h-0 flex-1 overflow-y-auto py-3 pb-24"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeOutput.id}
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    closeStage()
                  }
                }}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, x: direction * 20 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -20 }
                }
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {!activeOutput.pdfAvailable ? (
                  <div className="mx-auto my-8 flex max-w-md flex-col items-center rounded-[2px] bg-[#FBF7EE] p-7 text-center text-[#26211E] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                    <PendingStampGraphic />
                    <h2 className="font-display mt-5 text-xl font-bold text-[#26211E]">
                      Naipasa sa Guro · Hinihintay ang Digital na Scan
                    </h2>
                    <p className="font-serif prose-filipino mt-2 text-sm leading-relaxed text-[#655A50]">
                      Ang pisikal na sipi ng{' '}
                      <strong className="text-[#26211E]">{activeOutput.title}</strong>{' '}
                      ay naipasa na sa guro at ilalakip bilang{' '}
                      <code className="border border-[#26211E]/20 bg-[#F6EFE2] px-1.5 py-0.5 font-mono text-xs text-[#26211E]">
                        /docs/{activeOutput.slug}.pdf
                      </code>{' '}
                      sa sandaling ma-scan.
                    </p>
                  </div>
                ) : (
                  <PdfCanvasViewer
                    url={pdfUrl}
                    title={activeOutput.title}
                    onPageProgress={handlePageProgress}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Floating Navigation Pill */}
          <div className="pointer-events-none fixed inset-x-0 bottom-5 z-20 flex justify-center px-4">
            <nav
              aria-label="Paglipat ng dokumento"
              className="pointer-events-auto inline-flex max-w-full items-center gap-3 rounded-full bg-[#FBF7EE]/92 px-4 py-2 text-[#26211E] shadow-lg backdrop-blur-md sm:gap-5 sm:px-5"
            >
              <button
                type="button"
                disabled={!prevOutput}
                onClick={goPrev}
                className={`inline-flex min-h-[36px] items-center gap-1.5 font-sans text-xs font-bold transition-colors ${
                  prevOutput
                    ? 'cursor-pointer text-[#26211E] hover:text-[#BE3A2C]'
                    : 'cursor-not-allowed text-[#655A50]/45'
                }`}
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {prevOutput ? `Blg. ${prevOutput.numberLabel}` : 'Una'}
                </span>
                {prevOutput && (
                  <span className="hidden max-w-[140px] truncate font-serif font-normal text-[#655A50] md:inline">
                    · {prevOutput.title}
                  </span>
                )}
              </button>

              <span
                aria-live="polite"
                className="border-x border-[#26211E]/15 px-3 font-sans text-[11px] font-semibold whitespace-nowrap text-[#655A50]"
              >
                {activeOutput.pdfAvailable
                  ? `Pahina ${currentPage} / ${totalPages}`
                  : 'Walang PDF'}
              </span>

              <button
                type="button"
                disabled={!nextOutput}
                onClick={goNext}
                className={`inline-flex min-h-[36px] items-center gap-1.5 font-sans text-xs font-bold transition-colors ${
                  nextOutput
                    ? 'cursor-pointer text-[#26211E] hover:text-[#BE3A2C]'
                    : 'cursor-not-allowed text-[#655A50]/45'
                }`}
              >
                {nextOutput && (
                  <span className="hidden max-w-[140px] truncate font-serif font-normal text-[#655A50] md:inline">
                    {nextOutput.title} ·
                  </span>
                )}
                <span>
                  {nextOutput ? `Blg. ${nextOutput.numberLabel}` : 'Huli'}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      )}
    </dialog>
  )
}
