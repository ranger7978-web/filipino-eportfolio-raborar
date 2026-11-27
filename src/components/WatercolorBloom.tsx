import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { OutputCategory } from '../data/outputs'

interface WatercolorBloomProps {
  category: OutputCategory
}

interface BloomPalette {
  primary: string
  highlight: string
  secondary: string
  tertiary: string
}

function getCategoryPalette(category: OutputCategory): BloomPalette {
  switch (category) {
    case 'Akademikong Sulatin':
      return {
        primary: '#1E6F5C',
        highlight: '#36B392',
        secondary: '#E8B53E',
        tertiary: '#79A896',
      }
    case 'Mga Sanaysay at Talumpati':
      return {
        primary: '#1F7A8C',
        highlight: '#42BED4',
        secondary: '#E8B53E',
        tertiary: '#F3DFC1',
      }
    case 'Pagsusulit at Gawain':
      return {
        primary: '#BE3A2C',
        highlight: '#EE6252',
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
  const glowFilterId = `${baseId}-wc-glow`
  const splatterFilterId = `${baseId}-wc-splatter`
  const gradIds = [
    `${baseId}-g1`,
    `${baseId}-g2`,
    `${baseId}-g3`,
    `${baseId}-g4`,
    `${baseId}-g5`,
    `${baseId}-glow1`,
    `${baseId}-glow2`,
  ]

  const colorTransition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.65, ease: 'easeInOut' as const }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
        }
        className="flex w-[138vw] max-w-[1120px] shrink-0 items-center justify-center"
      >
        <motion.svg
          viewBox="0 0 1120 800"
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
                baseFrequency="0.014"
                numOctaves="3"
                seed="11"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="26"
                xChannelSelector="R"
                yChannelSelector="G"
                result="displaced"
              />
              <feGaussianBlur in="displaced" stdDeviation="9" />
            </filter>

            <filter id={glowFilterId} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="16" />
            </filter>

            <filter id={splatterFilterId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="0.7" />
            </filter>

            {/* Wash 1: Upper-left vibrant primary wash + capillary rim */}
            <radialGradient id={gradIds[0]} cx="42%" cy="44%" r="55%">
              <motion.stop
                offset="0%"
                stopOpacity="0.68"
                animate={{ stopColor: palette.highlight }}
                transition={colorTransition}
              />
              <motion.stop
                offset="44%"
                stopOpacity="0.82"
                animate={{ stopColor: palette.primary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="70%"
                stopOpacity="0.90"
                animate={{ stopColor: palette.primary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="86%"
                stopOpacity="0.34"
                animate={{ stopColor: palette.tertiary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.primary }}
                transition={colorTransition}
              />
            </radialGradient>

            {/* Wash 2: Upper-right luminous gold/ochre bloom */}
            <radialGradient id={gradIds[1]} cx="56%" cy="42%" r="54%">
              <motion.stop
                offset="0%"
                stopOpacity="0.65"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="46%"
                stopOpacity="0.78"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="72%"
                stopOpacity="0.86"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="88%"
                stopOpacity="0.28"
                animate={{ stopColor: palette.tertiary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
            </radialGradient>

            {/* Wash 3: Lower-left soft luminous mist */}
            <radialGradient id={gradIds[2]} cx="44%" cy="54%" r="54%">
              <motion.stop
                offset="0%"
                stopOpacity="0.54"
                animate={{ stopColor: palette.tertiary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="52%"
                stopOpacity="0.72"
                animate={{ stopColor: palette.highlight }}
                transition={colorTransition}
              />
              <motion.stop
                offset="76%"
                stopOpacity="0.82"
                animate={{ stopColor: palette.primary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.tertiary }}
                transition={colorTransition}
              />
            </radialGradient>

            {/* Wash 4: Lower-right perimeter bloom */}
            <radialGradient id={gradIds[3]} cx="54%" cy="56%" r="54%">
              <motion.stop
                offset="0%"
                stopOpacity="0.60"
                animate={{ stopColor: palette.highlight }}
                transition={colorTransition}
              />
              <motion.stop
                offset="52%"
                stopOpacity="0.76"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="76%"
                stopOpacity="0.84"
                animate={{ stopColor: palette.primary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.primary }}
                transition={colorTransition}
              />
            </radialGradient>

            {/* Wash 5: Backlit ambient halo */}
            <radialGradient id={gradIds[4]} cx="50%" cy="50%" r="52%">
              <motion.stop
                offset="0%"
                stopOpacity="0.40"
                animate={{ stopColor: palette.tertiary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="62%"
                stopOpacity="0.58"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.tertiary }}
                transition={colorTransition}
              />
            </radialGradient>

            {/* Inner screen-blended backlit glow clouds */}
            <radialGradient id={gradIds[5]} cx="50%" cy="50%" r="50%">
              <motion.stop
                offset="0%"
                stopOpacity="0.58"
                animate={{ stopColor: palette.highlight }}
                transition={colorTransition}
              />
              <motion.stop
                offset="60%"
                stopOpacity="0.28"
                animate={{ stopColor: palette.primary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.primary }}
                transition={colorTransition}
              />
            </radialGradient>

            <radialGradient id={gradIds[6]} cx="50%" cy="50%" r="50%">
              <motion.stop
                offset="0%"
                stopOpacity="0.55"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="65%"
                stopOpacity="0.24"
                animate={{ stopColor: palette.tertiary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="100%"
                stopOpacity="0"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
            </radialGradient>
          </defs>

          {/* Backlit pigment clouds fanning wide behind the manuscript column */}
          <g filter={`url(#${filterId})`}>
            <path
              d="M75 265 C 20 120, 210 25, 405 80 C 540 120, 505 305, 405 405 C 295 510, 100 470, 75 265 Z"
              fill={`url(#${gradIds[0]})`}
            />
            <path
              d="M645 110 C 785 30, 1025 105, 1050 285 C 1070 450, 915 565, 745 505 C 600 455, 565 190, 645 110 Z"
              fill={`url(#${gradIds[1]})`}
            />
            <path
              d="M95 495 C 165 390, 380 410, 455 530 C 520 635, 415 765, 225 730 C 85 705, 40 580, 95 495 Z"
              fill={`url(#${gradIds[2]})`}
            />
            <path
              d="M625 480 C 750 400, 975 435, 1015 575 C 1045 695, 870 775, 705 730 C 570 695, 540 535, 625 480 Z"
              fill={`url(#${gradIds[3]})`}
            />
            <path
              d="M275 160 C 445 60, 730 75, 850 215 C 970 355, 915 600, 710 665 C 495 735, 230 630, 190 425 C 165 285, 190 210, 275 160 Z"
              fill={`url(#${gradIds[4]})`}
            />
          </g>

          {/* Luminous screen-blended inner glow layers */}
          <g
            filter={`url(#${glowFilterId})`}
            style={{ mixBlendMode: 'screen' }}
          >
            <ellipse cx="220" cy="250" rx="190" ry="165" fill={`url(#${gradIds[5]})`} />
            <ellipse cx="905" cy="315" rx="205" ry="185" fill={`url(#${gradIds[6]})`} />
            <ellipse cx="245" cy="590" rx="180" ry="155" fill={`url(#${gradIds[6]})`} />
            <ellipse cx="890" cy="605" rx="190" ry="160" fill={`url(#${gradIds[5]})`} />
          </g>

          {/* Self-drawing botanical ink linework unfurling from upper-left & lower-right corners */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Upper-left kalamansi stem & leaves */}
            <motion.path
              d="M205 235 C 165 205, 128 165, 88 108"
              stroke="#E8B53E"
              strokeOpacity="0.65"
              strokeWidth="1.6"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: prefersReduced ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M148 184 C 110 176, 86 150, 96 128 C 122 132, 146 158, 148 184 Z"
              stroke="#F6EFE2"
              strokeOpacity="0.5"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.2,
                ease: 'easeOut',
              }}
            />
            <motion.path
              d="M124 156 C 142 122, 174 110, 188 124 C 176 148, 148 162, 124 156 Z"
              stroke="#E8B53E"
              strokeOpacity="0.58"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.3,
                ease: 'easeOut',
              }}
            />

            {/* Lower-right kalamansi stem & leaves */}
            <motion.path
              d="M910 560 C 952 592, 992 634, 1034 694"
              stroke="#E8B53E"
              strokeOpacity="0.65"
              strokeWidth="1.6"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.85,
                delay: prefersReduced ? 0 : 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <motion.path
              d="M966 610 C 1006 616, 1030 644, 1018 666 C 992 662, 968 636, 966 610 Z"
              stroke="#F6EFE2"
              strokeOpacity="0.5"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.28,
                ease: 'easeOut',
              }}
            />
            <motion.path
              d="M992 642 C 974 674, 942 686, 926 672 C 940 646, 968 634, 992 642 Z"
              stroke="#E8B53E"
              strokeOpacity="0.58"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.36,
                ease: 'easeOut',
              }}
            />
          </g>

          {/* Orbiting ink flecks & pigment droplets */}
          <g filter={`url(#${splatterFilterId})`}>
            <motion.circle
              cx="116"
              cy="104"
              r="5.5"
              fillOpacity="0.65"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="74"
              cy="146"
              r="2.8"
              fillOpacity="0.72"
              animate={{ fill: palette.highlight }}
              transition={colorTransition}
            />
            <motion.circle
              cx="992"
              cy="198"
              r="5.2"
              fillOpacity="0.6"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="1024"
              cy="236"
              r="2.6"
              fillOpacity="0.65"
              animate={{ fill: palette.tertiary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="128"
              cy="634"
              r="4.5"
              fillOpacity="0.58"
              animate={{ fill: palette.highlight }}
              transition={colorTransition}
            />
            <motion.circle
              cx="162"
              cy="662"
              r="2.4"
              fillOpacity="0.68"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="1008"
              cy="624"
              r="4.8"
              fillOpacity="0.62"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="942"
              cy="698"
              r="2.8"
              fillOpacity="0.64"
              animate={{ fill: palette.highlight }}
              transition={colorTransition}
            />
          </g>
        </motion.svg>
      </motion.div>
    </div>
  )
}
