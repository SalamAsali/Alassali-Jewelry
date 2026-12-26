'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'

const bespokeCategories = [
  { name: 'Engagement Rings', path: '/custom-engagement-rings', icon: '/images/icons/engagement-rings.svg' },
  { name: 'Wedding Bands', path: '/custom-wedding-bands', icon: '/images/icons/bridal-bands.svg' },
  { name: 'Rings', path: '/custom-rings', icon: '/images/icons/rings.svg' },
  { name: 'Pendants', path: '/custom-pendants', icon: '/images/icons/pendants.svg' },
  { name: 'Chains', path: '/custom-chains', icon: '/images/icons/chains.svg' },
  { name: 'Earrings', path: '/custom-earrings', icon: '/images/icons/earrings.svg' },
  { name: 'Bracelets', path: '/custom-bracelets', icon: '/images/icons/bracelets.svg' },
  { name: 'Grillz', path: '/custom-grillz', icon: '/images/icons/grillz.svg' },
]

type Heading = { id: string; text: string }

export default function BlogSidebar() {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState<string>('')
  const headingIds = useRef<string[]>([])

  // Collect h2 headings from article content
  useEffect(() => {
    const article = document.querySelector('[data-blog-content]')
    if (!article) return

    const h2s = article.querySelectorAll('h2')
    const items: Heading[] = []
    h2s.forEach((h2, i) => {
      if (!h2.id) {
        h2.id = `section-${i}`
      }
      items.push({ id: h2.id, text: h2.textContent || '' })
    })
    setHeadings(items)
    headingIds.current = items.map((h) => h.id)
    if (items.length > 0) setActiveId(items[0].id)
  }, [])

  // Scroll-spy: highlight the heading whose section is currently in view
  useEffect(() => {
    if (headings.length === 0) return

    const handleScroll = () => {
      const ids = headingIds.current
      const scrollY = window.scrollY + 120 // offset for sticky nav

      // Find the last heading that has been scrolled past
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollY) {
          current = id
        }
      }
      setActiveId(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [headings])

  return (
    <aside className="blog-side">
      <div className="blog-side__stick">
        {/* Table of Contents */}
        {headings.length > 0 && (
          <nav>
            <h3 className="pg-h3">Table of Contents</h3>
            <ul className="blog-toc">
              {headings.map(({ id, text }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className={activeId === id ? 'blog-toc__a blog-toc__a--on' : 'blog-toc__a'}
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Custom Orders */}
        <div>
          <h3 className="pg-h3">Custom Orders</h3>
          <ul className="blog-orders">
            {bespokeCategories.map((cat) => (
              <li key={cat.path}>
                <Link href={cat.path}>
                  <img src={cat.icon} alt="" width={22} height={22} />
                  <span>{cat.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  )
}
