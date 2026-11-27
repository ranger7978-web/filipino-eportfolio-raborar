import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { AnimatedSignature } from './AnimatedSignature'
import { LetterpressHeading } from './LetterpressHeading'
import { ParallaxMarginArt } from './ParallaxMarginArt'

function IlluminatedDropCap({ letter }: { letter: string }) {
  const prefersReduced = useReducedMotion()

  return (
    <span className="relative float-left mt-1.5 mr-3.5 mb-1 inline-flex h-[72px] w-[72px] shrink-0 items-center justify-center select-none">
      {/* Hand-drawn emerald & ochre illuminated manuscript frame */}
      <svg
        aria-hidden="true"
        viewBox="0 0 72 72"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <motion.rect
          x="3"
          y="3"
          width="66"
          height="66"
          stroke="#1E6F5C"
          strokeWidth="1.5"
          strokeOpacity="0.85"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: prefersReduced ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.rect
          x="8"
          y="8"
          width="56"
          height="56"
          stroke="#E8B53E"
          strokeWidth="1.15"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{
            duration: prefersReduced ? 0 : 0.75,
            delay: prefersReduced ? 0 : 0.15,
            ease: 'easeOut',
          }}
        />
        <motion.path
          d="M3 14 Q 14 14, 14 3 M58 3 Q 58 14, 69 14 M3 58 Q 14 58, 14 69 M58 69 Q 58 58, 69 58"
          stroke="#1E6F5C"
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{
            duration: prefersReduced ? 0 : 0.6,
            delay: prefersReduced ? 0 : 0.3,
            ease: 'easeOut',
          }}
        />
      </svg>

      <span className="font-display relative z-10 text-[3.15rem] leading-none font-bold text-[#BE3A2C]">
        {letter}
      </span>
    </span>
  )
}

export function PambungadSection() {
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Two-layer Risograph offset scroll parallax scoped to Bahagi I
  const portraitY = useTransform(scrollYProgress, [0, 1], [-8, 8])
  const offsetBlockY = useTransform(scrollYProgress, [0, 1], [14, -14])

  return (
    <section
      ref={sectionRef}
      id="pambungad"
      tabIndex={-1}
      aria-labelledby="heading-pambungad"
      className="relative w-full overflow-x-clip bg-[#F6EFE2] py-20 md:py-28"
    >
      <ParallaxMarginArt baybayin="ᜉᜋ᜔ᜊᜓᜅᜇ᜔" tone="dark" side="right" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 4 Columns: Unclipped Heading Above Sticky Risograph Portrait Column */}
          <aside className="lg:col-span-4">
            <LetterpressHeading
              id="heading-pambungad"
              numeral="I"
              baybayin="ᜉᜋ᜔ᜊᜓᜅᜇ᜔"
              title="Bahagi I — Pambungad na Liham"
            />

            {/* Only the portrait & metadata stack stays sticky so heading never clips */}
            <div className="mt-8 lg:sticky lg:top-28">
              {/* Risograph Offset Color-Block Author Plate */}
              <motion.figure
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: prefersReduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center lg:items-start"
              >
                <div className="group pr-3 pb-3">
                  <div className="relative w-[250px] sm:w-[275px] lg:w-[295px]">
                    {/* Solid Kalamansi Emerald Risograph Offset Color Block (+12px right, +12px down) */}
                    <motion.div
                      aria-hidden="true"
                      style={prefersReduced ? undefined : { y: offsetBlockY }}
                      className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 bg-[#1E6F5C]"
                    >
                      {/* Subtle halftone dot screen texture */}
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage:
                            'radial-gradient(circle, rgba(251, 247, 238, 0.16) 1px, transparent 1.4px)',
                          backgroundSize: '7px 7px',
                        }}
                      />
                      {/* Thin Mangga Ochre inner archival rule */}
                      <div className="absolute inset-2 border border-[#E8B53E]/50" />
                    </motion.div>

                    {/* Crisp Un-Faded Rectangular Portrait Plate */}
                    <motion.div
                      style={prefersReduced ? undefined : { y: portraitY }}
                      className="relative z-10"
                    >
                      <div
                        className={`aspect-[4/5] w-full overflow-hidden border-[1.5px] border-[#26211E] bg-[#F6EFE2] ${
                          prefersReduced
                            ? ''
                            : 'transition-transform duration-300 group-hover:-translate-x-[3px] group-hover:-translate-y-[3px]'
                        }`}
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}art/author-portrait.jpg`}
                          alt="Pinintang larawan ni Gian Franco P. Raborar suot ang Barong Tagalog na napaliligiran ng mga dahon ng kalamansi at sampaguita"
                          width={1792}
                          height={2400}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </motion.div>
                  </div>
                </div>

                <figcaption className="mt-3 text-center font-sans text-[10px] font-semibold tracking-[0.18em] whitespace-nowrap text-[#26211E]/75 uppercase sm:text-[11px] lg:w-[295px]">
                  Gian Franco P. Raborar · May-akda
                </figcaption>
              </motion.figure>

              <div className="my-5 h-[1px] w-full bg-[#26211E]/20" aria-hidden="true" />

              <address className="font-serif not-italic text-[15px] leading-[1.65] text-[#26211E]">
                <strong className="font-semibold text-[#165344]">
                  G. Jose Martin P. Bongao
                </strong>
                <br />
                Guro, Filipino sa Piling Larang (Akademik)
                <br />
                Bicol Regional Science High School
                <br />
                Tuburan, Lungsod ng Ligao, Albay
              </address>

              <figure className="mt-5 hidden lg:block">
                <img
                  src={`${import.meta.env.BASE_URL}art/vignette-bicol.jpg`}
                  alt="Ilustrasyong Filipiniana ng Bulkang Mayon, mga puno ng niyog, nakabukas na kuwaderno, at pluma"
                  width={2048}
                  height={2048}
                  loading="lazy"
                  className="art-mask-vignette w-32 opacity-85 mix-blend-multiply"
                />
              </figure>
            </div>
          </aside>

          {/* Right 8 Columns: Unboxed Formal Letter Spread */}
          <motion.article
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif prose-filipino max-w-[65ch] space-y-6 text-[18px] leading-[1.8] text-[#26211E] sm:text-[19px] lg:col-span-8"
          >
            <p className="font-display text-xl font-semibold italic text-[#165344]">
              Mahal na G. Bongao,
            </p>

            <p className="flow-root">
              <IlluminatedDropCap letter="M" />
              agandang araw po. Kalakip ng digital na e-portfolyong ito ang kabuuang
              katipunan ng aking mga akademikong sulatin, sanaysay, pagsusulit, at mga
              gawaing pampagkatuto sa asignaturang{' '}
              <em>Filipino sa Piling Larang (Akademik)</em> para sa Ikalawang Termino ng
              Taong Panuruan 2026–2027.
            </p>

            <p>
              Bilang mag-aaral sa strand na{' '}
              <em lang="en">Science, Technology, Engineering, and Mathematics (STEM)</em>,
              naging mahalagang tulay ang kursong ito upang higit kong maunawaan na ang
              mahusay na pananaliksik, pagsusuri, at paglilingkod sa pamayanan ay hindi
              nagtatapos sa numero at eksperimento—bagkus ay nagkakaroon ng kabuluhan
              kapag naipapahayag nang malinaw, mapanuri, at makatao sa sariling wika.
              Mula sa pagbalangkas ng <em>Proyektong DALOY-DUNAO</em> at pagtatanggol sa
              karapatan ng mga konsyumer sa <em>Posisyong Papel</em>, hanggang sa
              pagsasalaysay ng karanasan sa <em>Barangay Buray</em> at{' '}
              <em>Dumaguete</em>, sinikap kong ilapat ang disiplina ng akademikong
              pagsulat sa mga usaping nakaugat sa tunay na buhay.
            </p>

            <p>
              Ang disenyong arkibal ng pahinang ito ay sadyang binuo upang maging maayos,
              madaling suriin, at bukas sa agarang pagbasa ng bawat dokumento. Maraming
              salamat po sa inyong paggabay, matalas na pagwawasto, at pagbibigay ng
              kalayaang malikhain sa pagbuo ng proyektong ito.
            </p>

            {/* Sign-off with Traced Self-Drawing SVG Signature */}
            <div className="border-t border-[#26211E]/15 pt-8">
              <p className="italic text-[#655A50]">Lubos na gumagalang,</p>
              <div className="mt-2">
                <AnimatedSignature variant="dark" className="h-32 w-32 sm:h-36 sm:w-36" />
              </div>
              <p className="font-display mt-1 text-xl font-bold tracking-wide text-[#26211E]">
                GIAN FRANCO P. RABORAR
              </p>
              <p className="font-sans text-xs font-semibold tracking-[0.14em] text-[#165344] uppercase">
                Baitang 12 – Patient · STEM
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
