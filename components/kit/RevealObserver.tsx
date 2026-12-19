'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Scroll reveal that can never hide content from a crawler or a screenshot.
 *
 * Everything with class "reveal" is visible by default. After hydration, only
 * elements that are currently BELOW the viewport get "reveal-armed" (faded
 * out), and each one fades back in as it scrolls into view. A renderer with a
 * tall viewport (Googlebot), a browser without JS, or a visitor who prefers
 * reduced motion simply sees the page as it is.
 */
export default function RevealObserver() {
  const pathname = usePathname()
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const vh = window.innerHeight
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.reveal-in)'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('reveal-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    )
    for (const el of els) {
      if (el.getBoundingClientRect().top > vh) {
        el.classList.add('reveal-armed')
        io.observe(el)
      }
    }
    return () => io.disconnect()
  }, [pathname])
  return null
}
