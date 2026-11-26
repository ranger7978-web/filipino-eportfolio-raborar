import { useEffect, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

interface CountUpNumberProps {
  value: number
  duration?: number
}

export function CountUpNumber({ value, duration = 0.85 }: CountUpNumberProps) {
  const prefersReduced = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (prefersReduced) {
      return
    }

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(Math.round(latest))
      },
    })

    return () => controls.stop()
  }, [value, duration, prefersReduced])

  return <>{prefersReduced ? value : display}</>
}
