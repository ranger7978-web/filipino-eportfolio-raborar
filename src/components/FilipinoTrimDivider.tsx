import { motion, useReducedMotion } from 'framer-motion'

interface FilipinoTrimDividerProps {
  className?: string
  tone?: 'light' | 'dark'
}

export function FilipinoTrimDivider({
  className = '',
  tone = 'light',
}: FilipinoTrimDividerProps) {
  const prefersReduced = useReducedMotion()

  const lineInk = tone === 'dark' ? '#FAF4E8' : '#26211E'
  const scrollStroke = tone === 'dark' ? '#E8B53E' : '#165344'
  const diamondPrimary = tone === 'dark' ? '#E8B53E' : '#BE3A2C'
  const diamondSecondary = tone === 'dark' ? '#FAF4E8' : '#E8B53E'
  const innerStroke = tone === 'dark' ? '#6E231C' : '#26211E'

  const diamonds = [260, 330, 400, 470, 540]

  return (
    <div
      aria-hidden="true"
      className={`mx-auto w-full max-w-3xl select-none ${className}`}
    >
      <svg
        viewBox="0 0 800 44"
        fill="none"
        className="h-auto w-full overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Delicate horizontal literary rule */}
        <motion.line
          x1="24"
          y1="22"
          x2="776"
          y2="22"
          stroke={lineInk}
          strokeOpacity="0.28"
          strokeWidth="1"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />

        {/* Left filigree scroll */}
        <motion.path
          d="M52 22 C 74 10, 102 10, 114 20 C 122 27, 110 34, 98 29 C 90 25, 95 17, 106 19 M 114 22 L 220 22"
          stroke={scrollStroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        />

        {/* Right mirrored filigree scroll */}
        <motion.path
          d="M748 22 C 726 10, 698 10, 686 20 C 678 27, 690 34, 702 29 C 710 25, 705 17, 694 19 M 686 22 L 580 22"
          stroke={scrollStroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        />

        {/* Central diamond chain */}
        {diamonds.map((cx, idx) => {
          const isCenter = cx === 400
          const size = isCenter ? 12 : 8.5
          const fill = idx % 2 === 0 ? diamondPrimary : diamondSecondary
          return (
            <motion.g
              key={cx}
              initial={prefersReduced ? false : { scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.35,
                delay: prefersReduced ? 0 : 0.12 + idx * 0.04,
                type: 'spring',
                stiffness: 320,
                damping: 22,
              }}
              style={{ transformOrigin: `${cx}px 22px` }}
            >
              <polygon
                points={`${cx},${22 - size} ${cx + size * 1.25},22 ${cx},${22 + size} ${cx - size * 1.25},22`}
                fill={fill}
                stroke={innerStroke}
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              {isCenter && (
                <circle cx={cx} cy={22} r="2.5" fill={innerStroke} />
              )}
            </motion.g>
          )
        })}
      </svg>
    </div>
  )
}
