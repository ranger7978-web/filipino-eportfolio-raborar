import { useId } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export function RotatingArchivalSeal() {
  const prefersReduced = useReducedMotion()
  const pathId = useId()
  const { scrollYProgress } = useScroll()
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 260])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none"
    >
      <motion.div
        style={prefersReduced ? undefined : { rotate }}
        className="h-24 w-24 md:h-36 md:w-36"
      >
        <svg viewBox="0 0 180 180" className="h-full w-full">
          <defs>
            <path
              id={pathId}
              d="M 90, 90 m -62, 0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0"
            />
          </defs>

          {/* Subtle translucent paper disc so seal reads cleanly across the Emerald-to-Cream seam */}
          <circle
            cx="90"
            cy="90"
            r="84"
            fill="#F6EFE2"
            fillOpacity="0.94"
            stroke="#26211E"
            strokeWidth="1.2"
          />
          <circle
            cx="90"
            cy="90"
            r="78"
            fill="none"
            stroke="#BE3A2C"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle
            cx="90"
            cy="90"
            r="46"
            fill="none"
            stroke="#165344"
            strokeWidth="1.2"
          />

          {/* Circular archival typography */}
          <text
            fill="#26211E"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
            letterSpacing="1.85"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              BICOL REGIONAL SCIENCE HIGH SCHOOL · KATIPUNAN 2026–2027 · IKALAWANG TERMINO ·
            </textPath>
          </text>

          {/* Central Baybayin Ka + Diamond Flourish */}
          <polygon
            points="90,56 124,90 90,124 56,90"
            fill="none"
            stroke="#E8B53E"
            strokeWidth="1.5"
          />
          <text
            x="90"
            y="96"
            textAnchor="middle"
            fill="#BE3A2C"
            fontSize="26"
            fontFamily="Noto Sans Tagalog, serif"
          >
            ᜃ
          </text>
        </svg>
      </motion.div>
    </div>
  )
}
