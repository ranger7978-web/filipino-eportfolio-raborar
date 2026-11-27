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

  const filterId = `watercolor-edge-${baseId}`
  const glowFilterId = `watercolor-glow-${baseId}`
  const splatterFilterId = `watercolor-splatter-${baseId}`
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
      className="pointer-events-none fixed inset-0 z-0 flex h-screen w-screen items-center justify-center overflow-visible"
    >
      <motion.div
        style={{ transformOrigin: 'center center' }}
        initial={prefersReduced ? false : { scale: 0.22, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
        }
        className="flex w-[142vw] max-w-[1100px] shrink-0 items-center justify-center overflow-visible"
      >
        <motion.svg
          viewBox="0 0 1120 840"
          className="h-auto w-full overflow-visible"
          style={{ transformOrigin: 'center center' }}
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [1, 1.022, 0.99, 1],
                  rotate: [0, 0.6, -0.4, 0],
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
            {/* userSpaceOnUse with generous bounds so turbulence & blur never hit a clip edge */}
            <filter
              id={filterId}
              filterUnits="userSpaceOnUse"
              x="-600"
              y="-600"
              width="2320"
              height="2040"
            >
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
              <feGaussianBlur in="displaced" stdDeviation="10" />
            </filter>

            <filter
              id={glowFilterId}
              filterUnits="userSpaceOnUse"
              x="-600"
              y="-600"
              width="2320"
              height="2040"
            >
              <feGaussianBlur stdDeviation="20" />
            </filter>

            <filter
              id={splatterFilterId}
              filterUnits="userSpaceOnUse"
              x="-600"
              y="-600"
              width="2320"
              height="2040"
            >
              <feGaussianBlur stdDeviation="0.7" />
            </filter>

            {/* Center-radiating washes overlapping behind the sheet center (560, 420) */}
            <radialGradient id={gradIds[0]} cx="54%" cy="54%" r="54%">
              <motion.stop
                offset="0%"
                stopOpacity="0.72"
                animate={{ stopColor: palette.highlight }}
                transition={colorTransition}
              />
              <motion.stop
                offset="44%"
                stopOpacity="0.84"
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
                stopOpacity="0.30"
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

            <radialGradient id={gradIds[1]} cx="44%" cy="54%" r="54%">
              <motion.stop
                offset="0%"
                stopOpacity="0.68"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="46%"
                stopOpacity="0.80"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="72%"
                stopOpacity="0.88"
                animate={{ stopColor: palette.secondary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="88%"
                stopOpacity="0.26"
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

            <radialGradient id={gradIds[2]} cx="54%" cy="44%" r="54%">
              <motion.stop
                offset="0%"
                stopOpacity="0.58"
                animate={{ stopColor: palette.tertiary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="52%"
                stopOpacity="0.74"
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

            <radialGradient id={gradIds[3]} cx="46%" cy="44%" r="54%">
              <motion.stop
                offset="0%"
                stopOpacity="0.64"
                animate={{ stopColor: palette.highlight }}
                transition={colorTransition}
              />
              <motion.stop
                offset="52%"
                stopOpacity="0.78"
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

            <radialGradient id={gradIds[4]} cx="50%" cy="50%" r="52%">
              <motion.stop
                offset="0%"
                stopOpacity="0.48"
                animate={{ stopColor: palette.tertiary }}
                transition={colorTransition}
              />
              <motion.stop
                offset="62%"
                stopOpacity="0.60"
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

            <radialGradient id={gradIds[5]} cx="50%" cy="50%" r="50%">
              <motion.stop
                offset="0%"
                stopOpacity="0.56"
                animate={{ stopColor: palette.highlight }}
                transition={colorTransition}
              />
              <motion.stop
                offset="60%"
                stopOpacity="0.26"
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
                stopOpacity="0.54"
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

          {/* Center-anchored washes blooming symmetrically out past top, bottom, left, right of sheet */}
          <g filter={`url(#${filterId})`}>
            {/* Center-upper-left primary plume */}
            <path
              d="M210 280 C 170 155, 325 70, 505 110 C 630 140, 625 320, 560 420 C 460 490, 240 430, 210 280 Z"
              fill={`url(#${gradIds[0]})`}
            />
            {/* Center-upper-right gold/ochre plume */}
            <path
              d="M520 140 C 660 65, 895 130, 915 290 C 930 430, 770 495, 580 450 C 480 415, 455 210, 520 140 Z"
              fill={`url(#${gradIds[1]})`}
            />
            {/* Center-lower-left mist plume */}
            <path
              d="M205 470 C 260 365, 465 370, 555 445 C 625 540, 525 745, 335 720 C 195 700, 155 565, 205 470 Z"
              fill={`url(#${gradIds[2]})`}
            />
            {/* Center-lower-right perimeter plume */}
            <path
              d="M545 435 C 685 375, 895 420, 920 565 C 940 695, 765 765, 600 715 C 485 675, 465 505, 545 435 Z"
              fill={`url(#${gradIds[3]})`}
            />
            {/* Central radiant corona behind paper */}
            <path
              d="M320 185 C 480 85, 710 105, 810 245 C 905 380, 845 605, 650 660 C 445 720, 265 600, 245 415 C 230 295, 260 225, 320 185 Z"
              fill={`url(#${gradIds[4]})`}
            />
          </g>

          {/* Luminous screen-blended inner glow layers centered behind paper */}
          <g
            filter={`url(#${glowFilterId})`}
            style={{ mixBlendMode: 'screen' }}
          >
            <ellipse cx="410" cy="300" rx="220" ry="185" fill={`url(#${gradIds[5]})`} />
            <ellipse cx="725" cy="335" rx="220" ry="190" fill={`url(#${gradIds[6]})`} />
            <ellipse cx="420" cy="545" rx="210" ry="175" fill={`url(#${gradIds[6]})`} />
            <ellipse cx="710" cy="555" rx="215" ry="175" fill={`url(#${gradIds[5]})`} />
          </g>

          {/* Self-drawing botanical ink linework unfurling outward from behind sheet corners */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Upper-left corner kalamansi sprig emerging from behind sheet */}
            <motion.path
              d="M360 295 C 300 250, 240 205, 190 155"
              stroke="#E8B53E"
              strokeOpacity="0.7"
              strokeWidth="1.6"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.85,
                delay: prefersReduced ? 0 : 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <motion.path
              d="M252 214 C 216 208, 196 184, 206 164 C 230 168, 250 190, 252 214 Z"
              stroke="#F6EFE2"
              strokeOpacity="0.54"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.25,
                ease: 'easeOut',
              }}
            />
            <motion.path
              d="M232 190 C 248 160, 276 150, 290 162 C 278 184, 254 196, 232 190 Z"
              stroke="#E8B53E"
              strokeOpacity="0.62"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.7,
                delay: prefersReduced ? 0 : 0.34,
                ease: 'easeOut',
              }}
            />

            {/* Lower-right corner kalamansi sprig emerging from behind sheet */}
            <motion.path
              d="M760 545 C 820 590, 880 635, 932 688"
              stroke="#E8B53E"
              strokeOpacity="0.7"
              strokeWidth="1.6"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.85,
                delay: prefersReduced ? 0 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <motion.path
              d="M866 626 C 902 632, 924 658, 912 678 C 888 674, 868 650, 866 626 Z"
              stroke="#F6EFE2"
              strokeOpacity="0.54"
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
              d="M888 654 C 872 684, 842 694, 828 680 C 840 656, 866 646, 888 654 Z"
              stroke="#E8B53E"
              strokeOpacity="0.62"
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
              cx="194"
              cy="142"
              r="5"
              fillOpacity="0.68"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="168"
              cy="180"
              r="2.6"
              fillOpacity="0.72"
              animate={{ fill: palette.highlight }}
              transition={colorTransition}
            />
            <motion.circle
              cx="902"
              cy="208"
              r="5"
              fillOpacity="0.62"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="932"
              cy="242"
              r="2.5"
              fillOpacity="0.65"
              animate={{ fill: palette.tertiary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="212"
              cy="632"
              r="4.5"
              fillOpacity="0.6"
              animate={{ fill: palette.highlight }}
              transition={colorTransition}
            />
            <motion.circle
              cx="242"
              cy="658"
              r="2.4"
              fillOpacity="0.68"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="922"
              cy="626"
              r="4.6"
              fillOpacity="0.64"
              animate={{ fill: palette.secondary }}
              transition={colorTransition}
            />
            <motion.circle
              cx="870"
              cy="696"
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
