import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface LetterpressHeadingProps {
  id: string
  numeral: string
  baybayin: string
  title: string
  numeralClassName?: string
  baybayinClassName?: string
  titleClassName?: string
}

export function LetterpressHeading({
  id,
  numeral,
  baybayin,
  title,
  numeralClassName = 'text-[#BE3A2C]',
  baybayinClassName = 'text-[#165344]',
  titleClassName = 'text-[#26211E]',
}: LetterpressHeadingProps) {
  const prefersReduced = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState<boolean>(
    () => Boolean(prefersReduced) || typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    if (prefersReduced || visible) return

    const el = containerRef.current
    if (!el) return

    const checkPosition = () => {
      const rect = el.getBoundingClientRect()
      // Reveal if intersecting viewport or already scrolled past
      if (rect.top <= window.innerHeight + 60) {
        setVisible(true)
        return true
      }
      return false
    }

    if (checkPosition()) return

    let observer: IntersectionObserver | null = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
              setVisible(true)
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0, rootMargin: '60px 0px' },
      )
      observer.observe(el)
    }

    const onScrollOrHash = () => {
      if (checkPosition()) {
        observer?.disconnect()
      }
    }

    window.addEventListener('scroll', onScrollOrHash, { passive: true })
    window.addEventListener('hashchange', onScrollOrHash, { passive: true })

    // Safety fallback so headings can never stay permanently hidden
    const fallbackTimer = window.setTimeout(() => {
      setVisible(true)
    }, 1800)

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', onScrollOrHash)
      window.removeEventListener('hashchange', onScrollOrHash)
      window.clearTimeout(fallbackTimer)
    }
  }, [prefersReduced, visible])

  const shouldReveal = Boolean(prefersReduced) || visible

  return (
    <div ref={containerRef}>
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: prefersReduced ? 0 : 0.4, ease: 'easeOut' }}
        className="flex items-baseline gap-3"
      >
        <span
          aria-hidden="true"
          className={`font-display text-4xl font-bold italic sm:text-5xl ${numeralClassName}`}
        >
          {numeral}
        </span>
        <span
          lang="tl"
          aria-hidden="true"
          className={`font-baybayin text-xl tracking-[0.2em] ${baybayinClassName}`}
        >
          {baybayin}
        </span>
      </motion.div>

      <motion.h2
        id={id}
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{
          duration: prefersReduced ? 0 : 0.5,
          delay: prefersReduced ? 0 : 0.05,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`font-display mt-3 text-3xl leading-tight font-bold sm:text-4xl ${titleClassName}`}
      >
        {title}
      </motion.h2>
    </div>
  )
}
