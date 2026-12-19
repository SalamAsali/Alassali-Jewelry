'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Sticky in-page navigation for the long service pages. Plain #anchor links
 * (native jumps, history and focus), with the current section highlighted by
 * one IntersectionObserver. The targets are ordinary sections, never inside a
 * sticky container, so jumps land correctly from any direction.
 */
export default function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? '')
  const bar = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    if (!els.length || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-140px 0px -60% 0px', threshold: 0 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  // Keep the active chip in view on small screens.
  useEffect(() => {
    const el = bar.current?.querySelector<HTMLElement>(`[data-id="${active}"]`)
    if (el && bar.current) {
      const r = el.offsetLeft - bar.current.clientWidth / 2 + el.clientWidth / 2
      bar.current.scrollTo({ left: r, behavior: 'smooth' })
    }
  }, [active])

  return (
    <div className="sticky top-[var(--header-h)] z-30 border-b border-paper-300 bg-paper/90 backdrop-blur-xl">
      <div ref={bar} className="scrollbar-hide wrap flex gap-1.5 overflow-x-auto py-2.5">
        <nav aria-label="On this page" className="flex gap-1.5">
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              data-id={it.id}
              aria-current={active === it.id ? 'true' : undefined}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                active === it.id ? 'bg-ink text-gold-light' : 'text-umber-600 hover:bg-paper-200 hover:text-umber'
              }`}
            >
              {it.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
