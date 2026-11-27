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
      className="pointer-events-none fixed inset-x-0 top-16 bottom-12 z-0 flex items-center justify-center overflow-hidden sm:top-20 sm:bottom-8"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.72 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
        }
        className="flex w-[128vw] max-w-[980px] shrink-0 items-center justify-center"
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

          {/* Backlit pigment clouds fanning wide behind the Gallery-Fit sheet */}
          <g filter={`url(#${filterId})`}>
            <path
              d="M95 275 C 40 140, 220 55, 405 105 C 535 140, 505 315, 405 410 C 295 510, 115 470, 95 275 Z"
              fill={`url(#${gradIds[0]})`}
            />
            <path
              d="M645 125 C 780 50, 1005 120, 1030 290 C 1050 450, 905 560, 740 500 C 600 455, 570 205, 645 125 Z"
              fill={`url(#${gradIds[1]})`}
            />
            <path
              d="M115 495 C 180 395, 385 415, 455 530 C 515 630, 415 750, 235 715 C 100 690, 60 575, 115 495 Z"
              fill={`url(#${gradIds[2]})`}
            />
            <path
              d="M625 480 C 745 405, 955 435, 995 570 C 1025 685, 860 760, 700 720 C 570 685, 545 535, 625 480 Z"
              fill={`url(#${gradIds[3]})`}
            />
            <path
              d="M275 170 C 445 75, 725 90, 845 225 C 960 360, 905 590, 705 655 C 495 720, 235 620, 195 420 C 170 290, 195 215, 275 170 Z"
              fill={`url(#${gradIds[4]})`}
            />
          </g>

          {/* Luminous screen-blended inner glow layers */}
          <g
            filter={`url(#${glowFilterId})`}
            style={{ mixBlendMode: 'screen' }}
          >
            <ellipse cx="235" cy="260" rx="185" ry="160" fill={`url(#${gradIds[5]})`} />
            <ellipse cx="890" cy="315" rx="195" ry="175" fill={`url(#${gradIds[6]})`} />
            <ellipse cx="255" cy="580" rx="175" ry="150" fill={`url(#${gradIds[6]})`} />
            <ellipse cx="875" cy="595" rx="185" ry="155" fill={`url(#${gradIds[5]})`} />
          </g>

          {/* Self-drawing botanical ink linework tucked safely inside sheet corner stage (never reaching header) */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Upper-left sheet corner kalamansi sprig */}
            <motion.path
              d="M250 265 C 215 235, 182 200, 148 158"
              stroke="#E8B53E"
              strokeOpacity="0.68"
              strokeWidth="1.6"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: prefersReduced ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M198 220 C 162 214, 142 190, 152 170 C 176 174, 196 196, 198 220 Z"
              stroke="#F6EFE2"
              strokeOpacity="0.52"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.18,
                ease: 'easeOut',
              }}
            />
            <motion.path
              d="M178 196 C 194 166, 222 156, 236 168 C 224 190, 200 202, 178 196 Z"
              stroke="#E8B53E"
              strokeOpacity="0.6"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.28,
                ease: 'easeOut',
              }}
            />

            {/* Lower-right sheet corner kalamansi sprig */}
            <motion.path
              d="M865 545 C 902 575, 938 612, 974 658"
              stroke="#E8B53E"
              strokeOpacity="0.68"
              strokeWidth="1.6"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.85,
                delay: prefersReduced ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <motion.path
              d="M916 590 C 952 596, 974 622, 962 642 C 938 638, 918 614, 916 590 Z"
              stroke="#F6EFE2"
              strokeOpacity="0.52"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.24,
                ease: 'easeOut',
              }}
            />
            <motion.path
              d="M938 618 C 922 648, 892 658, 878 644 C 890 620, 916 610, 938 618 Z"
              stroke="#E8B53E"
              strokeOpacity="0.6"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.32,
                ease: 'easeOut',
              }}
            />
          </g>

          {/* Orbiting ink flecks & pigment droplets */}
          <g filter={`url(#${splatterFilterId})`}>
            <motion.circle
              cx="148"
              cy="144"
              r="5"
              fillOpacity="0.68"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="120"
              cy="182"
              r="2.6"
              fillOpacity="0.72"
              animate={{ fill: palette.highlight }}
              transition={colorTransition}
            />
            <motion.circle
              cx="942"
              cy="208"
              r="5"
              fillOpacity="0.62"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="972"
              cy="242"
              r="2.5"
              fillOpacity="0.65"
              animate={{ fill: palette.tertiary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="162"
              cy="610"
              r="4.5"
              fillOpacity="0.6"
              animate={{ fill: palette.highlight }}
              transition={colorTransition}
            />
            <motion.circle
              cx="192"
              cy="636"
              r="2.4"
              fillOpacity="0.68"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="962"
              cy="606"
              r="4.6"
              fillOpacity="0.64"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="910"
              cy="672"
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
