import Link from 'next/link'
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'
import { SITE_CONFIG, OAKVILLE_LOCATION } from '@/lib/seo/siteConfig'
import NewsletterForm from '@/components/site/NewsletterForm'

const DEFAULT_TAGLINE = `Custom jeweler in Toronto since ${SITE_CONFIG.founded}. Every piece designed, cast, set, and finished in-house in Toronto.`
// Connect details are fixed values, exactly as the previous footer rendered
// them (it never read the CMS phone/email/location fields).

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.321 5.562a5.124 5.124 0 0 1-.443-.258 6.228 6.228 0 0 1-1.137-.966c-.849-.958-1.166-1.928-1.282-2.606h.004C16.367 1.24 16.417.86 16.417.5h-3.584v14.175c0 .191 0 .38-.008.566v.066a2.905 2.905 0 0 1-2.898 2.828 2.907 2.907 0 1 1 0-5.814c.168 0 .334.013.496.04V8.702a6.49 6.49 0 0 0-.496-.018 6.487 6.487 0 0 0-6.487 6.487 6.487 6.487 0 0 0 6.487 6.487 6.487 6.487 0 0 0 6.486-6.487V8.17a9.95 9.95 0 0 0 5.808 1.856V6.483a6.036 6.036 0 0 1-2.9-.921z" />
    </svg>
  )
}

const customOrders = [
  { name: 'Engagement Rings', path: '/custom-engagement-rings-toronto' },
  { name: 'Wedding Bands', path: '/custom-wedding-bands-toronto' },
  { name: 'Rings', path: '/custom-rings-toronto' },
  { name: 'Pendants', path: '/custom-pendants-toronto' },
  { name: 'Chains', path: '/custom-chains-toronto' },
  { name: 'Earrings', path: '/custom-earrings-toronto' },
  { name: 'Bracelets', path: '/custom-bracelets-toronto' },
  { name: 'Grillz', path: '/custom-grillz-toronto' },
]

const studioLinks = [
  { name: 'Guides', path: '/blog' },
  { name: 'Master Jeweler', path: '/about/master-jeweler/mohammad-al-asali' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'FAQ', path: '/faq' },
]

type FooterProps = {
  tagline?: string | null
  phone?: string | null
  email?: string | null
  location?: string | null
}

const colHeading = 'mb-5 font-heading text-xl text-[#F7F2E8]'
const linkClass = 'text-sm text-mist-300 transition-colors hover:text-gold-light'

export default function SiteFooter(props: FooterProps) {
  const oak = OAKVILLE_LOCATION.address
  return (
    <footer className="surface-ink grain relative overflow-hidden border-t border-white/[0.06]">
      <div className="wrap py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex" aria-label="Al-Asali Custom Jewelry, home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/logo-white.svg"
                alt="Al-Asali Custom Jewelry"
                width={180}
                height={68}
                loading="lazy"
                className="h-[60px] w-auto"
              />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-mist-300">{props.tagline ?? DEFAULT_TAGLINE}</p>
            <div className="mt-5 flex items-center gap-2 font-accent text-lg italic text-gold-light">
              <MapPin className="h-4 w-4 not-italic" aria-hidden="true" />
              <span>Made in Toronto</span>
            </div>
            <div className="mt-8 flex items-center gap-2">
              {[
                { href: SITE_CONFIG.social.instagram, label: 'Instagram', icon: <Instagram className="h-[18px] w-[18px]" /> },
                { href: SITE_CONFIG.social.tiktok, label: 'TikTok', icon: <TikTokIcon className="h-[18px] w-[18px]" /> },
                { href: SITE_CONFIG.social.facebook, label: 'Facebook', icon: <Facebook className="h-[18px] w-[18px]" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-mist-300 transition-all hover:border-gold/50 hover:text-gold-light"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Custom Orders */}
          <div className="lg:col-span-2">
            <h3 className={colHeading}>Custom Orders</h3>
            <ul className="space-y-2.5">
              {customOrders.map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio */}
          <div className="lg:col-span-2">
            <h3 className={colHeading}>Studio</h3>
            <ul className="space-y-2.5">
              {studioLinks.map((l) => (
                <li key={l.path}>
                  <Link href={l.path} className={linkClass}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours, updates, connect */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <h3 className={colHeading}>Hours</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    ['Mon - Fri', '11:00 AM - 7:00 PM'],
                    ['Saturday', '11:00 AM - 5:00 PM'],
                    ['Sunday', 'Closed'],
                  ].map(([d, t]) => (
                    <li key={d} className="flex justify-between gap-6 border-b border-white/[0.06] pb-2">
                      <span className="text-mist-400">{d}</span>
                      <span className="text-mist">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={colHeading}>Sign Up For Shop Updates</h3>
                <NewsletterForm />
              </div>
            </div>

            <div className="mt-10">
              <h3 className={colHeading}>Connect</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3 text-mist-300">
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a href="tel:+1-647-562-4340" className="transition-colors hover:text-gold-light">
                    (647) 562-4340
                  </a>
                </li>
                <li className="flex items-center gap-3 text-mist-300">
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a href="mailto:contact@alasalicustomjewelry.ca" className="break-all transition-colors hover:text-gold-light">
                    contact@alasalicustomjewelry.ca
                  </a>
                </li>
                <li className="flex items-start gap-3 text-mist-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>624 Vaughan Rd York, Toronto, ON M6E 2X3</span>
                </li>
                <li className="flex items-start gap-3 text-mist-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    <Link href="/oakville" className="text-mist transition-colors hover:text-gold-light">Oakville studio</Link>:{' '}
                    {oak.streetAddress}, {oak.addressLocality}, {oak.addressRegion} {oak.postalCode} ·{' '}
                    <a href={`tel:${OAKVILLE_LOCATION.phone}`} className="whitespace-nowrap transition-colors hover:text-gold-light">
                      {OAKVILLE_LOCATION.phoneDisplay}
                    </a>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/[0.08] pt-8 text-center text-sm text-mist-400">
          <p>&copy; {new Date().getFullYear()} Al-Asali Custom Jewelry. Crafted with precision in Toronto.</p>
        </div>
      </div>
    </footer>
  )
}
