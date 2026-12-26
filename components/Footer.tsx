'use client'

import Link from 'next/link'
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'

const DEFAULT_LOGO = '/images/logo.png'
const DEFAULT_TAGLINE = `Custom jeweler in Toronto since ${SITE_CONFIG.founded}. Every piece designed, cast, set, and finished in-house in Toronto.`
const DEFAULT_PHONE = SITE_CONFIG.phoneDisplay
const DEFAULT_EMAIL = SITE_CONFIG.email
const DEFAULT_LOCATION = '624 Vaughan Rd York, Toronto, ON M6E 2X3'

// TikTok icon — lucide doesn't ship one
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.321 5.562a5.124 5.124 0 0 1-.443-.258 6.228 6.228 0 0 1-1.137-.966c-.849-.958-1.166-1.928-1.282-2.606h.004C16.367 1.24 16.417.86 16.417.5h-3.584v14.175c0 .191 0 .38-.008.566v.066a2.905 2.905 0 0 1-2.898 2.828 2.907 2.907 0 1 1 0-5.814c.168 0 .334.013.496.04V8.702a6.49 6.49 0 0 0-.496-.018 6.487 6.487 0 0 0-6.487 6.487 6.487 6.487 0 0 0 6.487 6.487 6.487 6.487 0 0 0 6.486-6.487V8.17a9.95 9.95 0 0 0 5.808 1.856V6.483a6.036 6.036 0 0 1-2.9-.921z" />
    </svg>
  )
}

type FooterProps = {
  logoUrl?: string | null
  tagline?: string | null
  phone?: string | null
  email?: string | null
  location?: string | null
}

export default function Footer(props?: FooterProps) {
  const logo = props?.logoUrl ?? DEFAULT_LOGO
  // Same logo file as the header: it has clear room around the mark.
  const logoIsPadded = /-2000x1032\.png/.test(logo)
  const logoSrc = logoIsPadded ? logo.replace(/\?w=300$/, '?w=640') : logo
  return (
    <footer className="ft">
      <div className="wrap ft__grid">
        {/* Brand */}
        <div className="ft__brand">
          <Link href="/" className="ft__logo" data-padded={logoIsPadded}>
            <img src={logoSrc} alt="Al-Asali Jewelry" loading="lazy" />
          </Link>
          <p className="ft__tagline">{props?.tagline ?? DEFAULT_TAGLINE}</p>
          <p className="ft__made">
            <MapPin width={16} height={16} aria-hidden="true" />
            <span>Made in Toronto</span>
          </p>
        </div>

        {/* Custom Orders */}
        <div className="ft__col">
          <h3 className="ft__title">Custom Orders</h3>
          <ul className="ft__links">
            <li><Link href="/custom-engagement-rings-toronto">Engagement Rings</Link></li>
            <li><Link href="/custom-wedding-bands-toronto">Wedding Bands</Link></li>
            <li><Link href="/custom-rings-toronto">Rings</Link></li>
            <li><Link href="/custom-pendants-toronto">Pendants</Link></li>
            <li><Link href="/custom-chains-toronto">Chains</Link></li>
            <li><Link href="/custom-earrings-toronto">Earrings</Link></li>
            <li><Link href="/custom-bracelets-toronto">Bracelets</Link></li>
            <li><Link href="/custom-grillz-toronto">Grillz</Link></li>
          </ul>
        </div>

        {/* Guides & Studio */}
        <div className="ft__col">
          <h3 className="ft__title">Studio</h3>
          <ul className="ft__links">
            <li><Link href="/diamond-setting-toronto">Diamond Setting</Link></li>
            <li><Link href="/jewelry-repair-toronto">Repairs &amp; Cleaning</Link></li>
            <li><Link href="/blog">Guides</Link></li>
            <li><Link href="/about/master-jeweler/mohammad-al-asali">Master Jeweler</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
          </ul>
        </div>

        {/* Hours and Connect */}
        <div className="ft__stack ft__stack--contact">
          <div className="ft__col">
            <h3 className="ft__title">Hours</h3>
            <ul className="ft__hours">
              <li><span>Mon - Fri</span><span>11:00 AM - 7:00 PM</span></li>
              <li><span>Saturday</span><span>11:00 AM - 5:00 PM</span></li>
              <li><span>Sunday</span><span>Closed</span></li>
            </ul>
          </div>
          <div className="ft__col">
            <h3 className="ft__title">Connect</h3>
            <ul className="ft__contact">
              <li>
                <Phone width={16} height={16} aria-hidden="true" />
                <a href="tel:+1-647-562-4340">(647) 562-4340</a>
              </li>
              <li>
                <Mail width={16} height={16} aria-hidden="true" />
                <a href="mailto:contact@alasalicustomjewelry.ca">contact@alasalicustomjewelry.ca</a>
              </li>
              <li>
                <MapPin width={16} height={16} aria-hidden="true" />
                <span>624 Vaughan Rd York, Toronto, ON M6E 2X3</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter and social */}
        <div className="ft__stack">
          <div className="ft__col">
            <h3 className="ft__title">Sign Up For Shop Updates</h3>
            <form className="ft__form" onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing!'); }}>
              <input type="email" placeholder="Your email address" aria-label="Your email address" className="ft__input" required />
              <button type="submit" className="btn btn--chalk">
                SUBSCRIBE
              </button>
            </form>
          </div>
          <div className="ft__social">
            <a href={SITE_CONFIG.social.instagram} target="_blank" rel="nofollow noopener noreferrer" aria-label="Instagram">
              <Instagram width={20} height={20} />
            </a>
            <a href={SITE_CONFIG.social.tiktok} target="_blank" rel="nofollow noopener noreferrer" aria-label="TikTok">
              <TikTokIcon className="ft__tiktok" />
            </a>
            <a href={SITE_CONFIG.social.facebook} target="_blank" rel="nofollow noopener noreferrer" aria-label="Facebook">
              <Facebook width={20} height={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="wrap ft__bottom">
        <p>&copy; {new Date().getFullYear()} Al-Asali Jewelry. Crafted with precision in Toronto.</p>
      </div>
    </footer>
  )
}
