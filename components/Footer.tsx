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
  return (
    <footer className="bg-deep-charcoal text-white">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <img
                src={logo}
                alt="Al-Asali Jewelry"
                className="h-14 md:h-20 lg:h-24 w-auto"
              />
            </Link>
            <p className="text-warm-gray text-sm mb-4">
              {props?.tagline ?? DEFAULT_TAGLINE}
            </p>
            <div className="flex items-center gap-2 text-glacier-grey font-accent text-sm">
              <MapPin className="w-4 h-4" />
              <span>Made in Toronto</span>
            </div>
          </div>

          {/* Custom Orders */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4">Custom Orders</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/custom-engagement-rings-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Engagement Rings</Link></li>
              <li><Link href="/custom-wedding-bands-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Wedding Bands</Link></li>
              <li><Link href="/custom-rings-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Rings</Link></li>
              <li><Link href="/custom-pendants-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Pendants</Link></li>
              <li><Link href="/custom-chains-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Chains</Link></li>
              <li><Link href="/custom-earrings-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Earrings</Link></li>
              <li><Link href="/custom-bracelets-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Bracelets</Link></li>
              <li><Link href="/custom-grillz-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Grillz</Link></li>
            </ul>
          </div>

          {/* Guides & Studio */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4">Studio</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/diamond-setting-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Diamond Setting</Link></li>
              <li><Link href="/jewelry-repair-toronto" className="text-warm-gray hover:text-glacier-grey transition-colors">Repairs &amp; Cleaning</Link></li>
              <li><Link href="/blog" className="text-warm-gray hover:text-glacier-grey transition-colors">Guides</Link></li>
              <li><Link href="/about/master-jeweler/mohammad-al-asali" className="text-warm-gray hover:text-glacier-grey transition-colors">Master Jeweler</Link></li>
              <li><Link href="/portfolio" className="text-warm-gray hover:text-glacier-grey transition-colors">Portfolio</Link></li>
              <li><Link href="/faq" className="text-warm-gray hover:text-glacier-grey transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Hours, Newsletter & Connect */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-4">Hours</h3>
            <ul className="space-y-1.5 text-sm text-warm-gray mb-6">
              <li className="flex justify-between"><span>Mon - Fri</span><span className="text-white">11:00 AM - 7:00 PM</span></li>
              <li className="flex justify-between"><span>Saturday</span><span className="text-white">11:00 AM - 5:00 PM</span></li>
              <li className="flex justify-between"><span>Sunday</span><span className="text-white">Closed</span></li>
            </ul>

            <h3 className="text-lg font-heading font-semibold mb-4">Sign Up For Shop Updates</h3>
            <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing!'); }}>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-2 rounded bg-charcoal border border-glacier-grey/30 text-white placeholder-warm-gray focus:border-glacier-grey focus:outline-none transition-colors"
                required
              />
              <button
                type="submit"
                className="w-full bg-glacier-grey text-white px-6 py-2 rounded font-semibold hover:bg-glacier-grey-light transition-colors"
              >
                SUBSCRIBE
              </button>
            </form>
            <div className="mt-6">
              <h3 className="text-lg font-heading font-semibold mb-4">Connect</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-warm-gray text-sm">
                  <Phone className="w-4 h-4 text-glacier-grey flex-shrink-0" />
                  <a href="tel:+1-647-562-4340" className="hover:text-glacier-grey transition-colors">
                    (647) 562-4340
                  </a>
                </li>
                <li className="flex items-center gap-2 text-warm-gray text-sm">
                  <Mail className="w-4 h-4 text-glacier-grey flex-shrink-0" />
                  <a href="mailto:contact@alasalicustomjewelry.ca" className="hover:text-glacier-grey transition-colors">
                    contact@alasalicustomjewelry.ca
                  </a>
                </li>
                <li className="flex items-start gap-2 text-warm-gray text-sm">
                  <MapPin className="w-4 h-4 text-glacier-grey flex-shrink-0 mt-0.5" />
                  <span>624 Vaughan Rd York, Toronto, ON M6E 2X3</span>
                </li>
              </ul>
              <div className="flex items-center gap-4 mt-6">
                <a href={SITE_CONFIG.social.instagram} target="_blank" rel="nofollow noopener noreferrer" aria-label="Instagram" className="text-warm-gray hover:text-glacier-grey transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href={SITE_CONFIG.social.tiktok} target="_blank" rel="nofollow noopener noreferrer" aria-label="TikTok" className="text-warm-gray hover:text-glacier-grey transition-colors">
                  <TikTokIcon className="w-5 h-5" />
                </a>
                <a href={SITE_CONFIG.social.facebook} target="_blank" rel="nofollow noopener noreferrer" aria-label="Facebook" className="text-warm-gray hover:text-glacier-grey transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-charcoal text-center text-warm-gray text-sm">
          <p>&copy; {new Date().getFullYear()} Al-Asali Jewelry. Crafted with precision in Toronto.</p>
        </div>
      </div>
    </footer>
  )
}
