'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import Image from 'next/image'
import Lightbox, { type LightboxHandle, type LightboxItem } from '@/components/ui/Lightbox'
import { loaderFor } from '@/lib/picLoader'
import type { PieceMedia, PortfolioPiece } from '@/lib/getCategoryPieces'

type Props = {
  pieces: PortfolioPiece[]
  /** Category names in the studio's order, without "All". */
  categories: string[]
}

type Photo = Extract<PieceMedia, { kind: 'photo' }>

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

/**
 * The portfolio: every piece big, in the studio's own order. One tile is one
 * piece. Tapping a tile opens that piece full screen with all of its photos
 * and videos in their own order; there is no separate View button. Tiles load
 * small pictures first, the rest as they come near, and a video is only
 * fetched once it is opened. Every name is in the server HTML and in view.
 */
export default function PortfolioWall({ pieces, categories }: Props) {
  const [active, setActive] = useState('All')
  const [opened, setOpened] = useState<{ piece: PortfolioPiece; at: number } | null>(null)
  const lightbox = useRef<LightboxHandle>(null)

  // A category page sends its visitors here with ?category=Rings: start on that category.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('category')
    if (wanted && categories.includes(wanted)) setActive(wanted)
  }, [categories])

  // The viewer is filled with the chosen piece, then opened.
  useEffect(() => {
    if (opened) lightbox.current?.open(0)
  }, [opened])

  const shown = active === 'All' ? pieces : pieces.filter((piece) => piece.category === active)

  const items: LightboxItem[] = useMemo(() => {
    if (!opened) return []
    const { piece } = opened
    return piece.media.map((m, i) =>
      m.kind === 'photo'
        ? { src: m.src, width: m.width, height: m.height, alt: m.alt, caption: piece.name }
        : {
            src: m.poster?.src ?? '',
            width: m.poster?.width ?? 1080,
            height: m.poster?.height ?? 1920,
            alt: `${piece.name}, video ${i + 1}`,
            caption: piece.name,
            video: { url: m.url, mimeType: m.mimeType },
          },
    )
  }, [opened])

  return (
    <section className="pw" aria-label="Portfolio pieces">
      <div className="pw__wrap">
        <div className="pw-filter" role="group" aria-labelledby="pw-filter-label">
          <span id="pw-filter-label" className="pw-filter__label">
            Filter
          </span>
          {['All', ...categories].map((category) => (
            <button key={category} type="button" className="pw-filter__btn" aria-pressed={category === active} onClick={() => setActive(category)}>
              {category}
            </button>
          ))}
        </div>

        <ul className="pw-grid">
          {shown.map((piece, i) => {
            const first = piece.media.find((m): m is Photo => m.kind === 'photo')
            if (!first) return null
            const photos = piece.media.filter((m) => m.kind === 'photo').length
            const videos = piece.media.length - photos
            // a wide photo would lose its sides in a tall tile, and a small one would be enlarged: both are shown whole
            const whole = first.width / first.height > 0.9 || first.width < 1000
            const eager = i < 2
            return (
              <li key={piece.id}>
                <button type="button" className="pw-tile" onClick={() => setOpened({ piece, at: Date.now() })}>
                  <span className={whole ? 'pw-tile__pic pw-tile__pic--whole' : 'pw-tile__pic'} style={{ '--src': first.width } as CSSProperties}>
                    <Image
                      src={first.src}
                      alt={piece.name}
                      width={first.width}
                      height={first.height}
                      sizes="(min-width: 1700px) 25vw, (min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw"
                      loader={loaderFor(first.src)}
                      priority={eager}
                      loading={eager ? undefined : 'lazy'}
                    />
                    {videos > 0 ? <span className="pw-tile__play" aria-hidden="true" /> : null}
                  </span>
                  {/* for screen readers: what a tap does, and how many photos and videos the piece has */}
                  <span className="sr-only">
                    {piece.media.length > 1 ? ` Opens full screen, 1 of ${piece.media.length}.` : ' Opens full screen.'}
                  </span>
                </button>
                <h3 className="pw-name">{piece.name}</h3>
                <p className="pw-meta">
                  {piece.category}
                  {piece.media.length > 1 ? ` · ${plural(photos, 'photo')}${videos > 0 ? `, ${plural(videos, 'video')}` : ''}` : ''}
                </p>
              </li>
            )
          })}
        </ul>
      </div>

      <Lightbox ref={lightbox} items={items} />
    </section>
  )
}
