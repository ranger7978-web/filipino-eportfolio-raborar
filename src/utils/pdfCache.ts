import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { resolvePdfUrl } from './pdfUrl'

export const PDF_WORKER_URL = pdfWorkerUrl

const pdfBufferCache = new Map<string, Promise<ArrayBuffer>>()
let workerWarmed = false

function isSaveDataEnabled(): boolean {
  if (typeof navigator === 'undefined') return false
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return Boolean(connection?.saveData)
}

export function getOutputPdfUrl(slug: string): string {
  return `${import.meta.env.BASE_URL}docs/${slug}.pdf`
}

/**
 * Fetches and caches a PDF's ArrayBuffer keyed by resolved URL so hover/adjacent
 * prefetches and active views share a single network request. Callers must pass
 * `buffer.slice(0)` to pdfjs-dist so worker transfer never detaches the cached buffer.
 */
export function getPdfArrayBuffer(rawUrl: string): Promise<ArrayBuffer> {
  const resolvedUrl = resolvePdfUrl(rawUrl)
  const existing = pdfBufferCache.get(resolvedUrl)
  if (existing) return existing

  const fetchPromise = fetch(resolvedUrl, { credentials: 'same-origin' })
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} fetching PDF: ${resolvedUrl}`)
      }
      return res.arrayBuffer()
    })
    .catch((err) => {
      pdfBufferCache.delete(resolvedUrl)
      throw err
    })

  pdfBufferCache.set(resolvedUrl, fetchPromise)
  return fetchPromise
}

/**
 * Silently prefetches a PDF into the in-memory cache ahead of navigation.
 * Failures are swallowed and evicted so an explicit open can still retry.
 */
export function prefetchPdf(rawUrl: string): void {
  if (!rawUrl || isSaveDataEnabled()) return
  void getPdfArrayBuffer(rawUrl).catch(() => {})
}

/**
 * Pre-fetches the bundled pdfjs-dist worker script once after initial page
 * mount so the first click has zero worker cold-start delay.
 */
export function warmPdfWorker(workerUrl: string = PDF_WORKER_URL): void {
  if (workerWarmed || !workerUrl || isSaveDataEnabled()) return
  workerWarmed = true

  const resolvedWorkerUrl =
    typeof document !== 'undefined'
      ? new URL(workerUrl, document.baseURI).toString()
      : workerUrl

  void fetch(resolvedWorkerUrl, {
    credentials: 'same-origin',
    priority: 'low',
  } as RequestInit).catch(() => {})
}
