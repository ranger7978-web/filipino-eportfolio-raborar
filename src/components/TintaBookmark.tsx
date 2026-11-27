import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

export function TintaBookmark() {
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  const ribbonHeight = useTransform(
    prefersReduced ? scrollYProgress : smoothProgress,
    [0, 1],
    [48, 180],
  )

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-5 z-40 hidden select-none lg:block"
    >
      <div className="flex flex-col items-center">
        {/* Woven Kundiman Red silk ribbon */}
        <motion.div
          style={{ height: ribbonHeight }}
          className="relative w-3.5 overflow-hidden bg-[#BE3A2C] shadow-[0_4px_12px_rgba(38,33,30,0.28)]"
        >
          {/* Subtle woven diamond stitching down the center */}
          <svg
            viewBox="0 0 14 200"
            preserveAspectRatio="none"
            className="h-full w-full opacity-55"
          >
            <line
              x1="7"
              y1="0"
              x2="7"
              y2="200"
              stroke="#E8B53E"
              strokeWidth="0.9"
              strokeDasharray="3 4"
            />
          </svg>
        </motion.div>

        {/* Swallowtail ribbon notch + Mangga Ochre diamond tassel tip */}
        <svg viewBox="0 0 14 18" className="-mt-[1px] h-[18px] w-3.5">
          <polygon points="0,0 14,0 14,10 7,5 0,10" fill="#BE3A2C" />
          <polygon
            points="7,8 11,13 7,18 3,13"
            fill="#E8B53E"
            stroke="#26211E"
            strokeWidth="0.6"
          />
        </svg>
      </div>
    </div>
  )
}
