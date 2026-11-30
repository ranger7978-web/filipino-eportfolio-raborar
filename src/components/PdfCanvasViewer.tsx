import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import * as pdfjsLib from 'pdfjs-dist'
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import { ExternalLink, Loader2 } from 'lucide-react'
import { getPdfArrayBuffer, PDF_WORKER_URL } from '../utils/pdfCache'
import { resolvePdfUrl } from '../utils/pdfUrl'

pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_WORKER_URL

const LOAD_TIMEOUT_MS = 12_000
const RENDER_TARGET_WIDTH = 840

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy
  pageNumber: number
  totalPages: number
  title: string
  isZoomed: boolean
  onToggleZoom: () => void
  onPageRendered?: (pageNumber: number) => void
  registerWrapper: (pageNumber: number, el: HTMLDivElement | null) => void
}

function PdfPageCanvas({
  pdfDoc,
  pageNumber,
  totalPages,
  title,
  isZoomed,
  onToggleZoom,
  onPageRendered,
  registerWrapper,
}: PdfPageCanvasProps) {
  const prefersReduced = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const activeTaskRef = useRef<RenderTask | null>(null)
  const onPageRenderedRef = useRef(onPageRendered)
  const [pageReady, setPageReady] = useState(false)

  useEffect(() => {
    onPageRenderedRef.current = onPageRendered
  }, [onPageRendered])

  useEffect(() => {
    let cancelled = false

    async function renderPage() {
      const canvas = canvasRef.current
      if (!canvas) return

      if (activeTaskRef.current) {
        activeTaskRef.current.cancel()
        try {
          await activeTaskRef.current.promise
        } catch {
          // Expected when cancelling an in-flight render
        }
        activeTaskRef.current = null
      }

      if (cancelled) return

      const page = await pdfDoc.getPage(pageNumber)
      if (cancelled) return

      const baseViewport = page.getViewport({ scale: 1 })
      const fitScale = RENDER_TARGET_WIDTH / baseViewport.width
      const viewport = page.getViewport({ scale: fitScale })
      const maxDpr = totalPages > 8 ? 1.5 : 2
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)

      const context = canvas.getContext('2d')
      if (!context || cancelled) return

      canvas.width = Math.max(1, Math.floor(viewport.width * dpr))
      canvas.height = Math.max(1, Math.floor(viewport.height * dpr))

      const renderTask = page.render({
        canvas,
        canvasContext: context,
        viewport,
        transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
      })

      activeTaskRef.current = renderTask

      try {
        await renderTask.promise
        if (!cancelled) {
          setPageReady(true)
          onPageRenderedRef.current?.(pageNumber)
        }
      } catch (err) {
        const name = err instanceof Error ? err.name : ''
        if (name !== 'RenderingCancelledException' && !cancelled) {
          setPageReady(true)
          onPageRenderedRef.current?.(pageNumber)
        }
      } finally {
        if (activeTaskRef.current === renderTask) {
          activeTaskRef.current = null
        }
      }
    }

    void renderPage()

    return () => {
      cancelled = true
      if (activeTaskRef.current) {
        activeTaskRef.current.cancel()
      }
    }
  }, [pdfDoc, pageNumber, totalPages])

  return (
    <motion.div
      ref={(el) => registerWrapper(pageNumber, el)}
      data-page-number={pageNumber}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 14 }}
      animate={
        pageReady
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.96, y: 14 }
      }
      transition={{
        duration: prefersReduced ? 0 : 0.45,
        delay: prefersReduced ? 0 : Math.min(pageNumber - 1, 2) * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={
        pageReady
          ? isZoomed
            ? 'w-full max-w-[820px]'
            : 'flex justify-center'
          : 'pointer-events-none fixed opacity-0'
      }
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onToggleZoom()
        }}
        aria-label={
          isZoomed
            ? `Ibalik sa Gallery-Fit ang ${title} — Pahina ${pageNumber}`
            : `I-zoom papasok ang ${title} — Pahina ${pageNumber}`
        }
        title={isZoomed ? 'Ibalik sa buong pahina' : 'I-click upang mag-zoom'}
        className={`appearance-none border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8B53E] ${
          isZoomed ? 'block w-full' : 'mx-auto block'
        }`}
      >
        <canvas
          ref={canvasRef}
          aria-label={`${title} — Pahina ${pageNumber} ng ${totalPages}`}
          className={
            isZoomed
              ? 'mx-auto block h-auto w-full max-w-[820px] cursor-zoom-out rounded-[2px] bg-white shadow-[0_22px_40px_-4px_rgba(0,0,0,0.48)]'
              : 'mx-auto block h-auto w-auto max-h-[66vh] max-w-[88vw] cursor-zoom-in rounded-[2px] bg-white shadow-[0_22px_40px_-4px_rgba(0,0,0,0.48)] md:max-h-[72vh]'
          }
        />
      </button>
    </motion.div>
  )
}

interface PdfCanvasViewerProps {
  url: string
  title: string
  isZoomed: boolean
  onToggleZoom: () => void
  onLoadSuccess?: (numPages: number) => void
  onFirstPageRendered?: () => void
  onLoadError?: () => void
  onPageChange?: (page: number) => void
  pageCounterLabel?: string
  archivalNote?: string
}

interface LoadState {
  resolvedUrl: string
  pdfDoc: PDFDocumentProxy | null
  numPages: number
  status: 'loading' | 'ready' | 'error'
}

export function PdfCanvasViewer({
  url,
  title,
  isZoomed,
  onToggleZoom,
  onLoadSuccess,
  onFirstPageRendered,
  onLoadError,
  onPageChange,
  pageCounterLabel,
  archivalNote,
}: PdfCanvasViewerProps) {
  const resolvedUrl = resolvePdfUrl(url)
  const [loadState, setLoadState] = useState<LoadState>({
    resolvedUrl: '',
    pdfDoc: null,
    numPages: 0,
    status: 'loading',
  })
  const [firstPageUrl, setFirstPageUrl] = useState<string>('')

  const pageWrappersRef = useRef<Map<number, HTMLDivElement>>(new Map())
  const callbacksRef = useRef({
    onLoadSuccess,
    onFirstPageRendered,
    onLoadError,
    onPageChange,
  })

  useEffect(() => {
    callbacksRef.current = {
      onLoadSuccess,
      onFirstPageRendered,
      onLoadError,
      onPageChange,
    }
  }, [onLoadSuccess, onFirstPageRendered, onLoadError, onPageChange])

  const isCurrent = loadState.resolvedUrl === resolvedUrl
  const status = isCurrent ? loadState.status : 'loading'
  const numPages = isCurrent ? loadState.numPages : 0
  const pdfDoc = isCurrent ? loadState.pdfDoc : null
  const isFirstPageRendered = isCurrent && firstPageUrl === resolvedUrl

  useEffect(() => {
    let cancelled = false
    let loadingTask: ReturnType<typeof pdfjsLib.getDocument> | null = null

    const timeoutId = window.setTimeout(() => {
      if (cancelled) return
      cancelled = true
      void loadingTask?.destroy()
      setLoadState({
        resolvedUrl,
        pdfDoc: null,
        numPages: 0,
        status: 'error',
      })
      callbacksRef.current.onLoadError?.()
    }, LOAD_TIMEOUT_MS)

    getPdfArrayBuffer(resolvedUrl)
      .then((buffer) => {
        if (cancelled) return null
        loadingTask = pdfjsLib.getDocument({ data: buffer.slice(0) })
        return loadingTask.promise
      })
      .then((doc) => {
        window.clearTimeout(timeoutId)
        if (!doc) return
        if (cancelled) {
          void loadingTask?.destroy()
          return
        }
        setLoadState({
          resolvedUrl,
          pdfDoc: doc,
          numPages: doc.numPages,
          status: 'ready',
        })
        callbacksRef.current.onLoadSuccess?.(doc.numPages)
      })
      .catch(() => {
        window.clearTimeout(timeoutId)
        if (!cancelled) {
          setLoadState({
            resolvedUrl,
            pdfDoc: null,
            numPages: 0,
            status: 'error',
          })
          callbacksRef.current.onLoadError?.()
        }
      })

    return () => {
      cancelled = true
      window.clearTimeout(timeoutId)
      void loadingTask?.destroy()
    }
  }, [resolvedUrl])

  useEffect(() => {
    if (!isFirstPageRendered || numPages <= 0) return

    const ratios = new Map<number, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const pageNum = Number(
            (entry.target as HTMLElement).dataset.pageNumber ?? '0',
          )
          if (pageNum > 0) {
            ratios.set(pageNum, entry.isIntersecting ? entry.intersectionRatio : 0)
          }
        }
        let bestPage = -1
        let bestRatio = 0
        for (const [pageNum, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestPage = pageNum
          }
        }
        if (bestPage > 0) {
          callbacksRef.current.onPageChange?.(bestPage)
        }
      },
      { threshold: [0.15, 0.45, 0.75] },
    )

    for (const el of pageWrappersRef.current.values()) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [isFirstPageRendered, numPages])

  const registerWrapper = (pageNumber: number, el: HTMLDivElement | null) => {
    if (el) {
      pageWrappersRef.current.set(pageNumber, el)
    } else {
      pageWrappersRef.current.delete(pageNumber)
    }
  }

  const handlePageRendered = (pageNumber: number) => {
    if (pageNumber === 1) {
      setFirstPageUrl(resolvedUrl)
      callbacksRef.current.onFirstPageRendered?.()
    }
  }

  if (status === 'error') {
    return (
      <div className="mx-auto my-8 max-w-md rounded-[2px] bg-[#FBF7EE] p-7 text-center text-[#26211E] shadow-[0_24px_65px_rgba(0,0,0,0.55)]">
        <p className="font-display text-xl font-bold text-[#26211E]">
          Hindi mabuksan ang preview ng sipi
        </p>
        <p className="font-serif prose-filipino mt-2 text-sm leading-relaxed text-[#655A50]">
          Maaari mong buksan nang direkta ang dokumentong ito sa bagong tab upang
          mabasa nang buo.
        </p>
        <div className="mt-5 flex justify-center">
          <a
            href={resolvedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#165344] px-4 py-2 font-sans text-xs font-bold text-[#FBF7EE] transition-colors hover:bg-[#BE3A2C]"
          >
            <span>Buksan ang PDF sa bagong tab</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    )
  }

  const pagesToRender = isFirstPageRendered ? numPages : pdfDoc ? 1 : 0

  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col items-center gap-6 px-4 pb-16">
      {!isFirstPageRendered && (
        <div className="my-20 flex items-center gap-2.5 rounded-full border border-[#FBF7EE]/15 bg-[#1E1A17]/80 px-5 py-2.5 font-sans text-xs font-semibold text-[#FBF7EE] shadow-lg">
          <Loader2 className="h-4 w-4 animate-spin text-[#E8B53E]" aria-hidden="true" />
          <span>Inihahanda ang sipi...</span>
        </div>
      )}

      {status === 'ready' &&
        pdfDoc &&
        Array.from({ length: pagesToRender }, (_, idx) => {
          const pageNumber = idx + 1
          return (
            <PdfPageCanvas
              key={`${resolvedUrl}-p${pageNumber}`}
              pdfDoc={pdfDoc}
              pageNumber={pageNumber}
              totalPages={numPages}
              title={title}
              isZoomed={isZoomed}
              onToggleZoom={onToggleZoom}
              onPageRendered={pageNumber === 1 ? handlePageRendered : undefined}
              registerWrapper={registerWrapper}
            />
          )
        })}

      {isFirstPageRendered && (pageCounterLabel || archivalNote) && (
        <div className="flex flex-col items-center gap-1 text-center">
          {pageCounterLabel && (
            <p
              aria-live="polite"
              className="hidden font-sans text-[11px] font-medium tracking-[0.14em] text-[#FBF7EE]/65 tabular-nums uppercase md:block"
            >
              {pageCounterLabel}
            </p>
          )}
          {archivalNote && (
            <p className="font-sans text-[11px] tracking-wide text-[#FBF7EE]/60">
              {archivalNote}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
