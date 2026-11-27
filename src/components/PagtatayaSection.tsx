import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { RUBRIC_CRITERIA } from '../data/outputs'
import { LetterpressHeading } from './LetterpressHeading'

export function PagtatayaSection() {
  const prefersReduced = useReducedMotion()
  const sealPathId = useId()

  return (
    <section
      id="pagtataya"
      tabIndex={-1}
      aria-labelledby="heading-pagtataya"
      className="w-full bg-[#E3EAE0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#26211E]/20 pb-8 md:flex-row md:items-end">
          <LetterpressHeading
            id="heading-pagtataya"
            numeral="III"
            baybayin="ᜉᜄ᜔ᜆᜆᜌ"
            title="Bahagi III — Tseklist at Sariling Pagtataya"
            numeralClassName="text-[#165344]"
            baybayinClassName="text-[#BE3A2C]"
          />

          <p className="font-sans text-xs leading-relaxed font-medium tracking-wide text-[#655A50] md:text-right">
            <strong className="text-[#165344]">4</strong> – Napakahusay ·{' '}
            <strong className="text-[#26211E]">3</strong> – Mahusay ·{' '}
            <strong className="text-[#26211E]">2</strong> – Katamtaman ·{' '}
            <strong className="text-[#26211E]">1</strong> – Nangangailangan ng Pag-unlad
          </p>
        </div>

        {/* Typographic Assessment Ledger */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Tseklist at sariling pagtataya ng katipunan batay sa apat na puntong iskala
            </caption>
            <thead>
              <tr className="border-b border-[#26211E]/25 font-sans text-[11px] font-bold tracking-[0.14em] text-[#655A50] uppercase">
                <th scope="col" className="w-12 py-4 pr-3 sm:w-16">
                  Blg.
                </th>
                <th scope="col" className="py-4 pr-4">
                  Pamantayan at Katibayan ng Pagkatuto
                </th>
                <th scope="col" className="w-24 py-4 text-right sm:w-32">
                  Marka
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#26211E]/15">
              {RUBRIC_CRITERIA.map((criterion, idx) => (
                <tr key={criterion.id} className="align-baseline">
                  <td className="font-display py-6 pr-3 text-xl font-medium italic text-[#655A50] tabular-nums">
                    {String(criterion.id).padStart(2, '0')}
                  </td>
                  <th scope="row" className="py-6 pr-4 font-normal">
                    <span className="font-display block text-lg font-bold text-[#26211E] sm:text-xl">
                      {criterion.title}
                    </span>
                    <span className="font-serif prose-filipino mt-1.5 block max-w-[65ch] text-[16px] leading-[1.7] text-[#655A50]">
                      {criterion.description}
                    </span>
                    {/* Hand-brushed watercolor stroke progress bar */}
                    <span
                      aria-hidden="true"
                      className="mt-3.5 block h-[3px] w-full max-w-[320px] overflow-hidden rounded-full bg-[#165344]/12"
                    >
                      <motion.span
                        initial={prefersReduced ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{
                          duration: prefersReduced ? 0 : 0.72,
                          delay: prefersReduced ? 0 : 0.06 * idx,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          background:
                            'linear-gradient(90deg, #1E6F5C 0%, #1E6F5C 60%, #E8B53E 100%)',
                        }}
                        className="block h-full w-full origin-left rounded-full"
                      />
                    </span>
                  </th>
                  <td className="font-display py-6 text-right text-2xl font-bold whitespace-nowrap text-[#165344] tabular-nums sm:text-3xl">
                    {criterion.score}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Balanced Horizontal Summary Card with Rich Kundiman Selyo & Ink Ripple */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-b border-[#1E6F5C]/25 py-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xl font-bold text-[#165344] sm:text-2xl">
                Kabuuang Sariling Pagtataya: 20 / 20 — Napakahusay
              </p>
              <p className="font-sans mt-1.5 text-xs font-bold tracking-[0.16em] text-[#BE3A2C] uppercase">
                Katumbas: 100%
              </p>
            </div>

            {/* Animated Selyo Archival Stamp + Single Concentric Ink Ripple */}
            <div className="relative shrink-0 self-end sm:self-center">
              {!prefersReduced && (
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.74, opacity: 0.58 }}
                  whileInView={{ scale: 1.44, opacity: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.85, delay: 0.14, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#BE3A2C]"
                />
              )}

              <motion.div
                aria-hidden="true"
                initial={
                  prefersReduced
                    ? { opacity: 0.9, scale: 1, rotate: -6 }
                    : { opacity: 0, scale: 1.3, rotate: -14 }
                }
                whileInView={{ opacity: 0.9, scale: 1, rotate: -6 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="relative z-10 text-[#BE3A2C]"
              >
                <svg viewBox="0 0 120 120" className="h-20 w-20 sm:h-24 sm:w-24">
                  <defs>
                    <path
                      id={sealPathId}
                      d="M 60, 60 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                    />
                  </defs>
                  {/* Soft archival ink wash tint inside stamp */}
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="#BE3A2C"
                    fillOpacity="0.06"
                  />
                  {/* Heavy outer double ring */}
                  <circle
                    cx="60"
                    cy="60"
                    r="55"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  {/* Inner dashed archival seal border */}
                  <circle
                    cx="60"
                    cy="60"
                    r="31"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeDasharray="2.5 2"
                  />
                  {/* Stamp ink texture micro-speckles */}
                  <circle cx="26" cy="40" r="0.9" fill="currentColor" fillOpacity="0.55" />
                  <circle cx="94" cy="78" r="0.8" fill="currentColor" fillOpacity="0.5" />
                  <circle cx="42" cy="96" r="0.7" fill="currentColor" fillOpacity="0.45" />
                  <text
                    fill="currentColor"
                    fontSize="7.4"
                    fontWeight="800"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    letterSpacing="1.6"
                  >
                    <textPath href={`#${sealPathId}`} startOffset="0%">
                      PINAGTIBAY · IKALAWANG TERMINO · 20/20 ·
                    </textPath>
                  </text>
                  <text
                    x="60"
                    y="65.5"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="16.5"
                    fontWeight="800"
                    fontFamily="Fraunces, serif"
                  >
                    20/20
                  </text>
                </svg>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
