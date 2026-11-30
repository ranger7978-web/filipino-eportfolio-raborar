import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { PortfolioOutput } from '../data/outputs'
import { PdfCanvasViewer } from './PdfCanvasViewer'
import { PendingStampGraphic } from './PendingStampGraphic'
import { ScoreStamp } from './ScoreStamp'
import { WatercolorBloom } from './WatercolorBloom'
import { getOutputPdfUrl, prefetchPdf } from '../utils/pdfCache'

interface ReadingRoomModalProps {
  activeOutput: PortfolioOutput | null
  visibleOutputs: PortfolioOutput[]
  onSelectOutput: (output: PortfolioOutput) => void
  onClose: () => void
}

interface PdfViewerState {
  docId: number
  currentPage: number
  totalPages: number
  hasError: boolean
}

export function ReadingRoomModal({
  activeOutput,
  visibleOutputs,
  onSelectOutput,
  onClose,
}: ReadingRoomModalProps) {
  const prefersReduced = useReducedMotion()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedBackdropRef = useRef(false)
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null)
  const [direction, setDirection] = useState<number>(1)
  const [waxArtError, setWaxArtError] = useState(false)
  const [zoomedDocId, setZoomedDocId] = useState<number | null>(null)
  const [renderedDocId, setRenderedDocId] = useState<number>(-1)
  const [viewerState, setViewerState] = useState<PdfViewerState>({
    docId: -1,
    currentPage: 1,
    totalPages: 0,
    hasError: false,
  })

  const activeDocId = activeOutput?.id ?? -1
  const isCurrentDoc = viewerState.docId === activeDocId
  const currentPage = isCurrentDoc ? viewerState.currentPage : 1
  const totalPages = isCurrentDoc ? viewerState.totalPages : 0
  const hasError = isCurrentDoc ? viewerState.hasError : false
  const isZoomed = activeOutput !== null && zoomedDocId === activeDocId
  const isPdfRendered = activeOutput !== null && renderedDocId === activeDocId
  const showBloom = Boolean(
    activeOutput && (!activeOutput.pdfAvailable || isPdfRendered),
  )

  const currentIndex = activeOutput
    ? visibleOutputs.findIndex((item) => item.id === activeOutput.id)
    : -1

  const prevOutput = currentIndex > 0 ? visibleOutputs[currentIndex - 1] : null
  const nextOutput =
    currentIndex >= 0 && currentIndex < visibleOutputs.length - 1
      ? visibleOutputs[currentIndex + 1]
      : null

  const pdfPath = activeOutput ? getOutputPdfUrl(activeOutput.slug) : ''

  // Silently prefetch adjacent available PDFs once the active PDF finishes rendering
  useEffect(() => {
    if (!activeOutput?.pdfAvailable || !isPdfRendered) return

    if (prevOutput?.pdfAvailable) {
      prefetchPdf(getOutputPdfUrl(prevOutput.slug))
    }
    if (nextOutput?.pdfAvailable) {
      prefetchPdf(getOutputPdfUrl(nextOutput.slug))
    }
  }, [activeOutput, isPdfRendered, prevOutput, nextOutput])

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
    setZoomedDocId(null)
    onSelectOutput(prevOutput)
  }, [prevOutput, onSelectOutput])

  const goNext = useCallback(() => {
    if (!nextOutput) return
    setDirection(1)
    setZoomedDocId(null)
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

  const handleLoadSuccess = useCallback(
    (numPages: number) => {
      setViewerState({
        docId: activeDocId,
        currentPage: 1,
        totalPages: numPages,
        hasError: false,
      })
    },
    [activeDocId],
  )

  const handleFirstPageRendered = useCallback(() => {
    setRenderedDocId(activeDocId)
  }, [activeDocId])

  const handleLoadError = useCallback(() => {
    setViewerState({
      docId: activeDocId,
      currentPage: 1,
      totalPages: 0,
      hasError: true,
    })
  }, [activeDocId])

  const handlePageChange = useCallback(
    (page: number) => {
      setViewerState((prev) =>
        prev.docId === activeDocId && prev.currentPage === page
          ? prev
          : {
              docId: activeDocId,
              currentPage: page,
              totalPages: prev.docId === activeDocId ? prev.totalPages : 0,
              hasError: false,
            },
      )
    },
    [activeDocId],
  )

  const handleToggleZoom = useCallback(() => {
    setZoomedDocId((prev) => (prev === activeDocId ? null : activeDocId))
  }, [activeDocId])

  const handleBackdropPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    pressedBackdropRef.current = e.target === e.currentTarget
  }

  const handleBackdropPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (pressedBackdropRef.current && e.target === e.currentTarget) {
      closeStage()
    }
    pressedBackdropRef.current = false
  }

  const handleStageTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isZoomed || e.touches.length !== 1) {
      swipeStartRef.current = null
      return
    }
    const touch = e.touches[0]
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleStageTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current
    swipeStartRef.current = null
    if (!start || isZoomed || e.changedTouches.length !== 1) return

    const touch = e.changedTouches[0]
    const deltaX = touch.clientX - start.x
    const deltaY = touch.clientY - start.y

    if (Math.abs(deltaX) <= Math.abs(deltaY) * 1.5) return

    if (deltaX < -60 && nextOutput) {
      goNext()
    } else if (deltaX > 60 && prevOutput) {
      goPrev()
    }
  }

  const handleStageTouchCancel = () => {
    swipeStartRef.current = null
  }

  const isUncheckedCopy = Boolean(
    activeOutput?.pdfAvailable &&
      !activeOutput.score &&
      activeOutput.status === 'submitted',
  )

  const desktopPageLabel =
    activeOutput?.pdfAvailable && totalPages > 0 && !hasError
      ? `Pahina ${currentPage} / ${totalPages}`
      : undefined

  const archivalNote = isUncheckedCopy
    ? 'Sipi ng mag-aaral · Ang minarkahang kopya ay nasa guro'
    : undefined

  const mobilePageStatus = () => {
    if (!activeOutput) return null
    if (!activeOutput.pdfAvailable) return 'Walang PDF'
    if (hasError) return 'May sagabal'
    if (totalPages <= 0) return 'Inihahanda…'
    return `${currentPage} / ${totalPages}`
  }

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
          onPointerDown={handleBackdropPointerDown}
          onPointerUp={handleBackdropPointerUp}
          className="dark-band fixed inset-0 z-50 flex flex-col bg-[#161311]/88 backdrop-blur-md"
        >
          {/* Render-Gated Watercolor Bloom Behind PDF Stage (Strictly z-0, Below Header) */}
          {showBloom && (
            <WatercolorBloom
              key={`bloom-${activeOutput.id}`}
              category={activeOutput.category}
            />
          )}

          {/* Featherlight Top Bar (Completely Transparent, Borderless, No Shadow) */}
          <header
            onPointerDown={handleBackdropPointerDown}
            onPointerUp={handleBackdropPointerUp}
            className="relative z-20 mx-auto flex w-full max-w-[960px] shrink-0 items-center justify-between gap-4 border-none bg-transparent px-4 pt-4 pb-2 shadow-none sm:px-6"
          >
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 font-sans text-[10px] font-bold tracking-[0.12em] whitespace-nowrap uppercase sm:gap-2 sm:text-[11px] sm:tracking-[0.16em]">
                <span className="shrink-0 text-[#E8B53E]">
                  BLG. {activeOutput.numberLabel}
                </span>
                <span aria-hidden="true" className="shrink-0 text-[#FBF7EE]/40">
                  ·
                </span>
                <span className="truncate text-[#FBF7EE]/85">
                  {activeOutput.category}
                </span>
              </p>

              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h1
                  id="modal-output-title"
                  className="font-display text-lg leading-snug font-bold text-[#FBF7EE] sm:text-2xl"
                >
                  {activeOutput.title}
                </h1>
                <ScoreStamp
                  score={activeOutput.score}
                  status={activeOutput.status}
                  statusLabel={
                    isUncheckedCopy
                      ? 'Naipasa sa Guro'
                      : activeOutput.statusLabel
                  }
                  index={activeOutput.id}
                  variant="dark-stage"
                />
              </div>
            </div>

            <button
              type="button"
              autoFocus
              onClick={closeStage}
              aria-label="Isara ang silid-basahan"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FBF7EE]/12 text-[#FBF7EE] backdrop-blur-sm transition-colors hover:bg-[#BE3A2C] hover:text-[#FBF7EE]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          {/* Desktop Translucent Left / Right Margin Arrows */}
          {prevOutput && (
            <div className="fixed top-1/2 left-4 z-20 hidden -translate-y-1/2 items-center gap-2 md:flex lg:left-6">
              <button
                type="button"
                onClick={goPrev}
                aria-label={`Nakaraang sulatin: Blg. ${prevOutput.numberLabel} — ${prevOutput.title}`}
                className="group relative inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#FBF7EE]/25 bg-[#FBF7EE]/14 text-[#FBF7EE] backdrop-blur-sm transition-all hover:border-[#E8B53E]/70 hover:bg-[#FBF7EE]/24"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                <span className="pointer-events-none absolute left-full ml-3 hidden max-w-[180px] truncate rounded-full border border-[#FBF7EE]/20 bg-[#161311]/92 px-3 py-1 font-serif text-xs whitespace-nowrap text-[#FBF7EE] opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:block">
                  Blg. {prevOutput.numberLabel} · {prevOutput.title}
                </span>
              </button>
            </div>
          )}

          {nextOutput && (
            <div className="fixed top-1/2 right-4 z-20 hidden -translate-y-1/2 items-center gap-2 md:flex lg:right-6">
              <button
                type="button"
                onClick={goNext}
                aria-label={`Susunod na sulatin: Blg. ${nextOutput.numberLabel} — ${nextOutput.title}`}
                className="group relative inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#FBF7EE]/25 bg-[#FBF7EE]/14 text-[#FBF7EE] backdrop-blur-sm transition-all hover:border-[#E8B53E]/70 hover:bg-[#FBF7EE]/24"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
                <span className="pointer-events-none absolute right-full mr-3 hidden max-w-[180px] truncate rounded-full border border-[#FBF7EE]/20 bg-[#161311]/92 px-3 py-1 font-serif text-xs whitespace-nowrap text-[#FBF7EE] opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:block">
                  Blg. {nextOutput.numberLabel} · {nextOutput.title}
                </span>
              </button>
            </div>
          )}

          {/* Centered Scrollable Gallery-Fit Stage */}
          <div
            onPointerDown={handleBackdropPointerDown}
            onPointerUp={handleBackdropPointerUp}
            onTouchStart={handleStageTouchStart}
            onTouchEnd={handleStageTouchEnd}
            onTouchCancel={handleStageTouchCancel}
            className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain bg-transparent px-2 pt-8 pb-16 md:px-16 md:pt-10 md:pb-10"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeOutput.id}
                onPointerDown={handleBackdropPointerDown}
                onPointerUp={handleBackdropPointerUp}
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
                className="my-auto w-full"
              >
                {!activeOutput.pdfAvailable ? (
                  <div className="mx-auto my-4 flex max-w-md flex-col items-center rounded-[2px] bg-[#FBF7EE] p-7 text-center text-[#26211E] shadow-[0_24px_65px_rgba(0,0,0,0.55)]">
                    {!waxArtError ? (
                      <img
                        src={`${import.meta.env.BASE_URL}art/art-wax-folio.jpg`}
                        alt="Pinagsarhan at tinatakan ng pulang wax seal na arkibong folio ng papel de abaka"
                        width={2048}
                        height={2048}
                        onError={() => setWaxArtError(true)}
                        className="art-mask-vignette mx-auto h-40 w-40 object-contain brightness-[1.03] contrast-[1.04] mix-blend-multiply sm:h-44 sm:w-44"
                      />
                    ) : (
                      <PendingStampGraphic />
                    )}
                    <h2 className="font-display mt-4 text-xl font-bold text-[#26211E]">
                      Naipasa sa Guro · Pisikal na Sipi
                    </h2>
                    <p className="font-serif prose-filipino mt-2.5 text-sm leading-relaxed italic text-[#655A50]">
                      Ang pisikal na sipi ng gawaing ito ay naipasa na kay G. Jose
                      Martin P. Bongao at nasa pangangalaga ng guro bilang bahagi ng
                      talaan para sa Ikalawang Termino.
                    </p>
                  </div>
                ) : (
                  <PdfCanvasViewer
                    url={pdfPath}
                    title={activeOutput.title}
                    isZoomed={isZoomed}
                    onToggleZoom={handleToggleZoom}
                    onLoadSuccess={handleLoadSuccess}
                    onFirstPageRendered={handleFirstPageRendered}
                    onLoadError={handleLoadError}
                    onPageChange={handlePageChange}
                    pageCounterLabel={desktopPageLabel}
                    archivalNote={archivalNote}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile Ultra-Minimal Bottom Bar (Below 66vh Stage) */}
          <div className="pointer-events-none fixed inset-x-0 bottom-3.5 z-20 flex justify-center px-4 md:hidden">
            <nav
              aria-label="Paglipat ng dokumento"
              className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-[#FBF7EE]/15 bg-[#161311]/78 px-4 py-1.5 text-xs text-[#FBF7EE]/90 shadow-lg backdrop-blur-md"
            >
              <button
                type="button"
                disabled={!prevOutput}
                onClick={goPrev}
                className={`inline-flex min-h-[32px] items-center gap-1 font-sans font-bold transition-colors ${
                  prevOutput
                    ? 'cursor-pointer text-[#FBF7EE] hover:text-[#E8B53E]'
                    : 'cursor-not-allowed text-[#FBF7EE]/35'
                }`}
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {prevOutput ? `Blg. ${prevOutput.numberLabel}` : 'Una'}
                </span>
              </button>

              <span
                aria-live="polite"
                className="border-x border-[#FBF7EE]/18 px-3 font-sans text-[11px] font-medium whitespace-nowrap text-[#FBF7EE]/80 tabular-nums"
              >
                {mobilePageStatus()}
              </span>

              <button
                type="button"
                disabled={!nextOutput}
                onClick={goNext}
                className={`inline-flex min-h-[32px] items-center gap-1 font-sans font-bold transition-colors ${
                  nextOutput
                    ? 'cursor-pointer text-[#FBF7EE] hover:text-[#E8B53E]'
                    : 'cursor-not-allowed text-[#FBF7EE]/35'
                }`}
              >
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
