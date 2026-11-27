import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { OutputCategory } from '../data/outputs'

interface WatercolorBloomProps {
  category: OutputCategory
  docKey: number | string
}

function getCategoryPalette(category: OutputCategory): [string, string, string, string] {
  switch (category) {
    case 'Akademikong Sulatin':
      return ['#1E6F5C', '#E8B53E', '#F6EFE2', '#165344']
    case 'Mga Sanaysay at Talumpati':
      return ['#248A9E', '#E8B53E', '#9FB09E', '#155F6E']
    case 'Pagsusulit at Gawain':
      return ['#BE3A2C', '#D46A4C', '#9FB09E', '#E8B53E']
  }
}

export function WatercolorBloom({ category, docKey }: WatercolorBloomProps) {
  const prefersReduced = useReducedMotion()
  const [c1, c2, c3, c4] = getCategoryPalette(category)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={docKey}
          initial={prefersReduced ? { opacity: 0.88 } : { scale: 0.35, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.88 }}
          exit={prefersReduced ? { opacity: 0 } : { scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-[440px] max-w-[125vw] items-center justify-center lg:w-[920px] lg:max-w-[92vw]"
        >
          <motion.svg
            viewBox="0 0 920 680"
            className="h-auto w-full overflow-visible"
            animate={
              prefersReduced
                ? undefined
                : {
                    scale: [1, 1.035, 0.985, 1],
                    rotate: [0, 1.2, -0.9, 0],
                  }
            }
            transition={
              prefersReduced
                ? undefined
                : {
                    duration: 14,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          >
            <defs>
              <filter
                id="watercolor-edge"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.014"
                  numOctaves="3"
                  seed="7"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="34"
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="displaced"
                />
                <feGaussianBlur stdDeviation="2.5" in="displaced" />
              </filter>
            </defs>

            <g filter="url(#watercolor-edge)">
              {/* Left sweeping organic gouache wash */}
              <path
                d="M120 260 C 60 150, 210 60, 350 110 C 470 150, 440 310, 360 400 C 260 510, 110 470, 90 360 Z"
                fill={c1}
                fillOpacity="0.48"
              />
              {/* Right warm ochre / terracotta counter-splash */}
              <path
                d="M520 140 C 640 70, 810 130, 830 270 C 850 400, 740 530, 590 500 C 470 475, 450 240, 520 140 Z"
                fill={c2}
                fillOpacity="0.44"
              />
              {/* Central paper-bleed halo */}
              <path
                d="M270 210 C 370 120, 580 130, 640 250 C 700 370, 610 530, 440 540 C 290 550, 210 380, 270 210 Z"
                fill={c3}
                fillOpacity="0.28"
              />
              {/* Lower-left / upper-right accent dab */}
              <path
                d="M200 410 C 260 350, 410 390, 430 490 C 445 570, 320 620, 220 560 C 160 525, 165 445, 200 410 Z"
                fill={c4}
                fillOpacity="0.38"
              />
            </g>
          </motion.svg>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
