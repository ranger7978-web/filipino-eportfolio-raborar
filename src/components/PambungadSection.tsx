import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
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

  // 3-layer scroll-driven depth parallax scoped to Bahagi I
  const backWashY = useTransform(scrollYProgress, [0, 1], [-26, 26])
  const midInkY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const portraitY = useTransform(scrollYProgress, [0, 1], [-8, 8])

  // Restrained desktop hover micro-parallax
  const rawHoverX = useMotionValue(0)
  const rawHoverY = useMotionValue(0)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const hoverX = useSpring(rawHoverX, { stiffness: 180, damping: 24 })
  const hoverY = useSpring(rawHoverY, { stiffness: 180, damping: 24 })
  const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 24 })
  const rotateY = useSpring(rawRotateY, { stiffness: 200, damping: 24 })

  const handleFrontispieceMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rawHoverX.set(px * 7)
    rawHoverY.set(py * 5)
    rawRotateY.set(px * 3)
    rawRotateX.set(-py * 3)
  }

  const handleFrontispieceLeave = () => {
    rawHoverX.set(0)
    rawHoverY.set(0)
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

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
          {/* Left 4 Columns: Sticky Editorial Margin with Borderless Author Frontispiece */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <LetterpressHeading
              id="heading-pambungad"
              numeral="I"
              baybayin="ᜉᜋ᜔ᜊᜓᜅᜇ᜔"
              title="Bahagi I — Pambungad na Liham"
            />

            {/* Borderless Floating Author Frontispiece with 3-Layer Parallax & Bloom Reveal */}
            <motion.figure
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, scale: 0.93, clipPath: 'circle(34% at 50% 48%)' }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
                clipPath: 'circle(78% at 50% 50%)',
              }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: prefersReduced ? 0 : 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 flex flex-col items-center lg:items-start"
            >
              <div
                onMouseMove={handleFrontispieceMove}
                onMouseLeave={handleFrontispieceLeave}
                style={prefersReduced ? undefined : { perspective: 800 }}
                className="group relative mx-auto w-[250px] sm:w-[290px] lg:mx-0 lg:w-[320px]"
              >
                {/* Layer 1: Back Pigment Wash (y: [-26, 26]) */}
                <motion.div
                  aria-hidden="true"
                  style={prefersReduced ? undefined : { y: backWashY }}
                  className="pointer-events-none absolute -inset-6 z-0"
                >
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(ellipse 68% 62% at 60% 58%, rgba(232, 181, 62, 0.22) 0%, rgba(232, 181, 62, 0.08) 46%, transparent 74%), radial-gradient(ellipse 60% 56% at 34% 48%, rgba(30, 111, 92, 0.12) 0%, rgba(30, 111, 92, 0.04) 48%, transparent 76%)',
                    }}
                  />
                </motion.div>

                {/* Layer 2: Mid Ink-Etch Botanical Stems + Whisper-Faint Baybayin Watermark (y: [18, -18]) */}
                <motion.div
                  aria-hidden="true"
                  style={prefersReduced ? undefined : { y: midInkY }}
                  className="pointer-events-none absolute -inset-4 z-[1] flex items-center justify-between"
                >
                  <span
                    lang="tl"
                    style={{ writingMode: 'vertical-rl' }}
                    className="font-baybayin -ml-2 self-center text-lg tracking-[0.22em] text-[#1E6F5C]/[0.16] select-none"
                  >
                    ᜋᜌ᜔-ᜀᜃ᜔ᜇ
                  </span>

                  <svg
                    viewBox="0 0 280 340"
                    fill="none"
                    className="absolute inset-0 h-full w-full overflow-visible opacity-[0.22]"
                  >
                    {/* Upper-right fine ink botanical sprig */}
                    <path
                      d="M236 122 C 254 96, 266 70, 272 44"
                      stroke="#1E6F5C"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M256 90 C 274 84, 282 68, 272 56 C 258 62, 252 76, 256 90 Z"
                      stroke="#1E6F5C"
                      strokeWidth="1.1"
                      strokeLinejoin="round"
                    />
                    {/* Lower-left fine ink botanical sprig */}
                    <path
                      d="M42 232 C 24 252, 12 276, 8 302"
                      stroke="#9A6B2F"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M22 260 C 6 254, -2 268, 8 280 C 20 276, 26 266, 22 260 Z"
                      stroke="#9A6B2F"
                      strokeWidth="1.1"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>

                {/* Layer 3: Foreground Borderless Barong Portrait (y: [-8, 8]) */}
                <motion.div
                  style={
                    prefersReduced
                      ? undefined
                      : {
                          y: portraitY,
                          x: hoverX,
                          rotateX,
                          rotateY,
                          transformStyle: 'preserve-3d',
                        }
                  }
                  className="relative z-10"
                >
                  <motion.div
                    style={prefersReduced ? undefined : { y: hoverY }}
                    className="relative"
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}art/author-portrait.jpg`}
                      alt="Pinintang larawan ni Gian Franco P. Raborar suot ang Barong Tagalog na napaliligiran ng mga dahon ng kalamansi at sampaguita"
                      width={1792}
                      height={2400}
                      loading="lazy"
                      className="art-mask-frontispiece h-auto w-full object-cover object-top mix-blend-multiply"
                    />
                    {/* Subtle warm golden afternoon hover sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          'radial-gradient(circle at 65% 32%, rgba(232, 181, 62, 0.14) 0%, transparent 58%)',
                      }}
                    />
                  </motion.div>
                </motion.div>
              </div>

              <figcaption className="mt-2 w-full text-center font-sans text-[10px] font-semibold tracking-[0.2em] whitespace-nowrap text-[#26211E]/70 uppercase sm:text-[11px] lg:max-w-[320px]">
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
