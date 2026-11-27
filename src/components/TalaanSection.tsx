import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, RotateCcw, Search, X } from 'lucide-react'
import {
  ARCHIVE_COUNTS,
  CATEGORY_LIST,
  PORTFOLIO_OUTPUTS,
  type OutputCategory,
  type PortfolioOutput,
} from '../data/outputs'
import { LetterpressHeading } from './LetterpressHeading'
import { ParallaxMarginArt } from './ParallaxMarginArt'
import { ScoreStamp } from './ScoreStamp'
import { getOutputPdfUrl, prefetchPdf } from '../utils/pdfCache'

type CategoryFilter = 'Lahat' | OutputCategory
type StatusFilter = 'all' | 'graded'

interface TalaanSectionProps {
  onOpenOutput: (output: PortfolioOutput, visibleList: PortfolioOutput[]) => void
  readIds: ReadonlySet<number>
}

const VOLUME_SECTIONS: ReadonlyArray<{
  category: OutputCategory
  numeral: string
  heading: string
}> = [
  {
    category: 'Akademikong Sulatin',
    numeral: 'I',
    heading: 'Akademikong Sulatin',
  },
  {
    category: 'Mga Sanaysay at Talumpati',
    numeral: 'II',
    heading: 'Mga Sanaysay at Talumpati',
  },
  {
    category: 'Pagsusulit at Gawain',
    numeral: 'III',
    heading: 'Pagsusulit at Gawain',
  },
]

function VolumeEmblem({ category }: { category: OutputCategory }) {
  switch (category) {
    case 'Akademikong Sulatin':
      // Woodcut fountain pen nib emblem
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 shrink-0 text-[#165344]">
          <path
            d="M12 2L17.5 11.5L14.5 18H9.5L6.5 11.5L12 2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="12" y1="2" x2="12" y2="11" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" />
          <path d="M8.5 21H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'Mga Sanaysay at Talumpati':
      // Woodcut botanical leaf / compass emblem
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 shrink-0 text-[#155F6E]">
          <path
            d="M12 21V11M12 11C12 6.5 16 3.5 20 3.5C20 8 17 11.5 12 11ZM12 14C12 10 8.5 7 4 7C4 11.5 7.5 14.5 12 14Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'Pagsusulit at Gawain':
      // Woodcut quill seal emblem
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 shrink-0 text-[#BE3A2C]">
          <circle cx="12" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="11" r="3.2" stroke="currentColor" strokeWidth="1.1" strokeDasharray="1.5 1.5" />
          <path d="M9 16.5L7.5 21.5L12 19.5L16.5 21.5L15 16.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      )
  }
}

function getCategoryTextTone(category: OutputCategory): string {
  switch (category) {
    case 'Akademikong Sulatin':
      return 'text-[#165344]'
    case 'Mga Sanaysay at Talumpati':
      return 'text-[#155F6E]'
    case 'Pagsusulit at Gawain':
      return 'text-[#7A4F09]'
  }
}

function getCategoryBrushWash(category: OutputCategory): string {
  switch (category) {
    case 'Akademikong Sulatin':
      return 'from-[#1E6F5C]/18 via-[#1E6F5C]/8 to-transparent'
    case 'Mga Sanaysay at Talumpati':
      return 'from-[#248A9E]/18 via-[#248A9E]/8 to-transparent'
    case 'Pagsusulit at Gawain':
      return 'from-[#BE3A2C]/18 via-[#BE3A2C]/8 to-transparent'
  }
}

export function TalaanSection({ onOpenOutput, readIds }: TalaanSectionProps) {
  const prefersReduced = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Lahat')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const tablistRef = useRef<HTMLDivElement | null>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const filteredOutputs = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return PORTFOLIO_OUTPUTS.filter((item) => {
      if (selectedCategory !== 'Lahat' && item.category !== selectedCategory) {
        return false
      }
      if (statusFilter === 'graded' && item.status !== 'checked') {
        return false
      }
      if (normalizedQuery) {
        const haystack =
          `${item.numberLabel} ${item.title} ${item.summary} ${item.category} ${item.score ?? ''} ${item.date ?? ''}`.toLowerCase()
        return haystack.includes(normalizedQuery)
      }
      return true
    })
  }, [selectedCategory, statusFilter, searchQuery])

  // Fallback edge-fade affordance when scroll-driven animation-timeline is unavailable
  useEffect(() => {
    const scroller = tablistRef.current
    if (!scroller) return
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()')) {
      return
    }

    const first = scroller.firstElementChild
    const last = scroller.lastElementChild
    if (!first || !last || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          if (target === first) {
            scroller.classList.toggle('more-start', intersectionRatio < 1)
          }
          if (target === last) {
            scroller.classList.toggle('more-end', intersectionRatio < 1)
          }
        }
      },
      { root: scroller, threshold: 1, rootMargin: '1px' },
    )

    observer.observe(first)
    observer.observe(last)

    return () => observer.disconnect()
  }, [])

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const count = CATEGORY_LIST.length
    let nextIndex: number | null = null

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = count - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextCat = CATEGORY_LIST[nextIndex]
      setSelectedCategory(nextCat.key)
      const btn = tabRefs.current[nextIndex]
      btn?.focus()
      btn?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }

  const resetFilters = () => {
    setSelectedCategory('Lahat')
    setStatusFilter('all')
    setSearchQuery('')
  }

  const renderOutputRow = (item: PortfolioOutput, idx: number) => {
    const isRead = readIds.has(item.id)
    const handlePrefetch = item.pdfAvailable
      ? () => prefetchPdf(getOutputPdfUrl(item.slug))
      : undefined
    return (
      <motion.li
        key={item.id}
        initial={prefersReduced ? false : { opacity: 0.55 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        <article
          onMouseEnter={handlePrefetch}
          onFocus={handlePrefetch}
          onTouchStart={handlePrefetch}
          className="group relative grid grid-cols-1 items-baseline gap-4 overflow-hidden py-6 md:grid-cols-12 md:gap-6 md:px-2"
        >
          {/* Tactile Watercolor Brush-Stroke Hover Wash */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 origin-left scale-x-[0.94] bg-gradient-to-r opacity-0 transition-all duration-300 group-hover:scale-x-100 group-hover:opacity-100 ${getCategoryBrushWash(item.category)}`}
          />

          {/* 1. Large Italic Serif Numeral */}
          <div className="relative z-10 flex items-center justify-between md:col-span-1 md:block">
            <span className="font-display text-2xl font-medium italic text-[#655A50] transition-colors group-hover:text-[#BE3A2C] tabular-nums sm:text-3xl">
              {item.numberLabel}
            </span>
            <div className="md:hidden">
              <ScoreStamp
                score={item.score}
                status={item.status}
                statusLabel={item.statusLabel}
                index={idx}
              />
            </div>
          </div>

          {/* 2. Title, Metadata, Nabasa Tracker & Summary */}
          <div className="relative z-10 md:col-span-7">
            <div className="mb-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-sans text-[11px] font-bold tracking-[0.12em] uppercase">
              <span className={getCategoryTextTone(item.category)}>
                {item.category}
              </span>
              {item.date && (
                <>
                  <span aria-hidden="true" className="text-[#655A50]/60">
                    ·
                  </span>
                  <span className="text-[#655A50]">{item.date}</span>
                </>
              )}
              {isRead && (
                <>
                  <span aria-hidden="true" className="text-[#655A50]/60">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.12em] text-[#1E6F5C] uppercase">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#1E6F5C]"
                    />
                    <span>Nabasa</span>
                  </span>
                </>
              )}
            </div>

            <h3
              className={`font-display text-xl leading-snug font-bold text-[#26211E] transition-all duration-200 group-hover:text-[#BE3A2C] ${
                prefersReduced ? '' : 'group-hover:translate-x-1'
              }`}
            >
              {item.title}
            </h3>

            <p className="font-serif prose-filipino mt-1.5 max-w-[65ch] text-[15px] leading-relaxed text-[#655A50]">
              {item.summary}
            </p>
          </div>

          {/* 3. Angled Minimalist Ink Stamp Score (Desktop) */}
          <div className="relative z-10 hidden justify-center md:col-span-2 md:flex md:items-center">
            <ScoreStamp
              score={item.score}
              status={item.status}
              statusLabel={item.statusLabel}
              index={idx}
            />
          </div>

          {/* 4. Hover Action */}
          <div className="relative z-10 flex items-center justify-start md:col-span-2 md:justify-end">
            <button
              type="button"
              onClick={() => onOpenOutput(item, filteredOutputs)}
              aria-label={
                item.pdfAvailable
                  ? `Basahin ang sipi para sa ${item.title}`
                  : `Tingnan ang tala para sa ${item.title}`
              }
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 font-sans text-xs font-bold tracking-wide text-[#165344] underline decoration-[#165344]/40 underline-offset-4 transition-colors group-hover:text-[#BE3A2C] group-hover:decoration-[#BE3A2C] after:absolute after:inset-0"
            >
              <span>
                {item.pdfAvailable ? 'Basahin ang Sipi' : 'Tingnan ang Tala'}
              </span>
              <ArrowRight
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  prefersReduced ? '' : 'group-hover:translate-x-1.5'
                }`}
              />
            </button>
          </div>
        </article>
      </motion.li>
    )
  }

  return (
    <section
      id="talaan"
      tabIndex={-1}
      aria-labelledby="heading-talaan"
      className="relative w-full overflow-x-clip bg-[#EFE4CE] py-20 md:py-28"
    >
      <ParallaxMarginArt baybayin="ᜆᜎᜀᜈ᜔" tone="dark" side="right" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <LetterpressHeading
            id="heading-talaan"
            numeral="II"
            baybayin="ᜆᜎᜀᜈ᜔"
            title="Bahagi II — Talaan ng Nilalaman at Mga Sulatin"
          />

          <p className="font-serif text-base italic text-[#655A50]">
            Dalawampu’t apat na akademikong output ng Ikalawang Termino
          </p>
        </div>

        {/* Unboxed Editorial Filter & Search Strip */}
        <div className="mt-8 border-y border-[#26211E]/20 py-4">
          {/* Category Tabs with Scrollable Edge Fade Hint on Mobile */}
          <div className="border-b border-[#26211E]/15 pb-3">
            <p id="category-tabs-label" className="sr-only">
              Kategorya ng Sulatin
            </p>
            <div
              ref={tablistRef}
              role="tablist"
              aria-labelledby="category-tabs-label"
              className="tabs-scroll-strip flex items-center gap-6 overflow-x-auto px-0.5"
            >
              {CATEGORY_LIST.map((cat, idx) => {
                const isSelected = selectedCategory === cat.key
                return (
                  <button
                    key={cat.key}
                    ref={(el) => {
                      tabRefs.current[idx] = el
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${cat.key}`}
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={(e) => {
                      setSelectedCategory(cat.key)
                      e.currentTarget.scrollIntoView({
                        block: 'nearest',
                        inline: 'nearest',
                      })
                    }}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-baseline gap-2 py-2 font-sans text-xs tracking-wide whitespace-nowrap transition-colors sm:text-sm ${
                      isSelected
                        ? 'font-bold text-[#BE3A2C]'
                        : 'font-medium text-[#655A50] hover:text-[#26211E]'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="font-serif text-xs italic opacity-80 tabular-nums">
                      ({cat.count})
                    </span>
                    {isSelected && (
                      <motion.span
                        layoutId="category-tab-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute right-0 bottom-0 left-0 h-[2.5px] bg-[#BE3A2C]"
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Status Toggle & Underlined Index Search */}
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div
              className="flex flex-wrap items-center gap-4"
              role="group"
              aria-label="Pansala ayon sa estado"
            >
              <button
                type="button"
                aria-pressed={statusFilter === 'all'}
                onClick={() => setStatusFilter('all')}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border-b-2 pb-1 font-sans text-xs tracking-wider uppercase transition-colors ${
                  statusFilter === 'all'
                    ? 'border-[#165344] font-bold text-[#165344]'
                    : 'border-transparent font-medium text-[#655A50] hover:text-[#26211E]'
                }`}
              >
                {statusFilter === 'all' && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>Lahat ng Estado</span>
              </button>

              <button
                type="button"
                aria-pressed={statusFilter === 'graded'}
                onClick={() => setStatusFilter('graded')}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border-b-2 pb-1 font-sans text-xs tracking-wider uppercase transition-colors ${
                  statusFilter === 'graded'
                    ? 'border-[#BE3A2C] font-bold text-[#BE3A2C]'
                    : 'border-transparent font-medium text-[#655A50] hover:text-[#26211E]'
                }`}
              >
                {statusFilter === 'graded' && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                <span className="tabular-nums">
                  May Marka Lamang ({ARCHIVE_COUNTS.checked})
                </span>
              </button>
            </div>

            <div className="w-full sm:max-w-xs">
              <label htmlFor="output-search" className="sr-only">
                Maghanap sa Arkibo
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-0 h-4 w-4 text-[#655A50]"
                  aria-hidden="true"
                />
                <input
                  id="output-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Maghanap ng sulatin..."
                  className="min-h-[40px] w-full border-b border-[#26211E]/30 bg-transparent py-1.5 pr-8 pl-6 font-serif text-base text-[#26211E] placeholder:italic placeholder:text-[#655A50] focus:border-[#BE3A2C] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Burahin ang paghahanap"
                    className="absolute right-0 inline-flex h-7 w-7 cursor-pointer items-center justify-center text-[#655A50] transition-colors hover:text-[#BE3A2C]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Always-Visible Tabular-Nums Marka Tally */}
          <p
            aria-live="polite"
            className="mt-3 font-sans text-xs font-medium text-[#655A50]"
          >
            <span>Ipinapakita ang </span>
            <motion.strong
              key={filteredOutputs.length}
              initial={prefersReduced ? false : { opacity: 0.4, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="inline-block font-bold text-[#26211E] tabular-nums"
            >
              {filteredOutputs.length}
            </motion.strong>
            <span className="tabular-nums">
              {' '}sa {PORTFOLIO_OUTPUTS.length} nakatalang sulatin.
            </span>
          </p>
        </div>

        {/* Literary Table of Contents Rows */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${selectedCategory}`}
          tabIndex={0}
          className="mt-2"
        >
          {filteredOutputs.length === 0 ? (
            <div className="border-b border-[#26211E]/20 py-14 text-center">
              <p className="font-display text-2xl font-bold text-[#26211E]">
                {searchQuery.trim()
                  ? `Walang nahanap na sulatin para sa '${searchQuery.trim()}'.`
                  : 'Walang nahanap na sulatin'}
              </p>
              <p className="font-serif mt-2 text-base italic text-[#655A50]">
                Subukang baguhin ang iyong kategorya, estado, o salitang hinahanap.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-b-2 border-[#BE3A2C] pb-1 font-sans text-xs font-bold tracking-[0.14em] text-[#BE3A2C] uppercase hover:text-[#26211E]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ipakita lahat ({PORTFOLIO_OUTPUTS.length})</span>
              </button>
            </div>
          ) : selectedCategory === 'Lahat' ? (
            <div className="space-y-4">
              {VOLUME_SECTIONS.map((vol) => {
                const groupItems = filteredOutputs.filter(
                  (item) => item.category === vol.category,
                )
                if (groupItems.length === 0) return null

                return (
                  <div key={vol.category} className="pt-8 first:pt-4">
                    <div className="flex items-center justify-between gap-3 border-b border-[#26211E]/25 pb-3">
                      <div className="flex items-center gap-2.5">
                        <VolumeEmblem category={vol.category} />
                        <h3 className="font-display text-lg font-bold tracking-tight text-[#26211E] sm:text-xl">
                          <span className="italic text-[#BE3A2C]">{vol.numeral}.</span>{' '}
                          {vol.heading}{' '}
                          <span className="font-serif text-base font-normal italic text-[#655A50] tabular-nums">
                            ({groupItems.length})
                          </span>
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className="hidden h-[1px] flex-1 bg-[#26211E]/15 sm:block"
                      />
                    </div>

                    <ol
                      className="divide-y divide-[#26211E]/15 border-b border-[#26211E]/15"
                      aria-label={`${vol.numeral}. ${vol.heading}`}
                    >
                      {groupItems.map((item, idx) => renderOutputRow(item, idx))}
                    </ol>
                  </div>
                )
              })}
            </div>
          ) : (
            <ol
              className="divide-y divide-[#26211E]/15 border-b border-[#26211E]/15"
              aria-label="Talaan ng mga akademikong sulatin"
            >
              {filteredOutputs.map((item, idx) => renderOutputRow(item, idx))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
