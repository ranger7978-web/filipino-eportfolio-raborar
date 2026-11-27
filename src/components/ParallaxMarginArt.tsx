import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

interface ParallaxMarginArtProps {
  baybayin: string
  tone?: 'dark' | 'light'
  side?: 'left' | 'right'
}

export function ParallaxMarginArt({
  baybayin,
  tone = 'dark',
  side = 'right',
}: ParallaxMarginArtProps) {
  const prefersReduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [-30, 30])
  const inkColor = tone === 'light' ? '#FAF4E8' : '#26211E'

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute top-12 bottom-12 hidden select-none xl:flex xl:flex-col xl:items-center xl:justify-between ${
        side === 'right' ? 'right-6' : 'left-6'
      }`}
    >
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="flex flex-col items-center gap-10 opacity-[0.13]"
      >
        <span
          lang="tl"
          style={{ color: inkColor, writingMode: 'vertical-rl' }}
          className="font-baybayin text-5xl tracking-[0.25em]"
        >
          {baybayin}
        </span>

        {/* Delicate ink-etched kalamansi sprig */}
        <svg viewBox="0 0 80 120" fill="none" className="h-28 w-20">
          <path
            d="M40 112 C 38 78, 40 42, 42 14"
            stroke={inkColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M40 76 C 18 68, 12 48, 28 38 C 40 46, 44 62, 40 76 Z"
            stroke={inkColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M41 56 C 62 48, 68 28, 52 20 C 40 28, 38 44, 41 56 Z"
            stroke={inkColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="84" r="9" stroke={inkColor} strokeWidth="1.5" />
          <circle cx="54" cy="70" r="7.5" stroke={inkColor} strokeWidth="1.5" />
        </svg>
      </motion.div>
    </div>
  )
}
