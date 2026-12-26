'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Lightbox, { type LightboxHandle } from '@/components/ui/Lightbox'
import type { HeroPiece } from '@/content/home'

type Props = {
  pieces: HeroPiece[]
  /** The hero's buttons. */
  children?: ReactNode
}

/**
 * The opening scene: one real piece standing in a dark space. Its real photos
 * are the sides of a block that turns in true perspective (CSS 3D, nothing
 * installed): a view is never morphed into another, the block turns to it.
 * The block leans a little toward the pointer and a soft light follows it
 * across the metal. The light is laid over the photo; the photo is untouched.
 * Tapping the piece opens it full screen. The first photo and every word are
 * in the server HTML, and the scene is complete and still without scripts or
 * with reduced motion.
 */
export default function SpaceStage({ pieces, children }: Props) {
  const [pieceIndex, setPieceIndex] = useState(0)
  /** Steps turned since this piece was chosen. May go below zero or past the number of sides. */
  const [turns, setTurns] = useState(0)
  /** True once the visitor has chosen a piece: the new one then comes forward out of the dark. */
  const [chosen, setChosen] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const lightbox = useRef<LightboxHandle>(null)
  const drag = useRef<{ x: number; moved: boolean; id: number } | null>(null)

  const piece = pieces[pieceIndex]
  const count = piece.frames.length
  const view = ((turns % count) + count) % count
  // distance from the block's middle to each side, as a share of a side's width
  const reach = count > 2 ? 0.5 / Math.tan(Math.PI / count) : 0

  const turn = useCallback((step: number) => setTurns((t) => t + step), [])

  const pick = (i: number) => {
    if (i === pieceIndex) return
    setPieceIndex(i)
    setTurns(0)
    setChosen(true)
  }

  // The pointer leans the block and moves the light. Only for a mouse or trackpad, never with reduced motion.
  useEffect(() => {
    const el = stage.current
    if (!el) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const host = (el.closest('section') as HTMLElement | null) ?? el
    let frame = 0
    const move = (e: PointerEvent) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const r = host.getBoundingClientRect()
        el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
        el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
        el.dataset.live = 'true'
      })
    }
    const leave = () => {
      el.style.setProperty('--px', '0')
      el.style.setProperty('--py', '0')
    }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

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
      <div className="sp-stage" ref={stage} style={{ '--turn': turns, '--n': count } as CSSProperties}>
        {/* Fine line work in the logo's hand: the ring the piece stands on. It turns with the piece. */}
        <svg className="sp-lines" viewBox="0 0 1000 360" fill="none" stroke="currentColor" aria-hidden="true">
          <ellipse cx="500" cy="180" rx="492" ry="168" strokeWidth="1" opacity="0.28" />
          <ellipse className="sp-lines__ticks" cx="500" cy="180" rx="440" ry="148" strokeWidth="9" opacity="0.5" pathLength={360} />
          <ellipse cx="500" cy="180" rx="388" ry="128" strokeWidth="1" opacity="0.4" />
          <path d="M500 322l9 13l-9 13l-9-13Z M8 180l13-9l13 9l-13 9Z M966 180l13-9l13 9l-13 9Z" strokeWidth="1" opacity="0.7" />
        </svg>

        <div className="sp-scene">
          <div key={piece.id} className="sp-prism" data-chosen={chosen} style={{ '--reach': reach, '--z': piece.zoom } as CSSProperties}>
            {piece.frames.map((frame, i) => {
              const first = pieceIndex === 0 && i === 0
              return (
                <div
                  key={frame.src}
                  className="sp-face"
                  data-on={i === view}
                  style={{ '--i': i, '--fx': frame.fx, '--fy': frame.fy, '--ar': frame.height / frame.width } as CSSProperties}
                >
                  <Image
                    src={frame.src}
                    alt={i === view ? `${piece.name}, ${frame.view}` : ''}
                    width={frame.width}
                    height={frame.height}
                    // a side is about 34vw wide on wide screens and 72vw on phones; the photo is drawn zoom times that
                    sizes={`(min-width: 1024px) ${Math.round(piece.zoom * 34)}vw, ${Math.round(piece.zoom * 72)}vw`}
                    quality={85}
                    priority={first}
                    loading={first ? undefined : 'lazy'}
                    draggable={false}
                  />
                </div>
              )
            })}
          </div>
        </div>

        {/* One tap area over the scene: tap opens the photo full screen, a sideways drag or the arrow keys turn the piece. */}
        <button
          type="button"
          className="sp-hit"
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
        />
      </div>

      {children}

      {/* Under the scene: the piece's name, a quiet way to turn it, and the other pieces. */}
      <div className="sp-base">
        <div className="sp-base__turn" role="group" aria-label="Turn the piece">
          <button type="button" className="sp-base__arrow" aria-label="Previous view" onClick={() => turn(-1)}>
            <ChevronLeft width={20} height={20} aria-hidden="true" />
          </button>
          <button type="button" className="sp-base__arrow" aria-label="Next view" onClick={() => turn(1)}>
            <ChevronRight width={20} height={20} aria-hidden="true" />
          </button>
        </div>

        <p className="sp-base__label">
          <span className="sp-base__name">{piece.name}</span>
          <span className="sp-base__meta" aria-live="polite">
            {piece.category} · View {view + 1} of {count}
          </span>
        </p>

        <div className="sp-base__pieces" role="group" aria-label="Choose a piece">
          {pieces.map((p, i) => {
            const frame = p.frames[0]
            return (
              <button
                key={p.id}
                type="button"
                className="sp-base__thumb"
                aria-label={`Show ${p.name}`}
                aria-pressed={i === pieceIndex}
                onClick={() => pick(i)}
                style={{ '--z': p.zoom, '--fx': frame.fx, '--fy': frame.fy, '--ar': frame.height / frame.width } as CSSProperties}
              >
                <Image src={frame.src} alt="" width={frame.width} height={frame.height} sizes="200px" loading="lazy" draggable={false} />
              </button>
            )
          })}
        </div>
      </div>

      <Lightbox
        ref={lightbox}
        items={items}
        onIndexChange={(i) => setTurns((t) => t + (i - (((t % count) + count) % count)))}
      />
    </>
  )
}
