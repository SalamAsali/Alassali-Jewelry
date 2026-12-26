'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'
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

/**
 * A long review shows its opening sentences and opens on tap. The cut is only
 * ever made at the end of a sentence, never inside a word or a sentence, and
 * the rest stays in the page, word for word.
 */
function splitAtSentence(text: string, limit = 230): [string, string] {
  if (text.length <= limit + 70) return [text, '']
  const ends = [...text.matchAll(/[.!?…]+["'”’)\]]*(?=\s)/g)].map((m) => (m.index ?? 0) + m[0].length)
  // the last sentence end before the limit, or failing that the first one after it
  const before = ends.filter((e) => e >= 80 && e <= limit)
  const cut = before.length ? before[before.length - 1] : ends.find((e) => e > limit)
  if (!cut || text.length - cut < 40) return [text, '']
  return [text.slice(0, cut), text.slice(cut).trimStart()]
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
  // Long reviews show their first lines; a tap opens the rest. The full text is
  // always in the page, word for word.
  const [openReviews, setOpenReviews] = useState<Record<number, boolean>>({})
  // Phones show the first two reviews; one tap shows them all.
  const [showAll, setShowAll] = useState(false)

  // FALLBACK_REVIEWS are named Toronto customers. Never show them on another
  // location's page — an empty strip is correct there, a borrowed one is not.
  const sourceReviews =
    reviews && reviews.length > 0 ? reviews : city === 'toronto' ? FALLBACK_REVIEWS : []

  // A review left as stars with no words has nothing to read. It still counts
  // in the rating and the total above; it is not drawn as an empty card.
  const displayReviews = sourceReviews.filter((r) => r.text && r.text.trim().length > 0)

  const profileUrl =
    city === 'oakville' ? OAKVILLE_LOCATION.googleBusinessUrl : SITE_CONFIG.social.googleBusiness

  const displayRating = rating ?? 5.0
  const displayTotal = totalReviews ?? SITE_CONFIG.aggregateRating.reviewCount

  // Nothing truthful to show for this location yet — an empty strip is
  // correct here; borrowing another location's reviews is not.
  if (displayReviews.length === 0) return null

  // Every review is in view: a wall of cards, no row to swipe and no arrows.
  return (
    <section id="reviews" className={`rv ${variant === 'light' ? 'rv--light' : 'rv--dark'}`}>
      <div className="wrap">
        <header className="rv__head">
          <h2 className="rv__h2">{heading}</h2>
          <p className="rv__score">
            <span className="rv__stars" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} width={16} height={16} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span>
              {displayRating.toFixed(1)} · {displayTotal} Google reviews
            </span>
          </p>
        </header>

        <div className="rv__wall" data-count={Math.min(displayReviews.length, 6)} data-all={showAll}>
          {displayReviews.map((r, i) => {
            const [head, rest] = splitAtSentence(r.text)
            const open = Boolean(openReviews[i])
            return (
              <blockquote key={`${r.authorName}-${i}`} className={i > 1 ? 'rv__card rv__card--more' : 'rv__card'}>
                <span className="rv__stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
                  {[...Array(r.rating)].map((_, s) => (
                    <Star key={s} width={16} height={16} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  ))}
                </span>
                <p className="rv__text">
                  {rest ? head : keepLastWordsTogether(head)}
                  {rest ? <span hidden={!open}> {rest}</span> : null}
                </p>
                {rest ? (
                  <button
                    type="button"
                    className="rv__more"
                    aria-expanded={open}
                    onClick={() => setOpenReviews((o) => ({ ...o, [i]: !o[i] }))}
                  >
                    {open ? 'Show less' : 'Read more'}
                  </button>
                ) : null}
                <footer className="rv__by">
                  <span className="rv__name">{r.authorName}</span>
                  <img
                    src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                    alt="Google"
                    className="rv__g"
                    width={49}
                    height={16}
                    loading="lazy"
                  />
                  {r.relativeTime && <span className="rv__when">{r.relativeTime}</span>}
                </footer>
              </blockquote>
            )
          })}
        </div>

        {displayReviews.length > 2 && !showAll ? (
          <button type="button" className="btn btn--ink-line rv__showall" onClick={() => setShowAll(true)}>
            Show all {displayReviews.length} reviews
          </button>
        ) : null}

        <p className="rv__all">
          <a href={profileUrl} target="_blank" rel="noopener noreferrer">
            Read all {displayTotal} reviews on Google
          </a>
        </p>
      </div>
    </section>
  )
}
