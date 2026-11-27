import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import * as pdfjsLib from 'pdfjs-dist'
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { Download, ExternalLink, Loader2 } from 'lucide-react'
import { resolvePdfUrl } from '../utils/pdfUrl'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

const LOAD_TIMEOUT_MS = 12_000

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy
  pageNumber: number
  totalPages: number
  title: string
  registerWrapper: (pageNumber: number, el: HTMLDivElement | null) => void
}

function PdfPageCanvas({
  pdfDoc,
  pageNumber,
  totalPages,
  title,
  registerWrapper,
}: PdfPageCanvasProps) {
  const prefersReduced = useReducedMotion()
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const activeTaskRef = useRef<RenderTask | null>(null)
  const [containerWidth, setContainerWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.min(window.innerWidth - 32, 760) : 760,
  )
  const [pageReady, setPageReady] = useState(false)

  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    const measure = () => {
      const nextWidth = Math.round(el.clientWidth)
      if (nextWidth > 0) {
        setContainerWidth((prev) => (prev === nextWidth ? prev : nextWidth))
      }
    }

    measure()

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure, { passive: true })
      return () => window.removeEventListener('resize', measure)
    }

    const ro = new ResizeObserver(() => measure())
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    let cancelled = false

    async function renderPage() {
      const canvas = canvasRef.current
      if (!canvas) return

      // Ensure any prior render on this canvas completes/cancels before starting another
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

      const fallbackWidth =
        typeof window !== 'undefined' ? Math.min(window.innerWidth - 32, 760) : 760
      const targetWidth = Math.min(containerWidth > 0 ? containerWidth : fallbackWidth, 760)

      const baseViewport = page.getViewport({ scale: 1 })
      const fitScale = targetWidth / baseViewport.width
      const viewport = page.getViewport({ scale: fitScale })
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      const context = canvas.getContext('2d')
      if (!context || cancelled) return

      canvas.width = Math.max(1, Math.floor(viewport.width * dpr))
      canvas.height = Math.max(1, Math.floor(viewport.height * dpr))
      canvas.style.width = '100%'
      canvas.style.height = 'auto'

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
        }
      } catch (err) {
        const name = err instanceof Error ? err.name : ''
        if (name !== 'RenderingCancelledException' && !cancelled) {
          setPageReady(true)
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
  }, [pdfDoc, pageNumber, containerWidth])

  return (
    <motion.div
      ref={(el) => {
        wrapperRef.current = el
        registerWrapper(pageNumber, el)
      }}
      data-page-number={pageNumber}
      initial={prefersReduced ? false : { opacity: 0, y: 22, rotate: -0.9 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{
        duration: prefersReduced ? 0 : 0.45,
        delay: prefersReduced ? 0 : Math.min(pageNumber - 1, 3) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative w-full"
    >
      {!pageReady && (
        <div
          aria-hidden="true"
          className="flex aspect-[8.5/11] w-full items-center justify-center rounded-[2px] bg-white/95 shadow-[0_22px_55px_rgba(0,0,0,0.48)]"
        >
          <span className="font-sans text-xs font-medium tracking-wider text-[#655A50]">
            Pahina {pageNumber}…
          </span>
        </div>
      )}
      <canvas
        ref={canvasRef}
        aria-label={`${title} — Pahina ${pageNumber} ng ${totalPages}`}
        className={
          pageReady
            ? 'block w-full rounded-[2px] bg-white shadow-[0_22px_55px_rgba(0,0,0,0.48)]'
            : 'sr-only'
        }
      />
    </motion.div>
  )
}

interface PdfCanvasViewerProps {
  url: string
  title: string
  downloadName?: string
  onLoadSuccess?: (numPages: number) => void
  onLoadError?: () => void
  onPageChange?: (page: number) => void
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
  downloadName,
  onLoadSuccess,
  onLoadError,
  onPageChange,
}: PdfCanvasViewerProps) {
  const resolvedUrl = resolvePdfUrl(url)
  const [loadState, setLoadState] = useState<LoadState>({
    resolvedUrl: '',
    pdfDoc: null,
    numPages: 0,
    status: 'loading',
  })

  const pageWrappersRef = useRef<Map<number, HTMLDivElement>>(new Map())
  const callbacksRef = useRef({ onLoadSuccess, onLoadError, onPageChange })

  useEffect(() => {
    callbacksRef.current = { onLoadSuccess, onLoadError, onPageChange }
  }, [onLoadSuccess, onLoadError, onPageChange])

  const isCurrent = loadState.resolvedUrl === resolvedUrl
  const status = isCurrent ? loadState.status : 'loading'
  const numPages = isCurrent ? loadState.numPages : 0
  const pdfDoc = isCurrent ? loadState.pdfDoc : null

  useEffect(() => {
    let cancelled = false

    const loadingTask = pdfjsLib.getDocument({ url: resolvedUrl })

    const timeoutId = window.setTimeout(() => {
      if (cancelled) return
      cancelled = true
      void loadingTask.destroy()
      setLoadState({
        resolvedUrl,
        pdfDoc: null,
        numPages: 0,
        status: 'error',
      })
      callbacksRef.current.onLoadError?.()
    }, LOAD_TIMEOUT_MS)

    loadingTask.promise
      .then((doc) => {
        window.clearTimeout(timeoutId)
        if (cancelled) {
          void loadingTask.destroy()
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
      void loadingTask.destroy()
    }
  }, [resolvedUrl])

  useEffect(() => {
    if (status !== 'ready' || numPages <= 0) return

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
  }, [status, numPages])

  const registerWrapper = (pageNumber: number, el: HTMLDivElement | null) => {
    if (el) {
      pageWrappersRef.current.set(pageNumber, el)
    } else {
      pageWrappersRef.current.delete(pageNumber)
    }
  }

  if (status === 'error') {
    return (
      <div className="mx-auto my-8 max-w-md rounded-[2px] bg-[#FBF7EE] p-7 text-center text-[#26211E] shadow-[0_22px_55px_rgba(0,0,0,0.48)]">
        <p className="font-display text-xl font-bold text-[#26211E]">
          Hindi mabuksan ang preview ng sipi
        </p>
        <p className="font-serif prose-filipino mt-2 text-sm leading-relaxed text-[#655A50]">
          Maaari mong buksan nang direkta ang dokumentong ito sa bagong tab o
          i-download para mabasa nang buo.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={resolvedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#165344] px-4 py-2 font-sans text-xs font-bold text-[#FBF7EE] transition-colors hover:bg-[#BE3A2C]"
          >
            <span>Buksan ang PDF sa bagong tab ↗</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={resolvedUrl}
            download={downloadName ?? `${title}.pdf`}
            className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#26211E]/25 bg-transparent px-4 py-2 font-sans text-xs font-bold text-[#26211E] transition-colors hover:border-[#BE3A2C] hover:text-[#BE3A2C]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>I-download ang PDF</span>
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-[780px] flex-col items-center gap-5 px-3 pb-6 sm:px-6">
      {status === 'loading' && (
        <div className="my-12 flex items-center gap-2.5 rounded-full bg-[#FBF7EE]/95 px-5 py-2.5 font-sans text-xs font-semibold text-[#26211E] shadow-lg">
          <Loader2 className="h-4 w-4 animate-spin text-[#BE3A2C]" aria-hidden="true" />
          <span>Inihahanda ang sipi…</span>
        </div>
      )}

      {status === 'ready' &&
        pdfDoc &&
        Array.from({ length: numPages }, (_, idx) => {
          const pageNumber = idx + 1
          return (
            <PdfPageCanvas
              key={`${resolvedUrl}-p${pageNumber}`}
              pdfDoc={pdfDoc}
              pageNumber={pageNumber}
              totalPages={numPages}
              title={title}
              registerWrapper={registerWrapper}
            />
          )
        })}
    </div>
  )
}
