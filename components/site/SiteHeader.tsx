'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, Phone, User, X, ArrowRight, MapPin } from 'lucide-react'
import { CHAIN_CATALOG_ENABLED } from '@/lib/featureFlags'

/**
 * Site header.
 *
 * Every menu link is rendered into the server HTML (the old header only
 * mounted the Bespoke links on hover, so crawlers never saw them). Panels are
 * shown and hidden with CSS state, not by mounting, and the whole thing runs
 * without framer-motion.
 */

const bespokeMenu = [
  { name: 'Engagement Rings', path: '/custom-engagement-rings-toronto', icon: '/images/icons/engagement-rings.svg' },
  { name: 'Wedding Bands', path: '/custom-wedding-bands-toronto', icon: '/images/icons/bridal-bands.svg' },
  { name: 'Rings', path: '/custom-rings-toronto', icon: '/images/icons/rings.svg' },
  { name: 'Pendants', path: '/custom-pendants-toronto', icon: '/images/icons/pendants.svg' },
  { name: 'Chains', path: '/custom-chains-toronto', icon: '/images/icons/chains.svg' },
  { name: 'Earrings', path: '/custom-earrings-toronto', icon: '/images/icons/earrings.svg' },
  { name: 'Bracelets', path: '/custom-bracelets-toronto', icon: '/images/icons/bracelets.svg' },
  { name: 'Grillz', path: '/custom-grillz-toronto', icon: '/images/icons/grillz.svg' },
]

const studios = [
  { name: 'Toronto Studio', path: '/locations', phone: '(647) 562-4340', tel: '+16475624340' },
  { name: 'Oakville Studio', path: '/oakville', phone: '(289) 430-0393', tel: '+12894300393' },
]

// The ready-made chain catalog is paused; its menu stays out until it returns.
const chainCatalogLink = CHAIN_CATALOG_ENABLED ? [{ name: 'Chains', path: '/chains/yellow-gold' }] : []

type Panel = 'bespoke' | 'locations' | null

export default function SiteHeader() {
  const pathname = usePathname()
  const [panel, setPanel] = useState<Panel>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const menuButton = useRef<HTMLButtonElement | null>(null)
  const sheet = useRef<HTMLDivElement | null>(null)

  // Close everything on navigation.
  useEffect(() => {
    setPanel(null)
    setMobileOpen(false)
  }, [pathname])

  // Only re-render when the header crosses the "scrolled" threshold.
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 8))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Escape closes panels and the mobile sheet.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (mobileOpen) {
        setMobileOpen(false)
        menuButton.current?.focus()
      }
      setPanel(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  // Lock page scroll behind the open mobile sheet and move focus into it.
  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', mobileOpen)
    if (mobileOpen) {
      const first = sheet.current?.querySelector<HTMLElement>('a, button')
      first?.focus()
    }
    return () => document.documentElement.classList.remove('no-scroll')
  }, [mobileOpen])

  const openPanel = useCallback((p: Panel) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setPanel(p)
  }, [])
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setPanel(null), 140)
  }, [])

  const isActive = (path: string) => pathname === path || (path !== '/' && pathname?.startsWith(path + '/'))
  const bespokeActive = bespokeMenu.some((b) => pathname?.startsWith(b.path.replace(/-toronto$/, '')))

  return (
    <>
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || mobileOpen
          ? 'bg-ink/[0.92] backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)]'
          : 'bg-ink border-b border-white/[0.06]'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <div className="wrap">
        <div className="flex h-[68px] items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Al-Asali Custom Jewelry, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/logo-white.svg"
              alt="Al-Asali Custom Jewelry"
              width={132}
              height={50}
              className="h-[42px] w-auto sm:h-[46px]"
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              <li
                className="relative"
                onMouseEnter={() => openPanel('bespoke')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={panel === 'bespoke'}
                  aria-controls="nav-bespoke"
                  onClick={() => setPanel(panel === 'bespoke' ? null : 'bespoke')}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    bespokeActive || panel === 'bespoke' ? 'text-gold-light' : 'text-mist hover:text-gold-light'
                  }`}
                >
                  Bespoke
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${panel === 'bespoke' ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                <div
                  id="nav-bespoke"
                  data-open={panel === 'bespoke'}
                  className="invisible absolute left-1/2 top-full z-50 w-[720px] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-300 ease-jewel data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100"
                >
                  <div className="overflow-hidden rounded-3xl border border-white/10 bg-ink-800/95 p-3 shadow-2xl backdrop-blur-xl">
                    <ul className="grid grid-cols-4 gap-2">
                      {bespokeMenu.map((item) => (
                        <li key={item.path}>
                          <Link
                            href={item.path}
                            className="group flex flex-col items-center gap-3 rounded-2xl border border-transparent px-3 py-5 text-center transition-all duration-300 hover:border-gold/30 hover:bg-white/[0.04]"
                          >
                            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-paper/95 ring-1 ring-gold/20 transition-transform duration-300 group-hover:scale-105">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={item.icon} alt="" width={30} height={30} className="h-7 w-7 object-contain" loading="lazy" />
                            </span>
                            <span className="text-[13px] font-medium text-mist transition-colors group-hover:text-gold-light">{item.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>

              {chainCatalogLink.map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className="rounded-full px-4 py-2 text-[13px] font-medium uppercase tracking-[0.14em] text-mist hover:text-gold-light">
                    {l.name}
                  </Link>
                </li>
              ))}

              <li
                className="relative"
                onMouseEnter={() => openPanel('locations')}
                onMouseLeave={scheduleClose}
                onFocus={() => openPanel('locations')}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) scheduleClose()
                }}
              >
                <Link
                  href="/locations"
                  aria-haspopup="true"
                  aria-expanded={panel === 'locations'}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive('/locations') || isActive('/oakville') || panel === 'locations' ? 'text-gold-light' : 'text-mist hover:text-gold-light'
                  }`}
                >
                  Locations
                </Link>
                <div
                  data-open={panel === 'locations'}
                  className="invisible absolute left-1/2 top-full z-50 w-[300px] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-300 ease-jewel data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100"
                >
                  <ul className="rounded-2xl border border-white/10 bg-ink-800/95 p-2 shadow-2xl backdrop-blur-xl">
                    {studios.map((s) => (
                      <li key={s.path}>
                        <Link
                          href={s.path}
                          className="group flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-white/[0.05]"
                        >
                          <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                          <span className="text-sm text-mist group-hover:text-gold-light">{s.name}</span>
                          <ArrowRight className="ml-auto h-3.5 w-3.5 text-mist-400 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>

              {[
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'FAQ', path: '/faq' },
              ].map((l) => (
                <li key={l.path}>
                  <Link
                    href={l.path}
                    aria-current={isActive(l.path) ? 'page' : undefined}
                    className={`rounded-full px-4 py-2 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors ${
                      isActive(l.path) ? 'text-gold-light' : 'text-mist hover:text-gold-light'
                    }`}
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/account"
              rel="nofollow"
              prefetch={false}
              className="hidden h-11 w-11 items-center justify-center rounded-full text-mist transition-colors hover:bg-white/5 hover:text-gold-light md:inline-flex"
              title="My Account"
              aria-label="My Account"
            >
              <User className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link href="/custom-form" className="btn-gold hidden !min-h-[44px] !px-6 sm:inline-flex">
              Start Your Journey
            </Link>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-mist transition-colors hover:bg-white/5 lg:hidden"
            >
              {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </header>

      {/* Mobile sheet — always in the HTML, hidden until opened. It sits outside
          <header> because the header's backdrop-filter would otherwise become
          the containing block for this fixed-position panel. */}
      <div
        id="mobile-menu"
        ref={sheet}
        data-open={mobileOpen}
        className="invisible fixed inset-x-0 bottom-0 top-[68px] z-[45] overflow-y-auto overscroll-contain bg-ink opacity-0 transition-all duration-300 ease-jewel data-[open=true]:visible data-[open=true]:opacity-100 lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col gap-8 pb-10 pt-6">
          <div>
            <p className="eyebrow mb-4 text-gold">Bespoke</p>
            <ul className="grid grid-cols-2 gap-2">
              {bespokeMenu.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[56px] items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3 py-3 text-sm text-mist active:bg-white/10"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper/95">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.icon} alt="" width={20} height={20} className="h-5 w-5 object-contain" loading="lazy" />
                    </span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {[
              ...chainCatalogLink,
              { name: 'Locations', path: '/locations' },
              { name: 'Oakville Studio', path: '/oakville' },
              { name: 'Portfolio', path: '/portfolio' },
              { name: 'FAQ', path: '/faq' },
            ].map((l) => (
              <li key={l.path}>
                <Link
                  href={l.path}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[56px] items-center justify-between font-heading text-2xl text-mist"
                >
                  {l.name}
                  <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/account"
                rel="nofollow"
                prefetch={false}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[56px] items-center gap-3 text-sm text-mist-300"
              >
                <User className="h-4 w-4" aria-hidden="true" /> My Account
              </Link>
            </li>
          </ul>

          <div className="mt-auto space-y-3">
            <Link href="/custom-form" onClick={() => setMobileOpen(false)} className="btn-gold w-full">
              Start Your Journey
            </Link>
            <div className="grid grid-cols-2 gap-2">
              {studios.map((s) => (
                <a
                  key={s.tel}
                  href={`tel:${s.tel}`}
                  className="flex min-h-[52px] flex-col items-center justify-center rounded-2xl border border-white/10 px-2 py-2 text-center"
                >
                  <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-mist-400">
                    <Phone className="h-3 w-3" aria-hidden="true" /> {s.name.replace(' Studio', '')}
                  </span>
                  <span className="text-sm text-mist">{s.phone}</span>
                </a>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
