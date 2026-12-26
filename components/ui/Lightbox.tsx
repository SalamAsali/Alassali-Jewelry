'use client'

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { loaderFor } from '@/lib/picLoader'

export type LightboxItem = {
  src: string
  alt: string
  width: number
  height: number
  /** Shown under the picture. Falls back to the alt text. */
  caption?: string
  /** A video in place of the picture. It is only fetched once it is opened here. `src` is then its still, if it has one. */
  video?: { url: string; mimeType?: string }
}

export type LightboxHandle = { open: (index: number) => void }

type Props = {
  items: LightboxItem[]
  /** Told which picture is showing, so the page behind can follow. */
  onIndexChange?: (index: number) => void
}

/**
 * Full screen viewer. Any picture on the site opens in it on tap, with no
 * separate "View" button. A native <dialog>: Escape closes it, focus stays
 * inside while it is open and returns to the picture afterwards.
 */
const Lightbox = forwardRef<LightboxHandle, Props>(function Lightbox({ items, onIndexChange }, ref) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const count = items.length

  useImperativeHandle(
    ref,
    () => ({
      open(i: number) {
        setIndex(i)
        setIsOpen(true)
        const el = dialog.current
        if (el && !el.open) el.showModal()
      },
    }),
    [],
  )

  const go = useCallback(
    (step: number) => {
      if (count < 2) return
      setIndex((i) => (i + step + count) % count)
    },
    [count],
  )

  useEffect(() => {
    if (isOpen) onIndexChange?.(index)
  }, [index, isOpen, onIndexChange])

  // The page behind does not scroll while the viewer is open.
  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    const before = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = before
    }
  }, [isOpen])

  const item = items[Math.min(index, count - 1)]

  return (
    <dialog
      ref={dialog}
      className="lb"
      aria-label="Full screen picture"
      onClose={() => setIsOpen(false)}
      onClick={(e) => {
        const target = e.target as HTMLElement
        if (target === e.currentTarget || target.classList.contains('lb__stage')) dialog.current?.close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
    >
      {isOpen && item ? (
        <>
          <button type="button" className="lb__btn lb__close" aria-label="Close" autoFocus onClick={() => dialog.current?.close()}>
            <X width={22} height={22} aria-hidden="true" />
          </button>
          <div className="lb__stage">
            {item.video ? (
              <video key={item.video.url} className="lb__img lb__video" controls autoPlay playsInline preload="metadata" poster={item.src || undefined} aria-label={item.alt}>
                <source src={item.video.url} type={item.video.mimeType} />
              </video>
            ) : (
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="100vw"
              loader={loaderFor(item.src)}
              className="lb__img"
            />
            )}
          </div>
          <div className="lb__bar">
            <p className="lb__cap" aria-live="polite">
              {item.caption ?? item.alt}
              {count > 1 ? (
                <small>
                  View {index + 1} of {count}
                </small>
              ) : null}
            </p>
            {count > 1 ? (
              <div className="lb__nav">
                <button type="button" className="lb__btn" aria-label="Previous view" onClick={() => go(-1)}>
                  <ChevronLeft width={22} height={22} aria-hidden="true" />
                </button>
                <button type="button" className="lb__btn" aria-label="Next view" onClick={() => go(1)}>
                  <ChevronRight width={22} height={22} aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </dialog>
  )
})

export default Lightbox
