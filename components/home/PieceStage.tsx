'use client'

import { useCallback, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Lightbox, { type LightboxHandle } from '@/components/ui/Lightbox'
import { loaderFor } from '@/lib/picLoader'

export type StageFrame = {
  src: string
  /** Real pixel size of the photo. The page never draws it larger than this. */
  width: number
  height: number
  /** What this view shows, for the alt text. */
  view?: string
  /** The whole alt text, when the photo already has one. */
  alt?: string
  /** Where the piece sits in the photo and how tall it is there (see content/home.ts). Only for the zoomed stage. */
  fx?: number
  fy?: number
  tall?: number
}

export type StagePiece = {
  id: string
  name: string
  category: string
  /** How large the photo is drawn, as a share of the stage width. Only for the zoomed stage. */
  zoom?: number
  frames: StageFrame[]
}

type Props = {
  pieces: StagePiece[]
  /**
   * Show each photo whole, like a picture hung on the wall, instead of zoomed
   * in on the piece. For photos whose focus point has not been measured.
   */
  whole?: boolean
  /** The hero's buttons, placed between the picture and the base bar. */
  children?: ReactNode
}

const altOf = (piece: StagePiece, frame: StageFrame) => frame.alt ?? (frame.view ? `${piece.name}, ${frame.view}` : piece.name)

/**
 * The opening: one real piece, held up in the glove. The visitor turns it
 * through the sides it was really photographed from (drag, arrow keys or the
 * two arrows on the photo), picks another piece in the bar under it, or taps
 * it to see it full screen.
 * The first view is in the server HTML, so the page is complete before any
 * script runs.
 */
export default function PieceStage({ pieces, whole = false, children }: Props) {
  const [pieceIndex, setPieceIndex] = useState(0)
  const [view, setView] = useState(0)
  const lightbox = useRef<LightboxHandle>(null)
  const drag = useRef<{ x: number; moved: boolean; id: number } | null>(null)

  const piece = pieces[pieceIndex]
  const count = piece.frames.length

  const turn = useCallback((step: number) => setView((v) => (v + step + count) % count), [count])

  const pick = (i: number) => {
    setPieceIndex(i)
    setView(0)
  }

  const items = useMemo(
    () =>
      piece.frames.map((frame) => ({
        src: frame.src,
        width: frame.width,
        height: frame.height,
        alt: altOf(piece, frame),
        caption: piece.name,
      })),
    [piece],
  )

  return (
    <>
      <div className={whole ? 'hm-stage hm-stage--whole' : 'hm-stage'} style={{ '--zoom': piece.zoom } as CSSProperties}>
        <button
          type="button"
          className="hm-stage__hit"
          aria-label={count > 1 ? `${piece.name}. View ${view + 1} of ${count}. Opens full screen.` : `${piece.name}. Opens full screen.`}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, moved: false, id: e.pointerId }
          }}
          onPointerMove={(e) => {
            const d = drag.current
            if (!d || d.id !== e.pointerId) return
            const dx = e.clientX - d.x
            if (Math.abs(dx) > 56) {
              turn(dx < 0 ? 1 : -1)
              d.x = e.clientX
              d.moved = true
            }
          }}
          onPointerCancel={() => {
            drag.current = null
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse' && e.buttons === 0) drag.current = null
          }}
          onClick={() => {
            const d = drag.current
            drag.current = null
            if (d?.moved) return
            lightbox.current?.open(view)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault()
              turn(1)
            }
            if (e.key === 'ArrowLeft') {
              e.preventDefault()
              turn(-1)
            }
          }}
        >
          {piece.frames.map((frame, i) => {
            const first = pieceIndex === 0 && i === 0
            return (
              <Image
                key={frame.src}
                src={frame.src}
                alt={i === view ? altOf(piece, frame) : ''}
                width={frame.width}
                height={frame.height}
                // zoomed: drawn at the stage width times the zoom (0.5 x 1.8 on wide screens, 1 x 1.8 x 1.2 on phones)
                sizes={whole ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 90vw, 216vw'}
                quality={85}
                loader={loaderFor(frame.src)}
                priority={first}
                loading={first ? undefined : 'lazy'}
                draggable={false}
                data-on={i === view}
                style={{ '--fx': frame.fx, '--fy': frame.fy, '--ar': frame.height / frame.width, '--src': frame.width, '--tall': frame.tall } as CSSProperties}
              />
            )
          })}
        </button>
      </div>

      {children}

      {/* Under the photo: the piece's name, a quiet way to turn it, and the other pieces. Nothing sits on the photo. */}
      <div className={pieces.length > 3 ? 'sp-base sp-base--many' : 'sp-base'}>
        {count > 1 ? (
          <div className="sp-base__turn" role="group" aria-label="Turn the piece">
            <button type="button" className="sp-base__arrow" aria-label="Previous view" onClick={() => turn(-1)}>
              <ChevronLeft width={20} height={20} aria-hidden="true" />
            </button>
            <button type="button" className="sp-base__arrow" aria-label="Next view" onClick={() => turn(1)}>
              <ChevronRight width={20} height={20} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <p className="sp-base__label">
          <span className="sp-base__name">{piece.name}</span>
          <span className="sp-base__meta" aria-live="polite">
            {piece.category}
            {count > 1 ? ` · View ${view + 1} of ${count}` : ''}
          </span>
        </p>

        {pieces.length > 1 ? (
          <div className="sp-base__pieces" role="group" aria-label="Choose a piece">
            {pieces.map((p, i) => {
              const frame = p.frames[0]
              return (
                <button
                  key={p.id}
                  type="button"
                  className={whole ? 'sp-base__thumb sp-base__thumb--whole' : 'sp-base__thumb'}
                  aria-label={`Show ${p.name}`}
                  aria-pressed={i === pieceIndex}
                  onClick={() => pick(i)}
                  style={{ '--z': p.zoom ?? 1.6, '--fx': frame.fx ?? 0.5, '--fy': frame.fy ?? 0.5, '--ar': frame.height / frame.width } as CSSProperties}
                >
                  <Image src={frame.src} alt="" width={frame.width} height={frame.height} sizes="200px" loading="lazy" draggable={false} loader={loaderFor(frame.src)} />
                </button>
              )
            })}
          </div>
        ) : null}
      </div>

      <Lightbox ref={lightbox} items={items} onIndexChange={setView} />
    </>
  )
}
