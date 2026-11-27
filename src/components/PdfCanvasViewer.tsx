import { useEffect, useRef, useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { ExternalLink, Loader2 } from 'lucide-react'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

interface PdfCanvasViewerProps {
  url: string
  title: string
  onPageProgress?: (current: number, total: number) => void
}

interface DocLoadState {
  url: string
  numPages: number
  status: 'loading' | 'ready' | 'error'
}

export function PdfCanvasViewer({
  url,
  title,
  onPageProgress,
}: PdfCanvasViewerProps) {
  const [docState, setDocState] = useState<DocLoadState>({
    url: '',
    numPages: 0,
    status: 'loading',
  })
  const canvasRefs = useRef<Array<HTMLCanvasElement | null>>([])

  const isCurrentUrl = docState.url === url
  const numPages = isCurrentUrl ? docState.numPages : 0
  const status = isCurrentUrl ? docState.status : 'loading'

  useEffect(() => {
    let cancelled = false
    canvasRefs.current = []

    const loadingTask = pdfjsLib.getDocument({ url })

    loadingTask.promise
      .then(async (pdf) => {
        if (cancelled) return
        setDocState({ url, numPages: pdf.numPages, status: 'loading' })
        onPageProgress?.(1, pdf.numPages)

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
        const targetCssWidth = Math.min(760, window.innerWidth - 32)

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          if (cancelled) return
          const page = await pdf.getPage(pageNum)
          const baseViewport = page.getViewport({ scale: 1 })
          const fitScale = targetCssWidth / baseViewport.width
          const renderViewport = page.getViewport({ scale: fitScale * dpr })

          await new Promise<void>((resolve) => {
            requestAnimationFrame(() => resolve())
          })
          if (cancelled) return

          const canvas = canvasRefs.current[pageNum - 1]
          if (!canvas) continue

          const context = canvas.getContext('2d')
          if (!context) continue

          canvas.width = Math.floor(renderViewport.width)
          canvas.height = Math.floor(renderViewport.height)
          canvas.style.width = '100%'
          canvas.style.height = 'auto'

          await page.render({
            canvas,
            canvasContext: context,
            viewport: renderViewport,
          }).promise
        }

        if (!cancelled) {
          setDocState({ url, numPages: pdf.numPages, status: 'ready' })
        }
      })
      .catch(() => {
        if (!cancelled) {
          setDocState({ url, numPages: 0, status: 'error' })
        }
      })

    return () => {
      cancelled = true
      void loadingTask.destroy()
    }
  }, [url, onPageProgress])

  // Track visible page inside scroll container
  useEffect(() => {
    if (numPages <= 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        let bestPage = -1
        let bestRatio = 0
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio
            const idx = Number(
              (entry.target as HTMLElement).dataset.pageNumber ?? '1',
            )
            bestPage = idx
          }
        }
        if (bestPage > 0) {
          onPageProgress?.(bestPage, numPages)
        }
      },
      { threshold: [0.25, 0.55, 0.85] },
    )

    for (const canvas of canvasRefs.current) {
      if (canvas) observer.observe(canvas)
    }

    return () => observer.disconnect()
  }, [numPages, status, onPageProgress])

  if (status === 'error') {
    return (
      <div className="mx-auto my-12 max-w-md rounded-sm bg-[#FBF7EE] p-6 text-center text-[#26211E] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <p className="font-display text-lg font-bold">
          Hindi ma-render ang preview ng PDF
        </p>
        <p className="font-serif mt-2 text-sm text-[#655A50]">
          Maaaring buksan nang direkta ang dokumento sa bagong tab.
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[42px] items-center gap-1.5 bg-[#165344] px-4 py-2 font-sans text-xs font-bold text-[#FBF6EC] hover:bg-[#BE3A2C]"
        >
          <span>Buksan nang direkta ang PDF</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-[780px] flex-col items-center gap-5 px-3 sm:px-6">
      {status === 'loading' && (
        <div className="flex items-center gap-2.5 rounded-full bg-[#FBF7EE]/90 px-4 py-2 font-sans text-xs font-semibold text-[#26211E] shadow-md">
          <Loader2 className="h-4 w-4 animate-spin text-[#BE3A2C]" aria-hidden="true" />
          <span>Inihahanda ang sipi...</span>
        </div>
      )}

      {Array.from({ length: numPages }, (_, idx) => (
        <canvas
          key={`${url}-p${idx + 1}`}
          ref={(el) => {
            canvasRefs.current[idx] = el
          }}
          data-page-number={idx + 1}
          aria-label={`${title} — Pahina ${idx + 1} ng ${numPages}`}
          className="block w-full rounded-[2px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        />
      ))}
    </div>
  )
}
