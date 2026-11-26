import { ArrowUp } from 'lucide-react'

export function ColophonFooter() {
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
    const heading = document.getElementById('main-heading')
    heading?.focus({ preventScroll: true })
  }

  return (
    <footer className="dark-band w-full border-t border-[#E8B53E]/30 bg-[#541914] px-5 py-10 text-[#FAF4E8] sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#E8B53E] uppercase">
            Kolopon ng Arkibong Digital
          </p>
          <p className="font-serif mt-1.5 text-sm leading-relaxed text-[#FAF4E8]/85 sm:text-base">
            Gian Franco P. Raborar · Baitang 12 – Patient · Bicol Regional Science High
            School · Ikalawang Termino, T.P. 2026–2027
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 border-b border-[#E8B53E] pb-1 font-sans text-xs font-bold tracking-[0.14em] text-[#E8B53E] uppercase transition-colors hover:border-[#FAF4E8] hover:text-[#FAF4E8]"
        >
          <span>Bumalik sa Itaas</span>
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  )
}
