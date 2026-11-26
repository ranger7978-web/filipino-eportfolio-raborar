import { motion, useReducedMotion } from 'framer-motion'

interface AnimatedSignatureProps {
  variant?: 'dark' | 'light'
  className?: string
}

const SIGNATURE_STROKES = [
  {
    id: 'upper-name',
    d: 'M 7.0 159.5 C 12.8 152.1, 29.6 130.8, 41.5 115.2 C 53.4 99.8, 65.5 84.6, 78.5 66.5 C 91.5 48.4, 114.8 14.2, 119.5 6.5 C 124.2 -1.2, 114.1 12.3, 107.0 20.2 C 99.9 28.2, 83.4 42.3, 77.0 54.0 C 70.6 65.7, 69.3 82.8, 68.5 90.2 C 67.7 97.7, 68.5 97.6, 72.0 98.5 C 75.5 99.4, 85.5 95.8, 89.5 95.5 C 93.5 95.2, 96.0 94.5, 96.0 97.0 C 96.0 99.5, 94.2 105.8, 89.5 110.2 C 84.8 114.8, 73.4 120.3, 67.8 124.0 C 62.1 127.7, 56.4 132.1, 55.5 132.5 C 54.6 132.9, 60.2 128.5, 62.5 126.5 C 64.8 124.5, 67.9 119.0, 69.5 120.5 C 71.1 122.0, 70.6 132.0, 72.0 135.2 C 73.4 138.5, 74.8 140.5, 78.0 140.2 C 81.2 140.0, 87.8 135.5, 91.0 133.5 C 94.2 131.5, 95.6 127.8, 97.0 128.0 C 98.4 128.2, 97.6 133.9, 99.5 135.0 C 101.4 136.1, 105.8 135.4, 108.5 134.5 C 111.2 133.6, 114.4 128.4, 116.0 129.5 C 117.6 130.6, 114.8 139.8, 118.0 141.0 C 121.2 142.2, 128.3 138.8, 135.2 137.0 C 142.2 135.2, 158.5 130.0, 159.5 130.0 C 160.5 130.0, 144.9 134.8, 141.0 137.0 C 137.1 139.2, 134.9 142.1, 136.0 143.5 C 137.1 144.9, 143.7 146.6, 147.8 145.2 C 151.8 143.9, 158.0 135.8, 160.2 135.5 C 162.5 135.2, 159.7 142.8, 161.5 143.5 C 163.3 144.2, 168.2 141.3, 171.0 140.0 C 173.8 138.7, 175.4 135.2, 178.0 135.5 C 180.6 135.8, 183.1 139.8, 186.5 141.5 C 189.9 143.2, 196.5 144.8, 198.5 145.5',
    delay: 0,
    duration: 0.62,
  },
  {
    id: 'upper-crossbar',
    d: 'M 33.5 133.5 C 38.6 132.2, 53.7 127.3, 64.0 125.5 C 74.3 123.7, 84.4 122.4, 95.2 122.5 C 106.1 122.6, 117.1 123.8, 129.0 126.0 C 140.9 128.2, 152.5 131.8, 166.5 135.5 C 180.5 139.2, 205.2 145.9, 213.0 148.0',
    delay: 0.56,
    duration: 0.28,
  },
  {
    id: 'lower-flourish',
    d: 'M 46.0 179.5 C 42.0 183.3, 28.2 195.8, 22.0 202.5 C 15.8 209.2, 4.2 223.2, 8.5 219.5 C 12.8 215.8, 31.4 197.8, 47.8 180.2 C 64.1 162.7, 87.5 132.5, 106.5 114.0 C 125.5 95.5, 144.4 81.7, 161.5 69.0 C 178.6 56.3, 208.8 37.4, 209.0 38.0 C 209.2 38.6, 181.3 58.8, 162.8 72.8 C 144.2 86.7, 118.6 103.5, 97.8 121.5 C 76.9 139.5, 52.5 164.8, 37.8 181.0 C 23.0 197.2, 7.4 216.8, 9.5 218.5 C 11.6 220.2, 36.6 200.4, 50.2 191.5 C 63.9 182.6, 81.5 171.5, 91.5 165.2 C 101.5 159.0, 111.8 152.6, 110.5 154.0 C 109.2 155.4, 91.9 166.5, 84.0 173.5 C 76.1 180.5, 65.2 192.1, 63.0 196.0 C 60.8 199.9, 66.5 198.7, 71.0 197.0 C 75.5 195.3, 85.4 188.9, 90.2 186.0 C 95.1 183.1, 99.0 178.7, 100.0 179.5 C 101.0 180.3, 95.1 188.8, 96.0 191.0 C 96.9 193.2, 101.6 193.2, 105.2 193.0 C 108.9 192.8, 114.0 189.7, 118.0 189.5 C 122.0 189.3, 126.6 191.1, 129.5 192.0 C 132.4 192.9, 130.2 194.2, 135.5 195.0 C 140.8 195.8, 157.2 196.2, 161.5 196.5',
    delay: 0.78,
    duration: 0.6,
  },
  {
    id: 'lower-crossbar',
    d: 'M 8.5 201.5 C 15.2 200.5, 34.3 197.1, 49.0 195.5 C 63.7 193.9, 81.5 192.8, 96.5 192.0 C 111.5 191.2, 128.0 191.2, 139.0 191.0 C 150.0 190.8, 156.9 189.9, 162.8 191.0 C 168.6 192.1, 172.1 196.4, 174.0 197.5',
    delay: 1.32,
    duration: 0.28,
  },
] as const

export function AnimatedSignature({
  variant = 'dark',
  className = 'h-32 w-32',
}: AnimatedSignatureProps) {
  const prefersReduced = useReducedMotion()
  const strokeColor = variant === 'light' ? '#FAF4E8' : '#26211E'

  return (
    <motion.svg
      aria-label="Lagda ni Gian Franco P. Raborar"
      role="img"
      viewBox="0 -4 220 232"
      fill="none"
      initial={prefersReduced ? false : { opacity: 0.88 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.35, delay: 1.55, ease: 'easeOut' }}
      className={className}
    >
      {SIGNATURE_STROKES.map((stroke) => (
        <motion.path
          key={stroke.id}
          d={stroke.d}
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={prefersReduced ? false : { pathLength: 0, opacity: 0.85 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{
            pathLength: {
              duration: prefersReduced ? 0 : stroke.duration,
              delay: prefersReduced ? 0 : stroke.delay,
              ease: [0.22, 1, 0.36, 1],
            },
            opacity: {
              duration: prefersReduced ? 0 : 0.25,
              delay: prefersReduced ? 0 : stroke.delay + stroke.duration,
            },
          }}
        />
      ))}
    </motion.svg>
  )
}
