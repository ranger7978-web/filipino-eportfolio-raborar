import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { OutputCategory } from '../data/outputs'

interface WatercolorBloomProps {
  category: OutputCategory
}

interface BloomPalette {
  primary: string
  secondary: string
  tertiary: string
}

function getCategoryPalette(category: OutputCategory): BloomPalette {
  switch (category) {
    case 'Akademikong Sulatin':
      return {
        primary: '#1E6F5C',
        secondary: '#E8B53E',
        tertiary: '#79A896',
      }
    case 'Mga Sanaysay at Talumpati':
      return {
        primary: '#1F7A8C',
        secondary: '#E8B53E',
        tertiary: '#F3DFC1',
      }
    case 'Pagsusulit at Gawain':
      return {
        primary: '#BE3A2C',
        secondary: '#D97757',
        tertiary: '#E8B53E',
      }
  }
}

export function WatercolorBloom({ category }: WatercolorBloomProps) {
  const prefersReduced = useReducedMotion()
  const baseId = useId().replace(/:/g, '')
  const palette = getCategoryPalette(category)

  const filterId = `${baseId}-wc-filter`
  const splatterFilterId = `${baseId}-wc-splatter`
  const gradIds = [
    `${baseId}-g1`,
    `${baseId}-g2`,
    `${baseId}-g3`,
    `${baseId}-g4`,
    `${baseId}-g5`,
  ]

  const transition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.65, ease: 'easeInOut' as const }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 0.95, scale: 1 }}
        transition={prefersReduced ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-[135vw] max-w-[1060px] shrink-0 items-center justify-center"
      >
        <motion.svg
          viewBox="0 0 1060 760"
          className="h-auto w-full overflow-visible"
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [1, 1.022, 0.99, 1],
                  rotate: [0, 0.7, -0.5, 0],
                }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  duration: 18,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        >
          <defs>
            <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015"
                numOctaves="3"
                seed="11"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="22"
                xChannelSelector="R"
                yChannelSelector="G"
                result="displaced"
              />
              <feGaussianBlur in="displaced" stdDeviation="8" />
            </filter>

            <filter id={splatterFilterId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="0.9" />
            </filter>

            {/* Wash 1: Upper-left sweeping primary wash with wet capillary ring */}
            <radialGradient id={gradIds[0]} cx="44%" cy="46%" r="54%">
              <motion.stop
                offset="0%"
                stopOpacity="0.30"
                animate={{ stopColor: palette.primary }}
                transition={transition}
              />
              <motion.stop
                offset="46%"
                stopOpacity="0.40"
                animate={{ stopColor: palette.primary }}
                transition={transition}
              />
              <motion.stop
                offset="70%"
                stopOpacity="0.54"
                animate={{ stopColor: palette.primary }}
                transition={transition}
              />
              <motion.stop
                offset="86%"
                stopOpacity="0.16"
                animate={{ stopColor: palette.tertiary }}
                transition={transition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.primary }}
                transition={transition}
              />
            </radialGradient>

            {/* Wash 2: Upper-right luminous secondary warmth */}
            <radialGradient id={gradIds[1]} cx="54%" cy="44%" r="52%">
              <motion.stop
                offset="0%"
                stopOpacity="0.28"
                animate={{ stopColor: palette.secondary }}
                transition={transition}
              />
              <motion.stop
                offset="48%"
                stopOpacity="0.38"
                animate={{ stopColor: palette.secondary }}
                transition={transition}
              />
              <motion.stop
                offset="72%"
                stopOpacity="0.48"
                animate={{ stopColor: palette.secondary }}
                transition={transition}
              />
              <motion.stop
                offset="88%"
                stopOpacity="0.14"
                animate={{ stopColor: palette.tertiary }}
                transition={transition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.secondary }}
                transition={transition}
              />
            </radialGradient>

            {/* Wash 3: Lower-left soft tertiary mist */}
            <radialGradient id={gradIds[2]} cx="46%" cy="52%" r="52%">
              <motion.stop
                offset="0%"
                stopOpacity="0.22"
                animate={{ stopColor: palette.tertiary }}
                transition={transition}
              />
              <motion.stop
                offset="52%"
                stopOpacity="0.32"
                animate={{ stopColor: palette.tertiary }}
                transition={transition}
              />
              <motion.stop
                offset="74%"
                stopOpacity="0.42"
                animate={{ stopColor: palette.primary }}
                transition={transition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.tertiary }}
                transition={transition}
              />
            </radialGradient>

            {/* Wash 4: Lower-right perimeter bloom */}
            <radialGradient id={gradIds[3]} cx="52%" cy="54%" r="52%">
              <motion.stop
                offset="0%"
                stopOpacity="0.25"
                animate={{ stopColor: palette.primary }}
                transition={transition}
              />
              <motion.stop
                offset="55%"
                stopOpacity="0.36"
                animate={{ stopColor: palette.secondary }}
                transition={transition}
              />
              <motion.stop
                offset="76%"
                stopOpacity="0.44"
                animate={{ stopColor: palette.primary }}
                transition={transition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.primary }}
                transition={transition}
              />
            </radialGradient>

            {/* Wash 5: Delicate ambient paper-edge halo */}
            <radialGradient id={gradIds[4]} cx="50%" cy="50%" r="50%">
              <motion.stop
                offset="0%"
                stopOpacity="0.16"
                animate={{ stopColor: palette.tertiary }}
                transition={transition}
              />
              <motion.stop
                offset="64%"
                stopOpacity="0.26"
                animate={{ stopColor: palette.secondary }}
                transition={transition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.tertiary }}
                transition={transition}
              />
            </radialGradient>
          </defs>

          {/* Soft wet-on-wet organic washes framing the manuscript column */}
          <g filter={`url(#${filterId})`}>
            <path
              d="M90 250 C 40 120, 210 35, 380 85 C 510 125, 480 290, 390 385 C 290 485, 115 445, 90 250 Z"
              fill={`url(#${gradIds[0]})`}
            />
            <path
              d="M610 115 C 740 40, 965 110, 985 275 C 1005 430, 865 535, 705 480 C 570 435, 535 190, 610 115 Z"
              fill={`url(#${gradIds[1]})`}
            />
            <path
              d="M110 470 C 175 375, 365 395, 435 505 C 495 605, 395 725, 225 695 C 95 670, 55 550, 110 470 Z"
              fill={`url(#${gradIds[2]})`}
            />
            <path
              d="M595 455 C 710 380, 915 415, 950 545 C 980 660, 820 735, 665 695 C 540 660, 515 510, 595 455 Z"
              fill={`url(#${gradIds[3]})`}
            />
            <path
              d="M270 155 C 430 60, 690 75, 800 205 C 910 335, 860 565, 670 630 C 470 700, 220 600, 185 410 C 160 275, 185 205, 270 155 Z"
              fill={`url(#${gradIds[4]})`}
            />
          </g>

          {/* Delicate orbiting pigment splatter droplets outside the sheet edges */}
          <g filter={`url(#${splatterFilterId})`}>
            <motion.circle
              cx="118"
              cy="148"
              r="5.5"
              fillOpacity="0.45"
              animate={{ fill: palette.secondary }}
              transition={transition}
            />
            <motion.circle
              cx="94"
              cy="172"
              r="2.6"
              fillOpacity="0.55"
              animate={{ fill: palette.primary }}
              transition={transition}
            />
            <motion.circle
              cx="942"
              cy="192"
              r="4.8"
              fillOpacity="0.42"
              animate={{ fill: palette.secondary }}
              transition={transition}
            />
            <motion.circle
              cx="964"
              cy="226"
              r="2.4"
              fillOpacity="0.5"
              animate={{ fill: palette.tertiary }}
              transition={transition}
            />
            <motion.circle
              cx="132"
              cy="612"
              r="4.2"
              fillOpacity="0.4"
              animate={{ fill: palette.primary }}
              transition={transition}
            />
            <motion.circle
              cx="158"
              cy="634"
              r="2.2"
              fillOpacity="0.48"
              animate={{ fill: palette.secondary }}
              transition={transition}
            />
            <motion.circle
              cx="928"
              cy="590"
              r="5.2"
              fillOpacity="0.38"
              animate={{ fill: palette.tertiary }}
              transition={transition}
            />
            <motion.circle
              cx="902"
              cy="618"
              r="2.5"
              fillOpacity="0.46"
              animate={{ fill: palette.primary }}
              transition={transition}
            />
          </g>
        </motion.svg>
      </motion.div>
    </div>
  )
}
