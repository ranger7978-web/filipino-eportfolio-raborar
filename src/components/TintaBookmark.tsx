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
          className="relative w-4 overflow-hidden bg-[#BE3A2C] shadow-[0_6px_16px_rgba(38,33,30,0.32)]"
        >
          {/* Subtle woven diamond stitching down the center */}
          <svg
            viewBox="0 0 16 200"
            preserveAspectRatio="none"
            className="h-full w-full opacity-70"
          >
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="200"
              stroke="#E8B53E"
              strokeWidth="1.05"
              strokeDasharray="3 4"
            />
          </svg>
        </motion.div>

        {/* Swallowtail ribbon notch + Crisp Mangga Ochre diamond tassel tip */}
        <svg viewBox="0 0 16 22" className="-mt-[1px] h-[22px] w-4 overflow-visible">
          <polygon points="0,0 16,0 16,11 8,5.5 0,11" fill="#BE3A2C" />
          <polygon
            points="8,8 13.5,14.5 8,21 2.5,14.5"
            fill="#E8B53E"
            stroke="#26211E"
            strokeWidth="0.8"
          />
          <polygon
            points="8,11 10.5,14.5 8,18 5.5,14.5"
            fill="#FAF4E8"
            fillOpacity="0.55"
          />
        </svg>
      </div>
    </div>
  )
}
