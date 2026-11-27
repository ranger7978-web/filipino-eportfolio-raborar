import { motion, useReducedMotion } from 'framer-motion'

interface LetterpressHeadingProps {
  id: string
  numeral: string
  baybayin: string
  title: string
  numeralClassName?: string
  baybayinClassName?: string
  titleClassName?: string
}

export function LetterpressHeading({
  id,
  numeral,
  baybayin,
  title,
  numeralClassName = 'text-[#BE3A2C]',
  baybayinClassName = 'text-[#165344]',
  titleClassName = 'text-[#26211E]',
}: LetterpressHeadingProps) {
  const prefersReduced = useReducedMotion()

  return (
    <div>
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="flex items-baseline gap-3"
      >
        <span
          aria-hidden="true"
          className={`font-display text-4xl font-bold italic sm:text-5xl ${numeralClassName}`}
        >
          {numeral}
        </span>
        <span
          lang="tl"
          aria-hidden="true"
          className={`font-baybayin text-xl tracking-[0.2em] ${baybayinClassName}`}
        >
          {baybayin}
        </span>
      </motion.div>

      <div className="mt-3 overflow-hidden">
        <motion.h2
          id={id}
          initial={prefersReduced ? false : { y: '100%' }}
          whileInView={{ y: '0%' }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`font-display text-3xl leading-tight font-bold sm:text-4xl ${titleClassName}`}
        >
          {title}
        </motion.h2>
      </div>
    </div>
  )
}
