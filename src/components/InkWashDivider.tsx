import { motion, useReducedMotion } from 'framer-motion'

interface InkWashDividerProps {
  fromColor: string
  toColor: string
  className?: string
}

export function InkWashDivider({
  fromColor,
  toColor,
  className = '',
}: InkWashDividerProps) {
  const prefersReduced = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: fromColor }}
      className={`relative -mt-px -mb-px h-12 w-full overflow-hidden sm:h-16 ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        {/* Translucent drifting upper watercolor wash */}
        <motion.path
          d="M-60 40 C 180 12, 420 56, 720 34 C 1020 12, 1240 52, 1500 28 L 1500 72 L -60 72 Z"
          fill={toColor}
          fillOpacity="0.45"
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [-16, 16, -16],
                  y: [0, -2.5, 0],
                }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  duration: 12,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        />

        {/* Secondary counter-drifting wash */}
        <motion.path
          d="M-60 48 C 240 24, 520 60, 820 36 C 1100 16, 1300 48, 1500 38 L 1500 72 L -60 72 Z"
          fill={toColor}
          fillOpacity="0.72"
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [14, -14, 14],
                  y: [0, 2, 0],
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
        />

        {/* Solid foreground wave into next band */}
        <path
          d="M0 50 C 260 28, 560 64, 880 42 C 1160 22, 1320 50, 1440 42 L 1440 72 L 0 72 Z"
          fill={toColor}
        />
      </svg>
    </div>
  )
}
