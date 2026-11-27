import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Download, X } from 'lucide-react'
import type { PortfolioOutput } from '../data/outputs'
import { PdfCanvasViewer } from './PdfCanvasViewer'
import { PendingStampGraphic } from './PendingStampGraphic'
import { ScoreStamp } from './ScoreStamp'
import { WatercolorBloom } from './WatercolorBloom'
import { resolvePdfUrl } from '../utils/pdfUrl'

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
  const [direction, setDirection] = useState<number>(1)
  const [waxArtError, setWaxArtError] = useState(false)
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

  const currentIndex = activeOutput
    ? visibleOutputs.findIndex((item) => item.id === activeOutput.id)
    : -1

  const prevOutput = currentIndex > 0 ? visibleOutputs[currentIndex - 1] : null
  const nextOutput =
    currentIndex >= 0 && currentIndex < visibleOutputs.length - 1
      ? visibleOutputs[currentIndex + 1]
      : null

  const pdfPath = activeOutput
    ? `${import.meta.env.BASE_URL}docs/${activeOutput.slug}.pdf`
    : ''
  const resolvedPdfUrl = pdfPath ? resolvePdfUrl(pdfPath) : ''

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

  const handleBackdropPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    pressedBackdropRef.current = e.target === e.currentTarget
  }

  const handleBackdropPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (pressedBackdropRef.current && e.target === e.currentTarget) {
      closeStage()
    }
    pressedBackdropRef.current = false
  }

  const renderPageStatus = () => {
    if (!activeOutput) return null
    if (!activeOutput.pdfAvailable) return 'Walang PDF'
    if (hasError) return 'May sagabal sa preview'
    if (totalPages <= 0) return 'Inihahanda…'
    return `Pahina ${currentPage} / ${totalPages}`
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
          className="dark-band fixed inset-0 z-50 flex flex-col bg-[#161311]/78 backdrop-blur-md"
        >
          {/* Continuously Mounted Watercolor Bloom Behind PDF Column */}
          <WatercolorBloom category={activeOutput.category} />

          {/* Weightless Floating Top Bar (Transparent, De-Cramped) */}
          <header
            onPointerDown={handleBackdropPointerDown}
            onPointerUp={handleBackdropPointerUp}
            className="relative z-10 mx-auto flex w-full max-w-[960px] shrink-0 items-start justify-between gap-4 px-4 pt-4 pb-3 sm:px-6"
          >
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 font-sans text-[10px] font-bold tracking-[0.11em] whitespace-nowrap uppercase sm:gap-2 sm:text-[11px] sm:tracking-[0.16em]">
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

              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h1
                  id="modal-output-title"
                  className="font-display text-lg leading-snug font-bold text-[#FBF7EE] sm:text-2xl"
                >
                  {activeOutput.title}
                </h1>
                <span className="inline-flex shrink-0 bg-[#FBF7EE] px-1.5 py-0.5 shadow-sm">
                  <ScoreStamp
                    score={activeOutput.score}
                    status={activeOutput.status}
                    statusLabel={activeOutput.statusLabel}
                    index={activeOutput.id}
                  />
                </span>
              </div>

              <p className="font-serif mt-1 hidden text-sm leading-relaxed text-[#FBF7EE]/80 md:line-clamp-2">
                {activeOutput.summary}
              </p>
            </div>

            {/* Circular Floating Download & Close Controls */}
            <div className="flex shrink-0 items-center gap-2.5 pt-0.5">
              {activeOutput.pdfAvailable && (
                <a
                  href={resolvedPdfUrl}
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
            onPointerDown={handleBackdropPointerDown}
            onPointerUp={handleBackdropPointerUp}
            className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain py-3 pb-28 sm:pb-32"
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
              >
                {!activeOutput.pdfAvailable ? (
                  <div className="mx-auto my-8 flex max-w-md flex-col items-center rounded-[2px] bg-[#FBF7EE] p-7 text-center text-[#26211E] shadow-[0_22px_55px_rgba(0,0,0,0.48)]">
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
                    downloadName={`${activeOutput.slug}.pdf`}
                    onLoadSuccess={handleLoadSuccess}
                    onLoadError={handleLoadError}
                    onPageChange={handlePageChange}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Floating Navigation Pill */}
          <div className="pointer-events-none fixed inset-x-0 bottom-5 z-20 flex justify-center px-4">
            <nav
              aria-label="Paglipat ng dokumento"
              className="pointer-events-auto inline-flex max-w-full items-center gap-3 rounded-full bg-[#FBF7EE]/94 px-4 py-2 text-[#26211E] shadow-lg backdrop-blur-md sm:gap-5 sm:px-5"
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
                className="border-x border-[#26211E]/15 px-3 font-sans text-[11px] font-semibold whitespace-nowrap text-[#655A50] tabular-nums"
              >
                {renderPageStatus()}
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
