import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Download,
  ExternalLink,
  X,
} from 'lucide-react'
import type { PortfolioOutput } from '../data/outputs'
import { PendingStampGraphic } from './PendingStampGraphic'
import { ScoreStamp } from './ScoreStamp'

interface ReadingRoomModalProps {
  activeOutput: PortfolioOutput | null
  visibleOutputs: PortfolioOutput[]
  onSelectOutput: (output: PortfolioOutput) => void
  onClose: () => void
}

let cachedSupportsDisplayTransition: boolean | undefined

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition
  }
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  void getComputedStyle(probe).display
  probe.style.display = 'none'
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === 'block'
  probe.remove()
  return cachedSupportsDisplayTransition
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.CSS?.supports?.('overlay', 'auto')) &&
    canTransitionDisplay()
  )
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

  const closeTopLayer = useCallback(async () => {
    const dialog = dialogRef.current
    if (!dialog || !dialog.open) return

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '')
      const animations = dialog.getAnimations({ subtree: true })
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 350)),
        ])
      }
      if (!dialog.hasAttribute('data-closing')) return
      dialog.removeAttribute('data-closing')
    }

    dialog.close()
  }, [])

  // Open/close native <dialog> when activeOutput changes
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activeOutput) {
      dialog.removeAttribute('data-closing')
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [activeOutput])

  // Intercept native cancel (Esc / closedby) to allow exit transition fallback
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleCancel = (event: Event) => {
      event.preventDefault()
      void closeTopLayer()
    }

    dialog.addEventListener('cancel', handleCancel)
    return () => dialog.removeEventListener('cancel', handleCancel)
  }, [closeTopLayer])

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e)
    }
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        void closeTopLayer()
      }
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [closeTopLayer])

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

  // ArrowLeft / ArrowRight navigation while modal is open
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
      className="folio-dialog"
    >
      {activeOutput && (
        <div className="flex max-h-[90dvh] w-full flex-col overflow-hidden border border-[#26211E]/25 bg-[#FBF7EE] shadow-[0_24px_60px_rgba(24,18,15,0.38)]">
          {/* Editorial Top Band */}
          <div className="dark-band flex flex-wrap items-center justify-between gap-2 border-b border-[#E8B53E]/30 bg-[#165344] px-5 py-2.5 text-[#FBF6EC]">
            <div className="flex items-center gap-2.5 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase">
              <span className="text-[#E8B53E]">Blg. {activeOutput.numberLabel}</span>
              <span aria-hidden="true" className="opacity-50">
                ·
              </span>
              <span>{activeOutput.category}</span>
              {activeOutput.date && (
                <>
                  <span aria-hidden="true" className="opacity-50">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#E8B53E]" aria-hidden="true" />
                    {activeOutput.date}
                  </span>
                </>
              )}
            </div>

            <span className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#E8B53E] uppercase">
              Silid-Basahan
            </span>
          </div>

          {/* Modal Header */}
          <div className="flex flex-col gap-3 border-b border-[#26211E]/15 bg-[#F6EFE2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1
                  id="modal-output-title"
                  className="font-display text-xl leading-snug font-bold text-[#26211E] sm:text-2xl"
                >
                  {activeOutput.title}
                </h1>
                <ScoreStamp
                  score={activeOutput.score}
                  status={activeOutput.status}
                  statusLabel={activeOutput.statusLabel}
                  index={activeOutput.id}
                />
              </div>
              <p className="font-serif mt-1 text-sm leading-relaxed text-[#655A50]">
                {activeOutput.summary}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              {activeOutput.pdfAvailable && (
                <a
                  href={pdfUrl}
                  download={`${activeOutput.slug}.pdf`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#165344] bg-[#165344] px-3.5 py-1.5 font-sans text-xs font-semibold tracking-wide text-[#FBF6EC] transition-colors hover:bg-[#BE3A2C] hover:border-[#BE3A2C]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>I-download ang PDF</span>
                </a>
              )}

              <button
                type="button"
                autoFocus
                onClick={() => void closeTopLayer()}
                aria-label="Isara ang silid-basahan"
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border border-[#26211E]/30 bg-transparent px-3.5 py-1.5 font-sans text-xs font-semibold text-[#26211E] transition-colors hover:border-[#BE3A2C] hover:text-[#BE3A2C]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Isara</span>
              </button>
            </div>
          </div>

          {/* Modal Body with Folio Crossfade */}
          <div className="min-h-0 flex-1 overflow-y-auto bg-[#EFE4CE]/65 p-4 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeOutput.id}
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
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-3"
              >
                {!activeOutput.pdfAvailable ? (
                  <div className="mx-auto my-auto flex max-w-lg flex-col items-center px-4 py-8 text-center">
                    <PendingStampGraphic />
                    <h2 className="font-display mt-5 text-2xl font-bold text-[#26211E]">
                      Naipasa sa Guro · Hinihintay ang Digital na Scan
                    </h2>
                    <p className="font-serif prose-filipino mt-2.5 text-base leading-relaxed text-[#655A50]">
                      Ang pisikal na sipi ng{' '}
                      <strong className="text-[#26211E]">
                        {activeOutput.title}
                      </strong>{' '}
                      ay naipasa na sa guro at ilalakip sa arkibong ito bilang{' '}
                      <code className="border border-[#26211E]/20 bg-[#FBF7EE] px-1.5 py-0.5 font-mono text-xs text-[#26211E]">
                        /docs/{activeOutput.slug}.pdf
                      </code>{' '}
                      sa sandaling ma-scan.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Mobile-friendly direct PDF fallback link */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#26211E]/15 pb-2 text-xs">
                      <span className="font-serif italic text-[#655A50]">
                        Hindi lumalabas ang preview sa iyong browser o telepono?
                      </span>
                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-sans font-bold text-[#165344] underline decoration-[#BE3A2C]/60 underline-offset-4 hover:text-[#BE3A2C]"
                      >
                        <span>Buksan nang direkta ang PDF</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <iframe
                      title={`Preview ng PDF: ${activeOutput.title}`}
                      src={`${pdfUrl}#toolbar=0&view=FitH`}
                      className="h-[46dvh] min-h-[280px] max-h-[500px] w-full shrink-0 border border-[#26211E]/25 bg-white sm:h-[52dvh]"
                    />
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Modal Footer: Prev / Next Folio Controls */}
          <div className="grid grid-cols-1 divide-y divide-[#26211E]/15 border-t border-[#26211E]/15 bg-[#FBF7EE] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <button
              type="button"
              disabled={!prevOutput}
              onClick={goPrev}
              className={`flex min-h-[52px] items-center gap-3 px-5 py-3 text-left font-sans transition-colors ${
                prevOutput
                  ? 'cursor-pointer text-[#26211E] hover:bg-[#F6EFE2] hover:text-[#BE3A2C]'
                  : 'cursor-not-allowed text-[#655A50]/50'
              }`}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[10px] font-bold tracking-[0.14em] uppercase opacity-75">
                  Nakaraan
                </span>
                <span className="font-display block truncate text-sm font-semibold">
                  {prevOutput ? `${prevOutput.numberLabel}. ${prevOutput.title}` : 'Unang Sulatin'}
                </span>
              </div>
            </button>

            <button
              type="button"
              disabled={!nextOutput}
              onClick={goNext}
              className={`flex min-h-[52px] items-center justify-end gap-3 px-5 py-3 text-right font-sans transition-colors ${
                nextOutput
                  ? 'cursor-pointer text-[#26211E] hover:bg-[#F6EFE2] hover:text-[#BE3A2C]'
                  : 'cursor-not-allowed text-[#655A50]/50'
              }`}
            >
              <div className="min-w-0">
                <span className="block text-[10px] font-bold tracking-[0.14em] uppercase opacity-75">
                  Susunod
                </span>
                <span className="font-display block truncate text-sm font-semibold">
                  {nextOutput ? `${nextOutput.numberLabel}. ${nextOutput.title}` : 'Huling Sulatin'}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
