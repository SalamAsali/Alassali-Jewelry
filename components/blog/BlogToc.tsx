'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const bespokeCategories = [
  { name: 'Engagement Rings', path: '/custom-engagement-rings-toronto', icon: '/images/icons/engagement-rings.svg' },
  { name: 'Wedding Bands', path: '/custom-wedding-bands-toronto', icon: '/images/icons/bridal-bands.svg' },
  { name: 'Rings', path: '/custom-rings-toronto', icon: '/images/icons/rings.svg' },
  { name: 'Pendants', path: '/custom-pendants-toronto', icon: '/images/icons/pendants.svg' },
  { name: 'Chains', path: '/custom-chains-toronto', icon: '/images/icons/chains.svg' },
  { name: 'Earrings', path: '/custom-earrings-toronto', icon: '/images/icons/earrings.svg' },
  { name: 'Bracelets', path: '/custom-bracelets-toronto', icon: '/images/icons/bracelets.svg' },
  { name: 'Grillz', path: '/custom-grillz-toronto', icon: '/images/icons/grillz.svg' },
]

/**
 * Article sidebar. The contents list arrives from the server (so its links and
 * the heading ids exist in the HTML); this component only highlights the
 * section being read. Links are plain #anchors: native jumps, history, focus.
 */
export default function BlogToc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '')

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    if (!els.length || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-90px 0px -65% 0px', threshold: 0 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  return (
    <aside className="hidden pt-12 lg:col-span-4 lg:block">
      <div className="sticky top-[calc(var(--header-h)+32px)] max-h-[calc(100vh-var(--header-h)-64px)] space-y-10 overflow-y-auto pr-2">
        {items.length > 0 && (
          <nav aria-label="Table of contents">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">Table of Contents</h3>
            <ol className="space-y-1 border-l border-paper-300">
              {items.map(({ id, text }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'true' : undefined}
                    className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors duration-200 ${
                      active === id ? 'border-gold-deep font-medium text-umber' : 'border-transparent text-umber-600 hover:text-umber'
                    }`}
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div>
          <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">Custom Orders</h3>
          <ul className="space-y-1">
            {bespokeCategories.map((cat) => (
              <li key={cat.path}>
                <Link
                  href={cat.path}
                  className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-umber-700 transition-all hover:bg-paper-200 hover:text-umber"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cat.icon} alt="" width={20} height={20} loading="lazy" className="h-5 w-5 object-contain opacity-70 group-hover:opacity-100" />
                  <span>{cat.name}</span>
                  <ArrowRight className="ml-auto h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  )
}
