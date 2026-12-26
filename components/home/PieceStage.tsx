'use client'

import { useCallback, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import Lightbox, { type LightboxHandle } from '@/components/ui/Lightbox'
import type { HeroPiece } from '@/content/home'

type Props = {
  pieces: HeroPiece[]
  /** The hero's buttons, placed between the picture and the base bar. */
  children?: ReactNode
}

/**
 * The opening: one real piece, held up in the glove. The visitor turns it
 * through the sides it was really photographed from (drag, arrow keys or the
 * two arrows on the photo), picks another piece in the bar under it, or taps
 * it to see it full screen.
 * The first view is in the server HTML, so the page is complete before any
 * script runs.
 */
export default function PieceStage({ pieces, children }: Props) {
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
        alt: `${piece.name}, ${frame.view}`,
        caption: piece.name,
      })),
    [piece],
  )

  return (
    <>
      <div className="hm-stage" style={{ '--zoom': piece.zoom } as CSSProperties}>
        <button
          type="button"
          className="hm-stage__hit"
          aria-label={`${piece.name}. View ${view + 1} of ${count}. Opens full screen.`}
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
                alt={i === view ? `${piece.name}, ${frame.view}` : ''}
                width={frame.width}
                height={frame.height}
                // drawn at the stage width times the zoom: 0.5 x 1.8 on wide screens, 1 x 1.8 x 1.2 on phones
                sizes="(min-width: 1024px) 90vw, 216vw"
                quality={85}
                priority={first}
                loading={first ? undefined : 'lazy'}
                draggable={false}
                data-on={i === view}
                style={{ '--fx': frame.fx, '--fy': frame.fy, '--ar': frame.height / frame.width, '--src': frame.width, '--tall': frame.tall } as CSSProperties}
              />
            )
          })}
          {/* Shows that the picture opens. Part of the same tap area, not a second button. */}
          <span className="hm-stage__cue" aria-hidden="true">
            <Maximize2 width={16} height={16} />
          </span>
        </button>

        {/* Turning belongs to the photo, so it sits on the photo. */}
        <div className="hm-stage__turn" role="group" aria-label="Turn the piece">
          <button type="button" className="hm-stage__arrow" aria-label="Previous view" onClick={() => turn(-1)}>
            <ChevronLeft width={20} height={20} aria-hidden="true" />
          </button>
          <span className="hm-stage__count" aria-live="polite">
            View {view + 1} of {count}
          </span>
          <button type="button" className="hm-stage__arrow" aria-label="Next view" onClick={() => turn(1)}>
            <ChevronRight width={20} height={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {children}

      {/* Choosing another piece belongs to the base bar, beside the piece's name. */}
      <div className="hm-base">
        <p className="hm-base__label">
          <span className="hm-base__name">{piece.name}</span>
          <span className="hm-base__cat">{piece.category}</span>
        </p>

        <div className="hm-base__pieces" role="group" aria-label="Choose a piece">
          <span className="hm-base__count">
            Piece {pieceIndex + 1} of {pieces.length}
          </span>
          {pieces.map((p, i) => {
            const frame = p.frames[0]
            return (
              <button
                key={p.id}
                type="button"
                className="hm-base__thumb"
                aria-label={`Show ${p.name}`}
                aria-pressed={i === pieceIndex}
                onClick={() => pick(i)}
              >
                <Image
                  src={frame.src}
                  alt=""
                  width={frame.width}
                  height={frame.height}
                  sizes="160px"
                  loading="lazy"
                  draggable={false}
                  style={{ '--fx': frame.fx, '--fy': frame.fy, '--ar': frame.height / frame.width } as CSSProperties}
                />
              </button>
            )
          })}
        </div>

        <p className="hm-base__hint">Drag to turn. Tap to open.</p>
      </div>

      <Lightbox ref={lightbox} items={items} onIndexChange={setView} />
    </>
  )
}
