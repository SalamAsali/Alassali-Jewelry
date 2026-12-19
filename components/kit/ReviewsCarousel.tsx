'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { SITE_CONFIG, OAKVILLE_LOCATION } from '@/lib/seo/siteConfig'
import type { GoogleReview } from '@/lib/reviews/googlePlaces'
import type { City } from '@/lib/locations'

// Same curated Toronto quotes the site has always fallen back to.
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
  city?: City
  reviews?: GoogleReview[]
  rating?: number
  totalReviews?: number
  heading?: string
  tone?: 'ink' | 'paper'
}

function Stars({ n, className = 'h-4 w-4' }: { n: number; className?: string }) {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} className={`${className} fill-[#E8B84A] text-[#E8B84A]`} />
      ))}
    </span>
  )
}

function ReviewCard({ r, ink }: { r: GoogleReview; ink: boolean }) {
  const [open, setOpen] = useState(false)
  const [clamped, setClamped] = useState(false)
  const textRef = useRef<HTMLParagraphElement | null>(null)

  useEffect(() => {
    const el = textRef.current
    if (el) setClamped(el.scrollHeight > el.clientHeight + 2)
  }, [])

  return (
    <blockquote
      className={`flex w-[84vw] shrink-0 snap-start flex-col rounded-3xl p-7 sm:w-[380px] ${
        ink ? 'card-ink' : 'card-paper'
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <Stars n={r.rating} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
          alt="Google"
          width={46}
          height={15}
          loading="lazy"
          className={`h-4 w-auto ${ink ? 'opacity-90' : ''}`}
        />
      </div>
      <p
        ref={textRef}
        className={`flex-1 text-[0.95rem] leading-relaxed ${ink ? 'text-mist-200' : 'text-umber-700'} ${
          open ? '' : 'line-clamp-6'
        }`}
      >
        {r.text}
      </p>
      {clamped && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`mt-3 self-start text-xs font-semibold uppercase tracking-[0.16em] ${ink ? 'text-gold' : 'text-gold-deep'}`}
          aria-expanded={open}
        >
          {open ? 'Show less' : 'Read more'}
        </button>
      )}
      <footer className={`mt-6 flex items-center gap-3 border-t pt-5 ${ink ? 'border-white/10' : 'border-paper-300'}`}>
        {/* Initial drawn with CSS content so it adds no text to the page. */}
        <span
          aria-hidden="true"
          data-initial={r.authorName.trim().charAt(0).toUpperCase()}
          className={`flex h-9 w-9 items-center justify-center rounded-full font-heading text-lg before:content-[attr(data-initial)] ${
            ink ? 'bg-gold/15 text-gold-light' : 'bg-gold/15 text-gold-ink'
          }`}
        />
        <span className="flex flex-col">
          <span className={`font-semibold ${ink ? 'text-[#F7F2E8]' : 'text-umber'}`}>{r.authorName}</span>
          {r.relativeTime && <span className={`text-xs ${ink ? 'text-mist-400' : 'text-umber-500'}`}>{r.relativeTime}</span>}
        </span>
      </footer>
    </blockquote>
  )
}

export default function ReviewsCarousel({
  city = 'toronto',
  reviews,
  rating,
  totalReviews,
  heading = 'What Our Toronto Clients Say',
  tone = 'paper',
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)
  const [progress, setProgress] = useState(0)

  // Named Toronto customers are never shown on another location's page.
  const displayReviews = reviews && reviews.length > 0 ? reviews : city === 'toronto' ? FALLBACK_REVIEWS : []
  const profileUrl = city === 'oakville' ? OAKVILLE_LOCATION.googleBusinessUrl : SITE_CONFIG.social.googleBusiness
  const displayRating = rating ?? 5.0
  const displayTotal = totalReviews ?? SITE_CONFIG.aggregateRating.reviewCount
  const ink = tone === 'ink'

  const update = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft < max - 4)
    setProgress(max > 0 ? el.scrollLeft / max : 1)
  }, [])

  useEffect(() => {
    update()
    const el = scrollRef.current
    if (!el) return
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  if (displayReviews.length === 0) return null

  const by = (d: number) => {
    const el = scrollRef.current
    if (!el) return
    const card = el.querySelector('blockquote') as HTMLElement | null
    el.scrollBy({ left: d * ((card?.offsetWidth ?? 380) + 20), behavior: 'smooth' })
  }

  const arrow = `flex h-12 w-12 items-center justify-center rounded-full border transition-all disabled:opacity-30 ${
    ink ? 'border-white/15 text-mist hover:border-gold hover:text-gold-light' : 'border-umber/20 text-umber hover:border-gold-deep hover:text-gold-deep'
  }`

  return (
    <section className={`relative overflow-hidden py-20 sm:py-28 ${ink ? 'surface-ink' : 'surface-paper-2'}`}>
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <Stars n={5} />
              <span className={`text-sm font-semibold ${ink ? 'text-[#F7F2E8]' : 'text-umber'}`}>
                {displayRating.toFixed(1)} · {displayTotal} Google reviews
              </span>
            </div>
            <h2 className={`h-section ${ink ? 'text-[#F7F2E8]' : 'text-umber'}`}>{heading}</h2>
          </div>
          <div className="hidden gap-3 md:flex" aria-hidden={displayReviews.length < 3}>
            <button type="button" onClick={() => by(-1)} disabled={!canLeft} aria-label="Previous reviews" className={arrow}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => by(1)} disabled={!canRight} aria-label="Next reviews" className={arrow}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        // scroll-padding matches the side padding, so the first card is already
        // on a snap point and nothing moves on load. With no scroll-padding (and
        // smooth scrolling on this element) the row glided 20px into place as the
        // page painted; Chrome counts that as scrolling and stops measuring
        // Largest Contentful Paint, which left these pages with no LCP at all.
        className="scrollbar-hide mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-5 px-5 pb-2 sm:scroll-pl-8 sm:px-8 lg:scroll-pl-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))] lg:px-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))]"
        tabIndex={0}
        aria-label="Google reviews"
      >
        {displayReviews.map((r, i) => (
          <ReviewCard key={`${r.authorName}-${i}`} r={r} ink={ink} />
        ))}
        <div className="w-1 shrink-0" aria-hidden="true" />
      </div>

      <div className="wrap mt-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className={`h-px w-full max-w-xs overflow-hidden rounded ${ink ? 'bg-white/10' : 'bg-umber/10'}`} aria-hidden="true">
          <div className="h-full bg-gold transition-[width] duration-300" style={{ width: `${Math.max(12, progress * 100)}%` }} />
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`link-arrow text-sm ${ink ? 'text-gold-light hover:text-white' : 'text-gold-ink hover:text-umber'}`}
        >
          Read all {displayTotal} reviews on Google →
        </a>
      </div>
    </section>
  )
}
