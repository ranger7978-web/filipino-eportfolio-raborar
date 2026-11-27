import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

interface InkWashDividerProps {
  fromColor: string
  toColor: string
  bleedColor?: string
  className?: string
}

export function InkWashDivider({
  fromColor,
  toColor,
  bleedColor,
  className = '',
}: InkWashDividerProps) {
  const prefersReduced = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  // Opposing ±10px parallax between pigment bleed layer and hand-torn abaca edge
  const bleedX = useTransform(scrollYProgress, [0, 1], [-10, 10])
  const paperX = useTransform(scrollYProgress, [0, 1], [10, -10])
  const paperY = useTransform(scrollYProgress, [0, 1], [-3, 3])

  const washTone = bleedColor ?? toColor

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ backgroundColor: fromColor }}
      className={`relative -mt-px -mb-px h-14 w-full overflow-hidden sm:h-20 ${className}`}
    >
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className="block h-full w-full overflow-visible"
      >
        {/* Translucent secondary watercolor pigment bleed (scroll-linked -10px -> +10px) */}
        <motion.path
          d="M-80 42 L 10 30 L 65 37 L 125 22 L 195 34 L 265 18 L 345 33 L 415 24 L 490 39 L 560 20 L 640 35 L 715 17 L 795 36 L 870 22 L 945 38 L 1020 20 L 1105 34 L 1185 19 L 1265 35 L 1345 22 L 1420 34 L 1520 26 L 1520 86 L -80 86 Z"
          fill={washTone}
          fillOpacity="0.42"
          style={prefersReduced ? undefined : { x: bleedX }}
        />

        {/* Secondary translucent fibrous abaca under-edge */}
        <motion.path
          d="M-80 50 L -5 38 L 58 47 L 118 33 L 185 45 L 258 29 L 330 46 L 405 35 L 482 48 L 558 31 L 635 46 L 710 30 L 785 47 L 862 34 L 938 48 L 1015 32 L 1095 45 L 1175 30 L 1255 46 L 1335 33 L 1412 45 L 1520 36 L 1520 86 L -80 86 Z"
          fill={toColor}
          fillOpacity="0.72"
          style={prefersReduced ? undefined : { x: bleedX }}
        />

        {/* Hand-torn deckled abaca paper foreground edge (opposing +10px -> -10px) */}
        <motion.path
          d="M-80 56 L 0 46 L 34 52 L 72 42 L 112 50 L 154 40 L 198 51 L 240 43 L 286 54 L 334 41 L 378 49 L 424 39 L 470 52 L 516 44 L 562 55 L 610 42 L 656 50 L 704 38 L 750 51 L 796 42 L 842 54 L 890 40 L 936 51 L 984 41 L 1030 53 L 1078 43 L 1124 52 L 1172 39 L 1220 50 L 1268 42 L 1316 54 L 1364 43 L 1412 51 L 1460 44 L 1520 50 L 1520 86 L -80 86 Z"
          fill={toColor}
          style={prefersReduced ? undefined : { x: paperX, y: paperY }}
        />
      </svg>
    </div>
  )
}
