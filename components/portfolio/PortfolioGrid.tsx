'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'

// Sanity images are served via cdn.sanity.io. Appending width/format params
// delivers optimised modern format (WebP), compression, and a width matched
// to the actual card size. Non-Sanity URLs flow through unchanged.
function buildSanitySrc(url: string | undefined, width: number): string | undefined {
  if (!url) return url
  if (/cdn\.sanity\.io/.test(url)) {
    const sep = url.includes('?') ? '&' : '?'
    return `${url}${sep}w=${width}&auto=format&q=75`
  }
  return url
}

function buildSrcSet(url: string | undefined): string | undefined {
  if (!url || !/cdn\.sanity\.io/.test(url)) return undefined
  return [400, 600, 800, 1200].map((w) => `${buildSanitySrc(url, w)} ${w}w`).join(', ')
}

// Grid layout: full-width on mobile, 2 columns ≥640px, 3 columns ≥1024px,
// container max-width caps at ~1280px so each card is ~400px wide on desktop.
const CARD_SIZES = '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'

export type PortfolioGridItem = {
  id: string
  name: string
  category: string
  /** Primary image URL (kept for backward compatibility with FALLBACK_ITEMS). */
  image: string
  /**
   * Full ordered list of images for the card. When omitted the card falls
   * back to `[image]`. When length > 1 the card renders as a carousel:
   * left/right arrows + auto-rotate every 3s while the card is visible.
   */
  images?: string[]
  /**
   * Photos and videos in the exact order set in Sanity, first slide first.
   * Only set when the piece has at least one video; photo-only pieces use
   * `images` and PhotoPortfolioCard.
   */
  slides?: CardSlide[]
}

export type CardSlide =
  | { kind: 'image'; src: string }
  | { kind: 'video'; url: string; poster?: string; mimeType?: string }

type Props = {
  items: PortfolioGridItem[]
  categories: string[]
}

type ViewerSlide = { kind: 'image'; src: string } | { kind: 'video'; url: string; poster?: string }

/** "+ View" pill, bottom right of a card, that opens the full screen viewer. */
function ExpandButton({ name, onOpen }: { name: string; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onOpen()
      }}
      aria-label={`Open ${name} full screen`}
      aria-haspopup="dialog"
      className="absolute bottom-2 right-2 z-20 h-10 pl-3 pr-4 rounded-full bg-white text-soft-black shadow-lg ring-1 ring-black/10 hover:bg-glacier-grey-light flex items-center gap-1.5 whitespace-nowrap text-sm font-bold uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-soft-black focus:ring-offset-2 focus:ring-offset-white"
    >
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span aria-hidden="true">View</span>
    </button>
  )
}

/**
 * Full screen viewer for one piece. Shows each photo or the video whole
 * (object-contain) at any screen size, keeps the piece's slides, and closes
 * with the close button, Escape or a tap on the backdrop. Focus moves into
 * the dialog, Tab stays inside it, and focus returns to the plus button on
 * close. Page scrolling is locked while it is open.
 */
function PortfolioViewer({
  name,
  slides,
  startIndex,
  onClose,
}: {
  name: string
  slides: ViewerSlide[]
  startIndex: number
  onClose: () => void
}) {
  const [index, setIndex] = useState(startIndex)
  const [reducedMotion, setReducedMotion] = useState(false)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const touchX = useRef<number | null>(null)
  const total = slides.length
  const go = (n: number) => setIndex(((n % total) + total) % total)

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowRight' && total > 1) {
        go(index + 1)
      } else if (e.key === 'ArrowLeft' && total > 1) {
        go(index - 1)
      } else if (e.key === 'Tab' && dialogRef.current) {
        const f = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('button, video[controls], [href], [tabindex]:not([tabindex="-1"])')
        )
        if (f.length === 0) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const slide = slides[index]
  const navBtn =
    'absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-2xl leading-none transition-colors focus:outline-none focus:ring-2 focus:ring-white/70'

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${name}, full screen`}
      className="fixed inset-0 z-[100] bg-black/95 flex flex-col"
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(e) => {
        const start = touchX.current
        touchX.current = null
        const end = e.changedTouches[0]?.clientX
        if (start == null || end == null || total < 2) return
        const dx = end - start
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5 text-white" onClick={(e) => e.stopPropagation()}>
        <span className="text-sm font-semibold tracking-wide" aria-live="polite">
          {total > 1 ? `${index + 1} of ${total}` : ''}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close full screen view"
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white/70"
        >
          <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center px-3 py-3 sm:px-16 sm:py-4">
        <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
          {slide.kind === 'image' ? (
            <img
              key={slide.src}
              src={buildSanitySrc(slide.src, 2000)}
              alt={`${name}, image ${index + 1} of ${total}`}
              className="max-w-full max-h-full w-auto h-auto object-contain select-none"
            />
          ) : (
            <video
              key={slide.url}
              src={slide.url}
              poster={slide.poster ? buildSanitySrc(slide.poster, 1200) : undefined}
              muted
              loop
              playsInline
              autoPlay={!reducedMotion}
              controls
              aria-label={`${name} video`}
              className="max-w-full max-h-full w-auto h-auto object-contain"
            />
          )}
        </div>
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(index - 1)
              }}
              aria-label="Previous slide"
              className={`${navBtn} left-2 sm:left-4`}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(index + 1)
              }}
              aria-label="Next slide"
              className={`${navBtn} right-2 sm:right-4`}
            >
              ›
            </button>
          </>
        )}
      </div>

      <p
        className="px-6 pb-5 pt-1 text-center text-white text-base sm:text-lg font-semibold leading-tight text-balance"
        style={{ fontFamily: 'var(--font-heading)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {name}
      </p>
    </div>,
    document.body
  )
}

/**
 * Single portfolio card. Visually identical to the original single-image card
 * — same border, aspect-square, hover overlay. The only new behaviour kicks
 * in when `images.length > 1`:
 *   - left/right arrow buttons positioned at the vertical centre of the image
 *   - auto-advance the active image every 3000ms while the card is intersecting
 *     the viewport (paused otherwise, and paused for 6s after a manual nav)
 *   - thin progress dots at the bottom of the image to show position
 */
function PhotoPortfolioCard({ item }: { item: PortfolioGridItem }) {
  const images =
    item.images && item.images.length > 0 ? item.images : [item.image]
  const total = images.length
  const isCarousel = total > 1

  const [index, setIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [pauseUntil, setPauseUntil] = useState(0)
  const [viewerOpen, setViewerOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  // IntersectionObserver — only count as "visible" while at least 25% of the
  // card is on screen. That keeps a row of off-screen cards from racing in
  // the background.
  useEffect(() => {
    if (!isCarousel || !ref.current) return
    const el = ref.current
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [isCarousel])

  // Auto-advance every 3s while visible. Manual navigation pauses for 6s.
  useEffect(() => {
    if (!isCarousel || !isVisible || viewerOpen) return
    const tick = () => {
      if (Date.now() < pauseUntil) return
      setIndex((i) => (i + 1) % total)
    }
    const id = window.setInterval(tick, 3000)
    return () => window.clearInterval(id)
  }, [isCarousel, isVisible, total, pauseUntil, viewerOpen])

  const goTo = (next: number) => {
    setIndex(((next % total) + total) % total)
    setPauseUntil(Date.now() + 6000)
  }

  return (
    <div ref={ref} className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg border-4 border-soft-black shadow-lg">
        <div className="aspect-square overflow-hidden bg-white relative">
          {images.map((src, i) => (
            <img
              key={src + i}
              src={buildSanitySrc(src, 800)}
              srcSet={buildSrcSet(src)}
              sizes={CARD_SIZES}
              alt={item.name}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
                i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}
        </div>

        {/* Hover overlay with name — identical to original */}
        <div className="absolute inset-0 bg-gradient-to-t from-soft-black/90 via-soft-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end px-5 pt-5 pb-14 pointer-events-none">
          <h3
            className="text-lg max-[419px]:text-base font-semibold text-white leading-tight text-balance"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {item.name}
          </h3>
        </div>

        {/* Carousel chrome — only when 2+ images */}
        {isCarousel && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                goTo(index - 1)
              }}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-soft-black/70 hover:bg-soft-black text-white flex items-center justify-center text-lg leading-none transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                goTo(index + 1)
              }}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-soft-black/70 hover:bg-soft-black text-white flex items-center justify-center text-lg leading-none transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              ›
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    goTo(i)
                  }}
                  aria-label={`Show image ${i + 1} of ${total}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index
                      ? 'w-6 bg-white'
                      : 'w-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <ExpandButton name={item.name} onOpen={() => setViewerOpen(true)} />
      </div>
      {viewerOpen && (
        <PortfolioViewer
          name={item.name}
          slides={images.map((src) => ({ kind: 'image' as const, src }))}
          startIndex={index}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </div>
  )
}

/** Picks the card for an item: photo-only pieces keep the original card. */
function PortfolioCard({ item }: { item: PortfolioGridItem }) {
  return item.slides?.some((sl) => sl.kind === 'video') ? (
    <VideoPortfolioCard item={item} />
  ) : (
    <PhotoPortfolioCard item={item} />
  )
}


/**
 * Card for a piece with a video. Same frame, hover overlay, arrows and dots
 * as PhotoPortfolioCard, plus:
 *   - videos sit wherever they are in the Sanity list: muted, looping, playsInline, poster image; each
 *     source is only attached once the card is near the viewport, and it only
 *     plays while it is the active slide and the card is on screen
 *   - people who ask for reduced motion get native controls instead of autoplay
 *   - the card holds on the video slide instead of rotating past it
 *   - scroll hints: a slide counter ("2 of 5") and, on the video slide, the
 *     next photo peeking in from the right edge
 *   - swipe left/right on touch screens
 */
function VideoPortfolioCard({ item }: { item: PortfolioGridItem }) {
  const slides = item.slides ?? []
  const total = slides.length
  // Poster for a video: its own poster, else the nearest photo before it.
  const posterFor = (i: number): string | undefined => {
    const sl = slides[i]
    if (sl?.kind === 'video' && sl.poster) return sl.poster
    for (let j = i - 1; j >= 0; j--) {
      const prev = slides[j]
      if (prev.kind === 'image') return prev.src
    }
    return item.image
  }

  const [index, setIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isNear, setIsNear] = useState(false)
  const [pauseUntil, setPauseUntil] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [viewerOpen, setViewerOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map())
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Visible: 25% on screen (drives rotation and playback). Near: within
  // ~400px of the viewport (drives when the video file starts loading).
  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const visible = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.25 }
    )
    const near = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setIsNear(true)
      },
      { rootMargin: '400px 0px' }
    )
    visible.observe(el)
    near.observe(el)
    return () => {
      visible.disconnect()
      near.disconnect()
    }
  }, [])

  const onVideo = slides[index]?.kind === 'video'

  // Auto-advance like the photo cards, but hold on any video slide.
  useEffect(() => {
    if (!isVisible || onVideo || viewerOpen) return
    const tick = () => {
      if (Date.now() < pauseUntil) return
      setIndex((i) => (slides[i]?.kind === 'video' ? i : (i + 1) % total))
    }
    const id = window.setInterval(tick, 3000)
    return () => window.clearInterval(id)
  }, [isVisible, onVideo, total, pauseUntil, viewerOpen, slides])

  // Only the active video plays, and only while the card is on screen.
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (i === index && isVisible && isNear && !reducedMotion && !viewerOpen) {
        v.play().catch(() => {
          /* autoplay refused: the poster stays */
        })
      } else {
        v.pause()
      }
    })
  }, [index, isVisible, isNear, reducedMotion, viewerOpen])

  const goTo = (next: number) => {
    setIndex(((next % total) + total) % total)
    setPauseUntil(Date.now() + 6000)
  }

  const nextSlide = slides[index + 1]
  const showPeek = onVideo && nextSlide?.kind === 'image'

  return (
    <div ref={ref} className="group cursor-pointer">
      <div
        className="relative overflow-hidden rounded-lg border-4 border-soft-black shadow-lg"
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null
        }}
        onTouchEnd={(e) => {
          const start = touchX.current
          touchX.current = null
          const end = e.changedTouches[0]?.clientX
          if (start == null || end == null) return
          const dx = end - start
          if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1))
        }}
      >
        <div className="aspect-square overflow-hidden bg-white relative">
          {slides.map((slide, i) =>
            slide.kind === 'image' ? (
              <img
                key={slide.src + i}
                src={buildSanitySrc(slide.src, 800)}
                srcSet={buildSrcSet(slide.src)}
                sizes={CARD_SIZES}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
                  i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            ) : (
              <div
                key={'video' + i + slide.url}
                className={`absolute inset-0 overflow-hidden bg-soft-black transition-opacity duration-500 ${
                  i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                {/* Blurred poster fills the square behind the clip, so a portrait
                    or landscape video shows whole (object-contain) without bars. */}
                <img
                  src={buildSanitySrc(posterFor(i), 400)}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-60"
                />
                <video
                  ref={(el) => {
                    if (el) videoRefs.current.set(i, el)
                    else videoRefs.current.delete(i)
                  }}
                  src={isNear ? slide.url : undefined}
                  poster={buildSanitySrc(posterFor(i), 800)}
                  muted
                  loop
                  playsInline
                  preload={isNear ? 'metadata' : 'none'}
                  controls={reducedMotion && i === index}
                  aria-label={`${item.name} video`}
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </div>
            )
          )}

          {/* Next photo peeking in from the right edge while the video plays */}
          {showPeek && nextSlide?.kind === 'image' && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                goTo(index + 1)
              }}
              aria-label="Show next image"
              className="absolute top-0 bottom-14 right-0 w-[14%] z-[5] overflow-hidden border-l-2 border-white/80 shadow-[-8px_0_16px_rgba(0,0,0,0.35)]"
            >
              <img
                src={buildSanitySrc(nextSlide.src, 400)}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-[700%] max-w-none object-cover object-left"
              />
            </button>
          )}
        </div>

        {/* Hover overlay with name, same as the photo card, but above the peek strip */}
        <div className="absolute inset-0 z-[6] bg-gradient-to-t from-soft-black/90 via-soft-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end px-5 pt-5 pb-14 pointer-events-none">
          <h3
            className="text-lg max-[419px]:text-base font-semibold text-white leading-tight text-balance"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {item.name}
          </h3>
        </div>

        {/* Slide counter */}
        <div
          className="absolute top-3 right-3 z-10 rounded-full bg-soft-black/70 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white pointer-events-none"
          aria-live="polite"
        >
          {index + 1} of {total}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            goTo(index - 1)
          }}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-soft-black/70 hover:bg-soft-black text-white flex items-center justify-center text-lg leading-none transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            goTo(index + 1)
          }}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-soft-black/70 hover:bg-soft-black text-white flex items-center justify-center text-lg leading-none transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
        >
          ›
        </button>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                goTo(i)
              }}
              aria-label={`Show ${slide.kind === 'video' ? 'video' : 'image'}, ${i + 1} of ${total}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        <ExpandButton name={item.name} onOpen={() => setViewerOpen(true)} />
      </div>
      {viewerOpen && (
        <PortfolioViewer
          name={item.name}
          slides={slides.map((sl, i) =>
            sl.kind === 'video' ? { kind: 'video' as const, url: sl.url, poster: posterFor(i) } : sl
          )}
          startIndex={index}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </div>
  )
}

// Bespoke landing pages drive most portfolio traffic. When a visitor arrives
// from one of them (or lands on /portfolio?category=Rings directly), pre-
// select the matching filter so they see the work they came to see without
// hunting for it.
const BESPOKE_SLUG_TO_CATEGORY: Record<string, string> = {
  'engagement-rings': 'Engagement Rings',
  'wedding-bands': 'Wedding Bands',
  rings: 'Rings',
  pendants: 'Pendants',
  chains: 'Chains',
  bracelets: 'Bracelets',
  grillz: 'Grillz',
  // /custom-earrings-toronto exists but the portfolio has no Earrings
  // category yet — fall through to 'All' until one is added.
}

// Canonical order mirrors the Bespoke nav menu so filter chips read in the
// same sequence everywhere on the site. 'All' always leads. Anything not in
// the canonical list (future categories the editor adds) falls in after
// the known set, preserving its current order from Sanity.
const CANONICAL_CATEGORY_ORDER = [
  'Engagement Rings',
  'Wedding Bands',
  'Rings',
  'Pendants',
  'Chains',
  'Earrings',
  'Bracelets',
  'Grillz',
]

function sortCategories(categories: string[]): string[] {
  const all = categories.filter((c) => c === 'All')
  const known = CANONICAL_CATEGORY_ORDER.filter((c) => categories.includes(c))
  const knownSet = new Set([...all, ...known])
  const rest = categories.filter((c) => !knownSet.has(c))
  return [...all, ...known, ...rest]
}

function resolveInitialCategory(categories: string[]): string {
  if (typeof window === 'undefined') return 'All'

  const lookup = (target: string) =>
    categories.find((c) => c.toLowerCase() === target.toLowerCase())

  // 1) Explicit query param wins — supports deep links and shareable URLs.
  const fromQuery = new URLSearchParams(window.location.search).get('category')
  if (fromQuery) {
    const match = lookup(fromQuery)
    if (match) return match
  }

  // 2) Otherwise infer from the referrer path. document.referrer is empty
  //    when the navigation came from a different-origin link or when the
  //    referrer policy strips it, in which case we just stay on 'All'.
  try {
    const ref = document.referrer
    if (ref) {
      const path = new URL(ref).pathname
      const m = path.match(/^\/custom-([a-z-]+)-toronto\/?$/)
      if (m) {
        const target = BESPOKE_SLUG_TO_CATEGORY[m[1]]
        if (target) {
          const match = lookup(target)
          if (match) return match
        }
      }
    }
  } catch {
    /* malformed referrer URL — fall through */
  }

  return 'All'
}

/**
 * Floating pill-shaped filter that drops into view once the primary filter
 * scrolls off the screen, and recedes when it comes back. Tap → upward-
 * expanding panel with the full category list. Matches the brand palette
 * (soft-black surface, white text, glacier-grey eyebrow) and mirrors the
 * mobile dropdown's interaction model.
 */
function FloatingFilter({
  categories,
  active,
  onChange,
}: {
  categories: string[]
  active: string
  onChange: (cat: string) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e: MouseEvent | TouchEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('mousedown', onPointer)
    window.addEventListener('touchstart', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onPointer)
      window.removeEventListener('touchstart', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 80, opacity: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[min(92vw,22rem)]"
    >
      <div ref={ref} className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="group w-full flex items-center justify-between gap-3 bg-soft-black text-white px-5 py-3.5 rounded-full shadow-2xl ring-1 ring-charcoal/40 hover:ring-glacier-grey/60 transition-all"
        >
          <span className="flex items-center gap-2">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              aria-hidden
              className="text-glacier-grey-light"
            >
              <path
                d="M2 3.5h12M4 8h8M6 12.5h4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span
              className="text-[10px] tracking-[0.25em] text-stone uppercase"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Filter
            </span>
            <span className="text-sm uppercase tracking-wider font-semibold">
              {active}
            </span>
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            aria-hidden
            className={`text-stone transition-transform duration-300 ${
              open ? 'rotate-0' : 'rotate-180'
            }`}
          >
            <path
              d="M3 6l5 5 5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <AnimatePresence>
          {open && (
            <motion.ul
              role="listbox"
              aria-label="Filter by category"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18 }}
              className="absolute left-0 right-0 bottom-full mb-2 z-50 bg-soft-black text-white rounded-2xl shadow-2xl ring-1 ring-charcoal/40 overflow-hidden max-h-[60vh] overflow-y-auto"
            >
              {categories.map((cat, i) => {
                const isActive = cat === active
                return (
                  <li key={cat} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(cat)
                        setOpen(false)
                      }}
                      className={`w-full text-left px-5 py-3 text-sm uppercase tracking-wider font-semibold transition-colors ${
                        isActive
                          ? 'bg-charcoal text-white'
                          : 'text-stone hover:bg-charcoal hover:text-white'
                      } ${
                        i !== categories.length - 1
                          ? 'border-b border-charcoal/40'
                          : ''
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        <span>{cat}</span>
                        {isActive && (
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 16 16"
                            aria-hidden
                          >
                            <path
                              d="M3 8l3 3 7-7"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function PortfolioGrid({ items, categories: rawCategories }: Props) {
  // Sort to brand-canonical order before we use the list anywhere downstream.
  const categories = sortCategories(rawCategories)

  // Always boot with 'All' so the SSR HTML matches the first client render
  // (hydration safety). On the next tick, swap to the referrer-inferred one
  // so visitors from a bespoke page see their category already selected.
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileRef = useRef<HTMLDivElement | null>(null)

  // Floating filter visibility: true once the primary filter row has scrolled
  // out of the viewport.
  const [floatingShown, setFloatingShown] = useState(false)
  const primaryFilterRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const inferred = resolveInitialCategory(categories)
    if (inferred !== 'All') setActiveCategory(inferred)
    // run once on mount — categories list is stable through the page render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Toggle the floating filter when the primary filter leaves/enters the view.
  useEffect(() => {
    const el = primaryFilterRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setFloatingShown(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Close the mobile dropdown when clicking outside it or pressing Escape.
  useEffect(() => {
    if (!mobileOpen) return
    const onPointer = (e: MouseEvent | TouchEvent) => {
      if (!mobileRef.current?.contains(e.target as Node)) setMobileOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('mousedown', onPointer)
    window.addEventListener('touchstart', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onPointer)
      window.removeEventListener('touchstart', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory)

  return (
    <section className="py-6 lg:py-24 bg-white relative overflow-hidden">
      <div className="section-container relative z-10">
        <div
          ref={primaryFilterRef}
          className="mb-6 lg:mb-16 max-w-4xl mx-auto"
        >
          {/* Mobile / tablet: branded dropdown */}
          <div
            ref={mobileRef}
            className="relative lg:hidden max-w-sm mx-auto"
          >
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={mobileOpen}
              className="w-full flex items-center justify-between gap-3 bg-soft-black text-white px-5 py-3.5 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <span className="flex items-center gap-2">
                <span
                  className="text-[10px] tracking-[0.25em] text-stone uppercase"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Filter
                </span>
                <span className="text-sm uppercase tracking-wider font-semibold">
                  {activeCategory}
                </span>
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                aria-hidden
                className={`text-stone transition-transform duration-300 ${
                  mobileOpen ? 'rotate-180' : ''
                }`}
              >
                <path
                  d="M3 6l5 5 5-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <AnimatePresence>
              {mobileOpen && (
                <motion.ul
                  role="listbox"
                  aria-label="Filter by category"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 right-0 top-full mt-2 z-30 bg-soft-black text-white rounded-lg shadow-2xl ring-1 ring-charcoal/40 overflow-hidden"
                >
                  {categories.map((cat, i) => {
                    const isActive = cat === activeCategory
                    return (
                      <li key={cat} role="option" aria-selected={isActive}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveCategory(cat)
                            setMobileOpen(false)
                          }}
                          className={`w-full text-left px-5 py-3 text-sm uppercase tracking-wider font-semibold transition-colors ${
                            isActive
                              ? 'bg-charcoal text-white'
                              : 'text-stone hover:bg-charcoal hover:text-white'
                          } ${
                            i !== categories.length - 1
                              ? 'border-b border-charcoal/40'
                              : ''
                          }`}
                        >
                          <span className="flex items-center justify-between">
                            <span>{cat}</span>
                            {isActive && (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                aria-hidden
                              >
                                <path
                                  d="M3 8l3 3 7-7"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop: original button row, unchanged */}
          <div className="hidden lg:flex justify-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-lg transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-soft-black text-white shadow-lg'
                    : 'bg-transparent text-charcoal border border-stone hover:bg-soft-black hover:text-white hover:border-soft-black hover:shadow-lg'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <PortfolioCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {floatingShown && (
          <FloatingFilter
            categories={categories}
            active={activeCategory}
            onChange={setActiveCategory}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
