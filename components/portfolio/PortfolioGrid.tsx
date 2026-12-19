'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, X, ArrowRight, Images } from 'lucide-react'

// Sanity images are served via cdn.sanity.io. These two helpers are kept
// exactly as before so every portfolio image keeps the URL Google already
// knows (src = …?w=800&w=800&auto=format&q=75).
function buildSanitySrc(url: string | undefined, width: number): string | undefined {
  if (!url) return url
  if (/cdn\.sanity\.io/.test(url)) {
    // Start from the bare asset URL. The loader's URL already carries ?w=800,
    // and Sanity honours the first w it sees, so appending another one left
    // every thumbnail at 800px wide whatever size the browser asked for.
    return `${url.split('?')[0]}?w=${width}&auto=format&fit=max&q=75`
  }
  return url
}

function buildSrcSet(url: string | undefined): string | undefined {
  if (!url || !/cdn\.sanity\.io/.test(url)) return undefined
  return [400, 600, 800, 1200].map((w) => `${buildSanitySrc(url, w)} ${w}w`).join(', ')
}

/** Large version for the viewer: clean URL, wider image. */
function bigSrc(url: string, w = 1600) {
  if (!/cdn\.sanity\.io/.test(url)) return url
  return `${url.split('?')[0]}?w=${w}&auto=format&fit=max&q=80`
}

const CARD_SIZES = '(min-width: 1024px) 380px, 50vw'

export type PortfolioGridItem = {
  id: string
  name: string
  category: string
  /** Primary image URL (kept for backward compatibility with FALLBACK_ITEMS). */
  image: string
  /** Full ordered list of images for the item (primary first). */
  images?: string[]
}

type Props = {
  items: PortfolioGridItem[]
  categories: string[]
}

// Canonical order mirrors the Bespoke nav menu so filter chips read in the
// same sequence everywhere on the site. 'All' always leads.
const CANONICAL_CATEGORY_ORDER = ['Engagement Rings', 'Wedding Bands', 'Rings', 'Pendants', 'Chains', 'Earrings', 'Bracelets', 'Grillz']

const CATEGORY_TO_TYPE: Record<string, string> = {
  'Engagement Rings': 'engagement-rings',
  'Wedding Bands': 'wedding-bands',
  Rings: 'rings',
  Pendants: 'pendants',
  Chains: 'chains',
  Earrings: 'earrings',
  Bracelets: 'bracelets',
  Grillz: 'grillz',
}

const BESPOKE_SLUG_TO_CATEGORY: Record<string, string> = {
  'engagement-rings': 'Engagement Rings',
  'wedding-bands': 'Wedding Bands',
  rings: 'Rings',
  pendants: 'Pendants',
  chains: 'Chains',
  bracelets: 'Bracelets',
  grillz: 'Grillz',
}

function sortCategories(categories: string[]): string[] {
  const all = categories.filter((c) => c === 'All')
  const known = CANONICAL_CATEGORY_ORDER.filter((c) => categories.includes(c))
  const knownSet = new Set([...all, ...known])
  const rest = categories.filter((c) => !knownSet.has(c))
  return [...all, ...known, ...rest]
}

function resolveInitialCategory(categories: string[]): string {
  if (typeof window === 'undefined') return 'All'
  const lookup = (target: string) => categories.find((c) => c.toLowerCase() === target.toLowerCase())
  const fromQuery = new URLSearchParams(window.location.search).get('category')
  if (fromQuery) {
    const match = lookup(fromQuery)
    if (match) return match
  }
  try {
    const ref = document.referrer
    if (ref) {
      const path = new URL(ref).pathname
      const m = path.match(/^\/custom-([a-z-]+)-(?:toronto|oakville)\/?$/)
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

/* ------------------------------------------------------------------ */
/* Viewer                                                              */
/* ------------------------------------------------------------------ */

function Viewer({
  list,
  index,
  onClose,
  onIndex,
}: {
  list: PortfolioGridItem[]
  index: number
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const ref = useRef<HTMLDialogElement | null>(null)
  const [img, setImg] = useState(0)
  const touch = useRef<number | null>(null)
  const item = list[index]
  const images = item.images && item.images.length > 0 ? item.images : [item.image]

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
    return () => d?.close()
  }, [])
  useEffect(() => setImg(0), [index])

  const go = useCallback((d: number) => onIndex((index + d + list.length) % list.length), [index, list.length, onIndex])
  const goImg = useCallback((d: number) => setImg((i) => (i + d + images.length) % images.length), [images.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') (images.length > 1 && img < images.length - 1 ? goImg(1) : go(1))
      if (e.key === 'ArrowLeft') (images.length > 1 && img > 0 ? goImg(-1) : go(-1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, goImg, images.length, img])

  const type = CATEGORY_TO_TYPE[item.category]

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      aria-label={item.name}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-ink/95 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col text-mist">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="truncate text-xs uppercase tracking-[0.18em] text-mist-400">
            {index + 1} / {list.length} · {item.category}
          </p>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 hover:border-gold hover:text-gold-light">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current == null) return
            const dx = e.changedTouches[0].clientX - touch.current
            touch.current = null
            if (Math.abs(dx) > 50) (dx < 0 ? (images.length > 1 && img < images.length - 1 ? goImg(1) : go(1)) : (images.length > 1 && img > 0 ? goImg(-1) : go(-1)))
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={images[img]}
            src={bigSrc(images[img])}
            alt={item.name}
            className="max-h-full max-w-full animate-fade-in rounded-2xl object-contain"
          />
          <button type="button" onClick={() => go(-1)} aria-label="Previous piece" className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/60 hover:border-gold sm:flex">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next piece" className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/60 hover:border-gold sm:flex">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 px-4 pb-6 pt-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="min-w-0">
            <p className="font-heading text-2xl text-[#F7F2E8] sm:text-3xl">{item.name}</p>
            {images.length > 1 && (
              <div className="mt-3 flex justify-center gap-2 sm:justify-start">
                {images.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setImg(i)}
                    aria-label={`Show image ${i + 1} of ${images.length}`}
                    aria-current={i === img}
                    className={`h-12 w-12 overflow-hidden rounded-lg border ${i === img ? 'border-gold' : 'border-white/15 opacity-60 hover:opacity-100'}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={buildSanitySrc(src, 120)} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link href={type ? `/custom-form?type=${type}` : '/custom-form'} className="btn-gold shrink-0">
            Start a similar piece <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </dialog>
  )
}

/* ------------------------------------------------------------------ */
/* Grid                                                                */
/* ------------------------------------------------------------------ */

export default function PortfolioGrid({ items, categories: rawCategories }: Props) {
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: items.length }
    for (const it of items) c[it.category] = (c[it.category] ?? 0) + 1
    return c
  }, [items])
  // A category with no photographed pieces yet (earrings, today) would open an
  // empty grid, so its filter is left out until it has work to show.
  const categories = useMemo(
    () => sortCategories(rawCategories).filter((c) => c === 'All' || (counts[c] ?? 0) > 0),
    [rawCategories, counts],
  )
  // Always boot with 'All' so the SSR HTML matches the first client render.
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    const inferred = resolveInitialCategory(categories)
    if (inferred !== 'All') setActiveCategory(inferred)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const choose = (cat: string) => {
    setActiveCategory(cat)
    // Keep the filter in the address bar so a filtered view can be shared.
    const url = new URL(window.location.href)
    if (cat === 'All') url.searchParams.delete('category')
    else url.searchParams.set('category', cat)
    window.history.replaceState(null, '', url.toString())
  }

  const filteredItems = activeCategory === 'All' ? items : items.filter((item) => item.category === activeCategory)

  return (
    <section className="surface-paper relative pb-24">
      <div className="sticky top-[var(--header-h)] z-30 border-b border-paper-300 bg-paper/90 backdrop-blur-xl">
        <div className="scrollbar-hide wrap flex gap-2 overflow-x-auto py-3" role="group" aria-label="Filter by category">
          {categories.map((cat) => {
            const on = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => choose(cat)}
                aria-pressed={on}
                className={`flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[12px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                  on ? 'border-ink bg-ink text-gold-light' : 'border-paper-300 bg-paper-50 text-umber-700 hover:border-gold/60 hover:text-umber'
                }`}
              >
                {cat}
                <span
                  aria-hidden="true"
                  data-n={counts[cat] ?? 0}
                  className={`text-[11px] font-medium ${on ? 'text-mist-400' : 'text-umber-500'} before:content-[attr(data-n)]`}
                />
              </button>
            )
          })}
        </div>
      </div>

      <div className="wrap pt-8 sm:pt-12">
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {filteredItems.map((item, i) => {
            const images = item.images && item.images.length > 0 ? item.images : [item.image]
            return (
              <li key={item.id} className="group relative animate-fade-in">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="block w-full text-left after:absolute after:inset-0 after:content-['']"
                  aria-label={`View ${item.name}`}
                >
                  <span className="relative block overflow-hidden rounded-2xl bg-paper-200 ring-1 ring-paper-300 transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-35px_rgba(27,24,21,0.55)] sm:rounded-3xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={buildSanitySrc(images[0], 800)}
                      srcSet={buildSrcSet(images[0])}
                      sizes={CARD_SIZES}
                      alt={item.name}
                      loading={i < 6 ? 'eager' : 'lazy'}
                      fetchPriority={i === 0 ? 'high' : undefined}
                      decoding="async"
                      className="aspect-square w-full object-cover transition-transform duration-700 ease-jewel group-hover:scale-[1.05]"
                    />
                    {images.length > 1 && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink/75 px-2.5 py-1 text-[11px] font-semibold text-mist backdrop-blur" aria-hidden="true">
                        <Images className="h-3 w-3" />
                        <span data-n={images.length} className="before:content-[attr(data-n)]" />
                      </span>
                    )}
                  </span>
                </button>
                {/* h2: these names follow the page's h1 directly, so no heading level is skipped */}
                <h2 className="mt-3 px-1 font-heading text-lg leading-snug text-umber transition-colors group-hover:text-gold-deep sm:text-xl">{item.name}</h2>
              </li>
            )
          })}
        </ul>
      </div>

      {open !== null && filteredItems[open] && (
        <Viewer list={filteredItems} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
      )}
    </section>
  )
}
