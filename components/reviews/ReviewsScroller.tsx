'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { SITE_CONFIG, OAKVILLE_LOCATION } from '@/lib/seo/siteConfig'
import type { GoogleReview } from '@/lib/reviews/googlePlaces'
import type { City } from '@/lib/locations'

/**
 * Keeps the end of a review together so a phone never shows its final word
 * alone on a line: the last word, the word before it and any punctuation-only
 * token between them (such as "- Talib") sit in one no-wrap span. The wording
 * is unchanged.
 */
function keepLastWordsTogether(text: string) {
  const parts = text.split(/(\s+)/)
  // parts alternate word, space, word...; find where the tail starts
  let words = 0
  let i = parts.length - 1
  while (i >= 0) {
    const t = parts[i]
    if (t && !/^\s+$/.test(t)) {
      if (/[\p{L}\p{N}]/u.test(t)) words++
      if (words === 2) break
    }
    i--
  }
  if (i <= 0) return text
  const head = parts.slice(0, i).join('')
  const tail = parts.slice(i).join('').replace(/\s+/g, ' ').trim()
  return (
    <>
      {head}
      <span className="whitespace-nowrap">{tail}</span>
    </>
  )
}

const FALLBACK_REVIEWS: GoogleReview[] = [
  {
    authorName: 'gray',
    rating: 5,
    text: 'Had a perfect experience! Unmatched creativity and execution, definitely the only place to go in toronto for jewelry',
    relativeTime: '',
    timestamp: 0,
  },
  {
    authorName: 'Umair Alahi',
    rating: 5,
    text: 'My experience shopping here was excellent. They answered all my questions, worked out a price that fits my budget, & helped me choose the perfect piece and also kept in touch after the sale to make sure I was satisfied.',
    relativeTime: '',
    timestamp: 0,
  },
  {
    authorName: 'Padrono',
    rating: 5,
    text: "I've been to many shops looking for custom grillz and kept getting really high quotes. At this shop I was taken care of and the price was explained. The final product was worth way more than what I paid. By far the only place I will be going!",
    relativeTime: '',
    timestamp: 0,
  },
]

type Props = {
  /** Which location this strip represents. Governs fallback + profile link. */
  city?: City
  reviews?: GoogleReview[]
  rating?: number
  totalReviews?: number
  heading?: string
  variant?: 'dark' | 'light'
}

export default function ReviewsScroller({
  city = 'toronto',
  reviews,
  rating,
  totalReviews,
  heading = 'What Our Toronto Clients Say',
  variant = 'dark',
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  // Long reviews show their first lines; a tap opens the rest. The full text is
  // always in the page, word for word.
  const [openReviews, setOpenReviews] = useState<Record<number, boolean>>({})
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // FALLBACK_REVIEWS are named Toronto customers. Never show them on another
  // location's page — an empty strip is correct there, a borrowed one is not.
  const displayReviews =
    reviews && reviews.length > 0 ? reviews : city === 'toronto' ? FALLBACK_REVIEWS : []

  const profileUrl =
    city === 'oakville' ? OAKVILLE_LOCATION.googleBusinessUrl : SITE_CONFIG.social.googleBusiness

  const displayRating = rating ?? 5.0
  const displayTotal = totalReviews ?? SITE_CONFIG.aggregateRating.reviewCount

  const isLight = variant === 'light'

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    updateScrollState()
    const el = scrollRef.current
    if (!el) return
    el.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [updateScrollState])

  const scrollByAmount = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' })
  }

  // Quiet frame: square corners, a hairline, no shadow. The reviews are the content.
  const sectionClass = isLight
    ? 'bg-[#F4F4F1] py-[var(--section-y)] relative overflow-hidden'
    : 'py-20 border-t border-glacier-grey/10 relative overflow-hidden'

  const cardClass = isLight
    ? 'bg-white p-6 border border-[rgb(11_11_12/0.14)]'
    : 'bg-charcoal/50 border border-glacier-grey/20 p-6'

  const headingClass = isLight
    ? 'font-bold text-[#0B0B0C] mb-3'
    : 'text-3xl md:text-4xl font-bold text-white mb-3'

  const bodyText = isLight ? 'text-[#4A4D52]' : 'text-stone'
  const nameText = isLight ? 'text-deep-charcoal' : 'text-white'
  const relText = 'text-glacier-grey'

  const arrowClass = isLight
    ? 'bg-white border border-[#0B0B0C] text-[#0B0B0C] hover:bg-[#0B0B0C] hover:text-white'
    : 'bg-charcoal border border-glacier-grey/40 text-white hover:bg-charcoal/80'

  const fadeFrom = isLight ? 'from-[#F4F4F1]' : 'from-soft-black'


  // Nothing truthful to show for this location yet — an empty strip is
  // correct here; borrowing another location's reviews is not.
  if (displayReviews.length === 0) return null

  return (
    <section id="reviews" className={sectionClass}>
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Words are in the page from the first frame: nothing fades in. */}
        <div className="text-center mb-6 px-4">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className={`font-semibold text-sm ${nameText}`}>
              {displayRating.toFixed(1)} · {displayTotal} Google reviews
            </span>
          </div>
          <h2
            className={headingClass}
            style={
              isLight
                ? { fontFamily: 'var(--font-heading)', fontSize: 'var(--h2)', fontStretch: '112%', lineHeight: 1.08, letterSpacing: '-0.015em' }
                : { fontFamily: 'var(--font-heading)' }
            }
          >
            {heading}
          </h2>
        </div>

        <div className="relative">
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => scrollByAmount(-420)}
              aria-label="Previous reviews"
              className={`hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center transition-colors ${arrowClass}`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollByAmount(420)}
              aria-label="Next reviews"
              className={`hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center transition-colors ${arrowClass}`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {canScrollLeft && (
            <div
              className={`hidden md:block absolute left-0 top-0 bottom-4 w-16 z-10 pointer-events-none bg-gradient-to-r ${fadeFrom} to-transparent`}
            />
          )}
          {canScrollRight && (
            <div
              className={`hidden md:block absolute right-0 top-0 bottom-4 w-16 z-10 pointer-events-none bg-gradient-to-l ${fadeFrom} to-transparent`}
            />
          )}

          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 px-4 md:px-6 scroll-px-4 md:scroll-px-6 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {displayReviews.map((r, i) => (
              <blockquote
                key={`${r.authorName}-${i}`}
                className={`${cardClass} snap-start flex-shrink-0 w-[85vw] sm:w-[360px] md:w-[400px] flex flex-col`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className={`font-semibold ${nameText}`}>{r.authorName}</span>
                  <img
                    src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                    alt="Google"
                    className="h-4"
                  />
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(r.rating)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p
                  className={`${bodyText} text-sm leading-relaxed mb-3 ${
                    r.text.length > 300 && !openReviews[i] ? 'line-clamp-6' : ''
                  }`}
                >
                  {keepLastWordsTogether(r.text)}
                </p>
                {r.text.length > 300 && (
                  <button
                    type="button"
                    aria-expanded={Boolean(openReviews[i])}
                    onClick={() => setOpenReviews((o) => ({ ...o, [i]: !o[i] }))}
                    className={`self-start -mt-1 mb-3 min-h-[2.75rem] text-sm font-semibold underline underline-offset-4 hover:no-underline ${nameText}`}
                  >
                    {openReviews[i] ? 'Show less' : 'Read more'}
                  </button>
                )}
                <div className="flex-1" />
                {r.relativeTime && (
                  <div className={`${relText} text-xs`}>{r.relativeTime}</div>
                )}
              </blockquote>
            ))}
          </div>
        </div>

        <div className="text-center mt-6">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
              isLight ? 'text-[#0B0B0C] underline underline-offset-4 hover:no-underline' : 'text-glacier-grey hover:text-glacier-grey-light'
            }`}
          >
            Read all {displayTotal} reviews on Google →
          </a>
        </div>
      </div>
    </section>
  )
}
