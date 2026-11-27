import { motion, useReducedMotion } from 'framer-motion'
import type { OutputStatus } from '../data/outputs'

interface ScoreStampProps {
  score?: string
  status: OutputStatus
  statusLabel: string
  index: number
}

export function ScoreStamp({ score, status, statusLabel, index }: ScoreStampProps) {
  const prefersReduced = useReducedMotion()
  const tilt = index % 2 === 0 ? -2 : 1.5

  const toneClasses =
    status === 'checked'
      ? 'border-[#BE3A2C]/80 text-[#BE3A2C]'
      : 'border-[#165344]/80 text-[#165344]'

  return (
    <motion.span
      initial={prefersReduced ? false : { scale: 1.12, opacity: 0.7 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        type: 'spring',
        stiffness: 360,
        damping: 24,
      }}
      style={{ rotate: `${tilt}deg` }}
      className={`literary-stamp inline-flex items-center px-2.5 py-0.5 font-sans text-[11px] font-bold tracking-[0.12em] uppercase ${toneClasses}`}
    >
      {score ?? statusLabel}
    </motion.span>
  )
}
