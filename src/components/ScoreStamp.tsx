import { motion, useReducedMotion } from 'framer-motion'
import type { OutputStatus } from '../data/outputs'

interface ScoreStampProps {
  score?: string
  status: OutputStatus
  statusLabel: string
  index: number
  variant?: 'paper' | 'dark-stage'
}

export function ScoreStamp({
  score,
  status,
  statusLabel,
  index,
  variant = 'paper',
}: ScoreStampProps) {
  const prefersReduced = useReducedMotion()
  const tilt = variant === 'dark-stage' ? -3 : index % 2 === 0 ? -2 : 1.5

  const toneClasses =
    variant === 'dark-stage'
      ? status === 'checked'
        ? 'border-[#F06A5A]/85 text-[#F06A5A] bg-transparent font-mono'
        : 'border-[#E8B53E]/85 text-[#E8B53E] bg-transparent font-mono'
      : status === 'checked'
        ? 'border-[#BE3A2C]/80 text-[#BE3A2C] font-sans'
        : 'border-[#165344]/80 text-[#165344] font-sans'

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
      className={`literary-stamp inline-flex items-center px-2.5 py-0.5 text-[11px] font-bold tracking-[0.12em] uppercase ${toneClasses}`}
    >
      {score ?? statusLabel}
    </motion.span>
  )
}
