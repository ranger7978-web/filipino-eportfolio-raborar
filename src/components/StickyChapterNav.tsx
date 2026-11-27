import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

const CHAPTERS = [
  { id: 'pambungad', label: 'I. Pambungad' },
  { id: 'talaan', label: 'II. Talaan ng Nilalaman' },
  { id: 'pagtataya', label: 'III. Sariling Pagtataya' },
  { id: 'repleksyon', label: 'IV. Repleksyon' },
] as const

export function StickyChapterNav() {
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  const [activeId, setActiveId] = useState<string>('pambungad')
  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    const sectionElements = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null,
    )

    if (sectionElements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-32% 0px -54% 0px', threshold: 0 },
    )

    for (const el of sectionElements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  // Fallback edge-fade affordance when scroll-driven animation-timeline is unavailable
  useEffect(() => {
    const navEl = navRef.current
    if (!navEl) return
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()')) {
      return
    }

    const first = navEl.firstElementChild
    const last = navEl.lastElementChild
    if (!first || !last || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          if (target === first) {
            navEl.classList.toggle('more-start', intersectionRatio < 1)
          }
          if (target === last) {
            navEl.classList.toggle('more-end', intersectionRatio < 1)
          }
        }
      },
      { root: navEl, threshold: 1, rootMargin: '1px' },
    )

    observer.observe(first)
    observer.observe(last)

    return () => observer.disconnect()
  }, [])

  // Keep active link visible inside horizontal mobile nav strip without affecting vertical scroll
  useEffect(() => {
    const navEl = navRef.current
    const activeLink = linkRefs.current[activeId]
    if (!navEl || !activeLink) return
    if (navEl.scrollWidth <= navEl.clientWidth) return

    const targetLeft =
      activeLink.offsetLeft - (navEl.clientWidth - activeLink.offsetWidth) / 2
    navEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }, [activeId, prefersReduced])

  return (
    <div className="sticky top-0 z-20 border-b border-[#26211E]/15 bg-[#F6EFE2]/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <nav
          ref={navRef}
          aria-label="Mga Bahagi ng E-Portfolio"
          className="tabs-scroll-strip flex items-center gap-5 overflow-x-auto py-1 sm:gap-8"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = activeId === chapter.id
            return (
              <a
                key={chapter.id}
                ref={(el) => {
                  linkRefs.current[chapter.id] = el
                }}
                href={`#${chapter.id}`}
                aria-current={isActive ? 'true' : 'false'}
                onClick={() => setActiveId(chapter.id)}
                className={`nav-chapter-link relative inline-flex min-h-[44px] shrink-0 items-center py-2.5 font-sans text-xs tracking-wide whitespace-nowrap transition-colors sm:text-sm ${
                  isActive
                    ? 'font-bold text-[#BE3A2C]'
                    : 'font-medium text-[#26211E]/75 hover:text-[#26211E]'
                }`}
              >
                <span>{chapter.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="sticky-chapter-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2.5px] bg-[#BE3A2C]"
                  />
                )}
              </a>
            )
          })}
        </nav>
      </div>

      {/* 2px Tricolor Scroll-Progress Ribbon */}
      <div
        aria-hidden="true"
        className="relative h-[2px] w-full overflow-hidden bg-[#26211E]/10"
      >
        <motion.div
          className="h-full w-full origin-left"
          style={{
            scaleX: prefersReduced ? scrollYProgress : smoothProgress,
            background:
              'linear-gradient(90deg, #BE3A2C 0%, #BE3A2C 34%, #E8B53E 34%, #E8B53E 67%, #1E6F5C 67%, #1E6F5C 100%)',
          }}
        />
      </div>
    </div>
  )
}
