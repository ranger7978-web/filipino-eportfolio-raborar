import { motion, useReducedMotion } from 'framer-motion'
import { ARCHIVE_COUNTS } from '../data/outputs'
import { CountUpNumber } from './CountUpNumber'
import { RotatingArchivalSeal } from './RotatingArchivalSeal'

export function HeroMasthead() {
  const prefersReduced = useReducedMotion()

  return (
    <header className="dark-band relative w-full bg-[#165344] text-[#FBF6EC]">
      <div className="mx-auto max-w-6xl px-5 pt-7 pb-20 sm:px-8 sm:pt-10 sm:pb-24">
        {/* Top Masthead Hairline Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8B53E]/40 pb-3.5 font-sans text-[11px] font-semibold tracking-[0.18em] text-[#FBF6EC]/85 uppercase sm:text-xs">
          <span>Bicol Regional Science High School</span>
          <span>Ikalawang Termino · T.P. 2026–2027</span>
        </div>

        {/* Asymmetric 12-Column Broadsheet Grid */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Typography & Metadata */}
          <div className="lg:col-span-7">
            <motion.p
              lang="tl"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-baybayin text-2xl tracking-[0.2em] text-[#E8B53E]"
            >
              ᜃᜆᜒᜉᜓᜈᜈ᜔
            </motion.p>

            <motion.h1
              id="main-heading"
              tabIndex={-1}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-4 text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.02] font-bold tracking-[-0.02em] text-[#FBF6EC]"
            >
              Katipunan ng mga{' '}
              <em className="font-semibold italic text-[#E8B53E]">
                Akademikong Sulatin
              </em>
            </motion.h1>

            {/* Kundiman Accent Hairline Flourish */}
            <div className="mt-6 flex items-center gap-3" aria-hidden="true">
              <span className="h-[2px] w-14 bg-[#D44738]" />
              <span className="h-2 w-2 rotate-45 bg-[#E8B53E]" />
              <span className="h-[1px] flex-1 bg-[#E8B53E]/30" />
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif prose-filipino mt-6 max-w-[54ch] text-[19px] leading-[1.7] text-[#FBF6EC]/85"
            >
              Opisyal na katipunan ng dalawampu’t apat na akademikong sulatin,
              sanaysay, pagsusulit, at pagninilay sa{' '}
              <em className="text-[#FBF6EC]">Filipino sa Piling Larang (Akademik)</em>.
            </motion.p>

            {/* Clean Typographic Metadata Strip Separated by 1px Vertical Hairlines */}
            <motion.dl
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 gap-5 border-t border-[#E8B53E]/35 pt-6 sm:grid-cols-3 sm:gap-0"
            >
              <div className="sm:pr-5">
                <dt className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#E8B53E] uppercase">
                  May-akda
                </dt>
                <dd className="mt-1.5 flex items-center gap-3">
                  <img
                    src={`${import.meta.env.BASE_URL}art/author-portrait.jpg`}
                    alt="Larawan ng may-akda na si Gian Franco P. Raborar suot ang Barong Tagalog"
                    width={1792}
                    height={2400}
                    className="h-11 w-11 shrink-0 rounded-full border border-[#E8B53E] bg-[#F8E9D4] object-cover object-top"
                  />
                  <div>
                    <span className="font-display block text-base leading-tight font-semibold text-[#FBF6EC]">
                      Gian Franco P. Raborar
                    </span>
                    <span className="font-sans mt-0.5 block text-xs text-[#FBF6EC]/75">
                      Baitang 12–Patient, STEM
                    </span>
                  </div>
                </dd>
              </div>

              <div className="sm:border-l sm:border-[#E8B53E]/30 sm:px-5">
                <dt className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#E8B53E] uppercase">
                  Tagapagturo
                </dt>
                <dd className="font-display mt-1 text-base font-semibold text-[#FBF6EC]">
                  G. Jose Martin P. Bongao
                </dd>
                <dd className="font-sans mt-0.5 text-xs text-[#FBF6EC]/75">
                  Filipino sa Piling Larang
                </dd>
              </div>

              <div className="sm:border-l sm:border-[#E8B53E]/30 sm:pl-5">
                <dt className="font-sans text-[11px] font-semibold tracking-[0.14em] text-[#E8B53E] uppercase">
                  Tala ng Arkibo
                </dt>
                <dd className="font-display mt-1 text-base font-semibold text-[#FBF6EC]">
                  <CountUpNumber value={ARCHIVE_COUNTS.total} /> Output
                </dd>
                <dd className="font-sans mt-0.5 text-xs text-[#FBF6EC]/80">
                  <CountUpNumber value={ARCHIVE_COUNTS.checked} /> Nasuri ·{' '}
                  <CountUpNumber value={ARCHIVE_COUNTS.submitted} /> Naipasa
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Right 5 Columns: Unboxed Blended Editorial Art Plate */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            {/* Delicate thin ochre filigree arch behind the illustration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-t-full border border-[#E8B53E]/30"
            />
            <img
              src={`${import.meta.env.BASE_URL}art/hero-katipunan.jpg`}
              alt="Ilustrasyong Filipiniana ng nakataling bungkos ng manuskrito, tinta, pluma, mga dahon at bunga ng kalamansi, at bulaklak ng sampaguita"
              width={1792}
              height={2400}
              fetchPriority="high"
              className="art-mask-hero relative z-10 h-auto w-full max-w-[360px] object-contain sm:max-w-[410px]"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll-Linked Rotating Circular Archival Seal: tucked cleanly inside mobile Hero margin, overlapping Emerald -> Cream seam on desktop */}
      <div className="pointer-events-none absolute right-4 bottom-4 z-30 md:right-12 md:-bottom-16">
        <RotatingArchivalSeal />
      </div>
    </header>
  )
}
