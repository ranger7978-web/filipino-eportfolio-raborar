import { motion, useReducedMotion } from 'framer-motion'
import { RUBRIC_CRITERIA } from '../data/outputs'

export function PagtatayaSection() {
  const prefersReduced = useReducedMotion()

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
          <div>
            <div className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className="font-display text-4xl font-bold italic text-[#165344] sm:text-5xl"
              >
                III
              </span>
              <span
                lang="tl"
                aria-hidden="true"
                className="font-baybayin text-xl tracking-[0.2em] text-[#BE3A2C]"
              >
                ᜉᜄ᜔ᜆᜆᜌ
              </span>
            </div>

            <h2
              id="heading-pagtataya"
              className="font-display mt-3 text-3xl leading-tight font-bold text-[#26211E] sm:text-4xl"
            >
              Bahagi III — Tseklist at Sariling Pagtataya
            </h2>
          </div>

          <p className="font-sans text-xs leading-relaxed font-medium tracking-wide text-[#655A50] md:text-right">
            <strong className="text-[#165344]">4</strong> – Napakahusay ·{' '}
            <strong className="text-[#26211E]">3</strong> – Mahusay ·{' '}
            <strong className="text-[#26211E]">2</strong> – Katamtaman ·{' '}
            <strong className="text-[#26211E]">1</strong> – Nangangailangan ng Pag-unlad
          </p>
        </div>

        {/* Typographic Assessment Ledger (Unboxed, Hairline Rules, Oversized Serif Scores) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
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
              {RUBRIC_CRITERIA.map((criterion) => (
                <tr key={criterion.id} className="align-baseline">
                  <td className="font-display py-6 pr-3 text-xl font-medium italic text-[#655A50]">
                    0{criterion.id}
                  </td>
                  <th scope="row" className="py-6 pr-4 font-normal">
                    <span className="font-display block text-lg font-bold text-[#26211E] sm:text-xl">
                      {criterion.title}
                    </span>
                    <span className="font-serif prose-filipino mt-1.5 block max-w-[65ch] text-[16px] leading-[1.7] text-[#655A50]">
                      {criterion.description}
                    </span>
                  </th>
                  <td className="font-display py-6 text-right text-2xl font-bold whitespace-nowrap text-[#165344] sm:text-3xl">
                    {criterion.score}
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr className="border-t-2 border-b-2 border-[#165344]">
                <td colSpan={3} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <span className="font-display text-xl font-bold text-[#165344] sm:text-2xl">
                      Kabuuang Sariling Pagtataya: 20 / 20 — Napakahusay
                    </span>
                    <span className="font-sans text-xs font-bold tracking-[0.16em] text-[#BE3A2C] uppercase">
                      Katumbas: 100%
                    </span>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
