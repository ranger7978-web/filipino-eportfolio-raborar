import { motion, useReducedMotion } from 'framer-motion'
import { AnimatedSignature } from './AnimatedSignature'
import { FilipinoTrimDivider } from './FilipinoTrimDivider'
import { LetterpressHeading } from './LetterpressHeading'
import { ParallaxMarginArt } from './ParallaxMarginArt'

export function RepleksyonSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="repleksyon"
      tabIndex={-1}
      aria-labelledby="heading-repleksyon"
      className="dark-band relative w-full overflow-x-clip bg-[#6E231C] py-20 text-[#FAF4E8] md:py-28"
    >
      <ParallaxMarginArt baybayin="ᜉᜄ᜔ᜈᜒᜈᜒᜎᜌ᜔" tone="light" side="right" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 4 Columns: Margin Title + Vignette */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <LetterpressHeading
              id="heading-repleksyon"
              numeral="IV"
              baybayin="ᜉᜄ᜔ᜈᜒᜈᜒᜎᜌ᜔"
              title="Bahagi IV — Repleksyon at Pagtatapos"
              numeralClassName="text-[#E8B53E]"
              baybayinClassName="text-[#E8B53E]"
              titleClassName="text-[#FAF4E8]"
            />

            <p className="font-serif mt-4 text-lg italic text-[#E8B53E]">
              Sa Likod ng Bawat Pahina: Pagninilay sa Ikalawang Termino
            </p>

            <figure className="mt-8">
              <img
                src={`${import.meta.env.BASE_URL}art/vignette-repleksyon.jpg`}
                alt="Ilustrasyon ng nakabukas na bintanang capiz, gintong araw, sanga ng kalamansi, at nakabilot na papel"
                width={2048}
                height={2048}
                loading="lazy"
                className="art-mask-vignette mx-auto w-60 sm:w-72 lg:mx-0 lg:w-full lg:max-w-[290px]"
              />
            </figure>
          </aside>

          {/* Right 8 Columns: Cream Serif Reflection Prose + Filigree Pull-Quote + Signature */}
          <motion.article
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif prose-filipino max-w-[65ch] space-y-6 text-[19px] leading-[1.8] text-[#FAF4E8] lg:col-span-8"
          >
            <p className="drop-cap-ochre">
              Kung babalikan ang dalawampu’t apat na gawaing nakapaloob sa katipunang
              ito, malinaw na makikita ang unti-unting pagbabago sa aking pagtingin sa
              pagsulat. Sa simula ng termino, itinuring ko ang akademikong Filipino
              bilang pagsunod lamang sa mga panuntunan—wastong pormat ng abstrak, tamang
              daloy ng memorandum, at eksaktong bahagi ng katitikan ng pulong. Ngunit
              habang lumalalim ang mga aralin, napagtanto kong ang bawat anyo ng sulatin
              ay may sariling pananagutan.
            </p>

            <p>
              Sa pagsulat ng <em className="text-[#E8B53E]">Panukalang Proyekto</em> at{' '}
              <em className="text-[#E8B53E]">Posisyong Papel</em>, natutuhan kong ang
              matibay na argumento ay hindi nadadala sa lakas ng tinig kundi sa bigat ng
              ebidensya at malasakit sa kapwa. Sa{' '}
              <em className="text-[#E8B53E]">Lakbay-Sanaysay</em> at{' '}
              <em className="text-[#E8B53E]">Larawang-Sanaysay</em>, napatunayan kong
              ang simpleng pagmamasid ay nagiging makabuluhan kapag binibigyan ng
              konteksto at damdamin. Maging ang{' '}
              <em className="text-[#E8B53E]">Palitang Pagkritik</em> ay nagturo sa akin
              na ang pagtanggap ng puna ay hindi kahinaan ng isang manunulat, kundi
              bahagi ng disiplina tungo sa mas malinaw na pagpapahayag.
            </p>

            {/* Centered Editorial Pull-Quote framed by Filigree Trim Dividers & Inabel Corner Ticks */}
            <div className="pt-8">
              <FilipinoTrimDivider tone="dark" className="mb-8" />

              <blockquote className="relative px-4 py-4 text-center sm:px-8">
                <span aria-hidden="true" className="absolute top-0 left-0 text-xs text-[#E8B53E]/80">◇</span>
                <span aria-hidden="true" className="absolute top-0 right-0 text-xs text-[#E8B53E]/80">◇</span>
                <span aria-hidden="true" className="absolute bottom-0 left-0 text-xs text-[#E8B53E]/80">◇</span>
                <span aria-hidden="true" className="absolute right-0 bottom-0 text-xs text-[#E8B53E]/80">◇</span>

                <p className="font-display text-2xl leading-[1.45] font-medium italic text-[#FAF4E8] sm:text-[27px]">
                  “Baon ko sa pagtatapos ng asignaturang ito ang isang mahalagang aral:
                  anuman ang larangang tahakin sa hinaharap—maging sa agham, negosyo, o
                  batas—ang kakayahang magsulat nang may linaw, katapatan, at
                  paninindigan ang magsisilbing pinakamatibay na tinig ng isang edukadong
                  Pilipino.”
                </p>
              </blockquote>

              <FilipinoTrimDivider tone="dark" className="mt-8" />
            </div>

            {/* Closing Animated Signature & Attribution */}
            <div className="flex flex-col items-end pt-4 text-right">
              <AnimatedSignature variant="light" className="h-24 w-24 sm:h-28 sm:w-28" />
              <p className="font-sans mt-1 text-xs font-medium tracking-[0.1em] text-[#FAF4E8]/85">
                — Gian Franco P. Raborar, Baitang 12 – Patient
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
