import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Header } from '@/Header/Component'
import { Footer } from '@/Footer/Component'
import { DiamondLines } from '@/components/home/HomeHero'
// The root not-found page renders outside the (frontend) layout, so it brings
// the site styles, header and footer itself. Without this import the page was
// served with no stylesheet at all.
import './(frontend)/globals.css'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: false },
}

const places = [
  { name: 'Engagement Rings', path: '/custom-engagement-rings-toronto' },
  { name: 'Wedding Bands', path: '/custom-wedding-bands-toronto' },
  { name: 'Rings', path: '/custom-rings-toronto' },
  { name: 'Pendants', path: '/custom-pendants-toronto' },
  { name: 'Chains', path: '/custom-chains-toronto' },
  { name: 'Earrings', path: '/custom-earrings-toronto' },
  { name: 'Bracelets', path: '/custom-bracelets-toronto' },
  { name: 'Grillz', path: '/custom-grillz-toronto' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Locations', path: '/locations' },
  { name: 'FAQ', path: '/faq' },
]

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main id="main" className="flex flex-grow">
        <section className="surface-ink grain relative flex w-full items-center overflow-hidden">
          <DiamondLines className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 text-gold/[0.09]" />
          <div className="wrap relative py-24 text-center sm:py-32">
            <h1 className="display-metal font-heading text-[clamp(6.5rem,26vw,13rem)] leading-[0.85]">404</h1>
            <p className="mx-auto mt-6 max-w-md text-lg text-mist-300">
              This page doesn&rsquo;t exist. Let&rsquo;s get you back on track.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/" className="btn-gold">
                Back to Home <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/custom-form" className="btn-ghost-light">
                Start a Custom Project
              </Link>
            </div>
            <nav aria-label="Popular pages" className="mx-auto mt-14 max-w-3xl border-t border-white/10 pt-8">
              <ul className="flex flex-wrap justify-center gap-2">
                {places.map((p) => (
                  <li key={p.path}>
                    <Link
                      href={p.path}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-5 text-sm font-medium text-mist transition-colors hover:border-gold/60 hover:text-gold-light"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
