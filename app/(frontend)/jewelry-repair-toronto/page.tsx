import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import NextLink from 'next/link'
import {
  ArrowRight, Circle, Link as LinkIcon, CircleDot, Flame, Sparkles, Scroll,
  MapPin, Phone, Clock, Search, ShieldCheck, Gem, Star, Calendar,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import ClientLiveReviewsStrip from '@/components/reviews/ClientLiveReviewsStrip'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'
import { STORE_REF, areaServedFor, buildBreadcrumbSchema, buildFaqSchema } from '@/lib/seo/schema'

/**
 * Jewelry repair and cleaning service page (Toronto).
 *
 * Built to the same layout as the bespoke service pages (/custom-*-toronto)
 * but as a server component, so every word, including the FAQ answers, is in
 * the initial HTML. All copy lives in the constants below and is rendered as
 * JS strings, which also keeps it clear of the JSX entity/whitespace bug.
 *
 * Deliberately absent until the studio confirms them: prices, turnaround
 * times, and any claim about servicing pieces made
 * elsewhere. The Service schema therefore carries no Offer or price.
 */

const PATH = '/jewelry-repair-toronto'
const PAGE_URL = `${SITE_CONFIG.url}${PATH}`
const FORM_HREF = '/custom-form'

const TITLE = 'Jewelry Repair & Cleaning Toronto | Al-Asali Jewelry'
const DESCRIPTION =
  'Ring resizing, chain and clasp repair, prong re-tipping, cleaning, polishing and rhodium plating at our Toronto studio. By appointment, serving the GTA.'

const H1 = 'Jewelry Repair and Cleaning in Toronto'
const HERO_SUB =
  'Wear your favourite pieces again. Rings, chains, earrings, grillz and family heirlooms, repaired, cleaned and refinished at our Toronto studio.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: mergeOpenGraph({ title: TITLE, description: DESCRIPTION, url: PATH }),
}

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

const whyCards: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Gem, title: 'A Custom Jeweler', text: 'The same studio that designs and builds custom rings, chains and grillz looks after your repair.' },
  { icon: Search, title: 'Checked First', text: 'We look over the whole piece and explain what it needs before any work begins.' },
  { icon: ShieldCheck, title: 'Gold, Platinum, Silver', text: 'We work in 10K to 18K gold, platinum and sterling silver.' },
  { icon: MapPin, title: 'By Appointment', text: 'Private appointments at our studio on Vaughan Road in Toronto.' },
]

const INTRO =
  'A loose stone, a snapped chain or a ring that no longer fits does not mean a piece is finished. Al-Asali Jewelry is a custom jewelry studio in Toronto, and we bring the same bench skills to repairs, cleaning and restoration. Tell us what happened, send a few photos, and we will tell you what your piece needs.'

type ServiceGroup = { icon: LucideIcon; title: string; items: { name: string; desc: string }[] }

const serviceGroups: ServiceGroup[] = [
  {
    icon: Circle,
    title: 'Rings',
    items: [
      { name: 'Resizing', desc: 'Made larger or smaller so your ring sits comfortably.' },
      { name: 'Reshaping', desc: 'Bent or out-of-round bands brought back to a true circle.' },
      { name: 'Band repair', desc: 'Worn-thin or cracked shanks rebuilt so the ring is strong again.' },
      { name: 'Prong re-tipping', desc: 'Fresh metal added to worn prongs so your stones stay put.' },
      { name: 'Stone tightening', desc: 'Loose stones secured before they fall out.' },
      { name: 'Stone replacement and resetting', desc: 'Lost or chipped stones replaced, or stones moved into a new setting.' },
    ],
  },
  {
    icon: LinkIcon,
    title: 'Chains and Bracelets',
    items: [
      { name: 'Broken link repair', desc: 'Snapped links rejoined and soldered closed.' },
      { name: 'Clasp replacement', desc: 'Worn or broken clasps swapped for a secure new one.' },
      { name: 'Shortening and lengthening', desc: 'Your chain or bracelet adjusted to the length you want.' },
    ],
  },
  {
    icon: CircleDot,
    title: 'Earrings and Pendants',
    items: [
      { name: 'Post and back repair', desc: 'Bent or broken earring posts fixed, and new backs fitted.' },
      { name: 'Bail and jump ring repair', desc: 'The loop that holds your pendant to its chain repaired or replaced.' },
    ],
  },
  {
    icon: Flame,
    title: 'Grillz',
    items: [
      { name: 'Cleaning and polishing', desc: 'Built-up grime removed and the shine brought back.' },
      { name: 'Repair', desc: 'Damage and loose stones looked at and fixed where possible.' },
      { name: 'Refitting', desc: 'If your grillz no longer fit, a new mold may be needed to get the fit right.' },
    ],
  },
  {
    icon: Sparkles,
    title: 'Cleaning and Finishing',
    items: [
      { name: 'Professional cleaning', desc: 'Dirt, lotion and buildup cleared from settings and links.' },
      { name: 'Polishing', desc: 'Surface scratches buffed out for a bright finish.' },
      { name: 'Rhodium plating', desc: 'White gold given back its bright white colour.' },
      { name: 'Gold re-plating', desc: 'Faded plated pieces given a fresh layer of gold.' },
    ],
  },
  {
    icon: Scroll,
    title: 'Restoration',
    items: [
      { name: 'Inherited and older pieces', desc: 'Family jewelry repaired and refreshed so it can be worn again.' },
      { name: 'Remaking old jewelry', desc: 'Old or broken pieces reworked into a new design that suits you.' },
    ],
  },
]

const steps: { icon: LucideIcon; label: string; desc: string }[] = [
  { icon: Phone, label: 'Get in touch', desc: 'Send photos through the form or call us' },
  { icon: Calendar, label: 'Book a visit', desc: 'Bring the piece in by appointment' },
  { icon: Search, label: 'Assessment', desc: 'We check it and explain the work' },
  { icon: Sparkles, label: 'Repair', desc: 'Fixed, cleaned and finished' },
  { icon: ShieldCheck, label: 'Ready to wear', desc: 'We let you know when it is done' },
]

const AFTERCARE_HEADING = 'Made With Us?'
const AFTERCARE =
  'Pieces we craft come with one free cleaning in the first year. After that, cleaning and repairs are paid services. Resizing is always a paid service.'

const faq: { q: string; a: string }[] = [
  {
    q: 'What jewelry repairs do you offer in Toronto?',
    a: 'We resize and reshape rings, re-tip prongs, tighten and replace stones, repair broken chains and bracelets, replace clasps, fix earring posts and pendant bails, and clean, polish and repair grillz. We also clean, polish, rhodium plate and gold re-plate jewelry, and restore older pieces.',
  },
  {
    q: 'How much does a jewelry repair cost?',
    a: 'It depends on the piece, the metal and the work it needs. Send photos through our inquiry form or call (647) 562-4340, and we will explain the cost once we have seen it.',
  },
  {
    q: 'Can you resize my ring?',
    a: 'Yes. We resize most rings up or down, and reshape bands that have bent out of round. Some designs limit how far a ring can be resized, so we look at it first and tell you what is possible.',
  },
  {
    q: 'Is repair work covered for pieces you made?',
    a: 'Pieces we craft come with one free cleaning in the first year. After that, cleaning and repairs are paid services. Resizing is always a paid service.',
  },
  {
    q: 'Can you fix or refit my grillz?',
    a: 'We clean, polish and repair grillz. If your grillz no longer fit, refitting may need a new mold, which we can talk through when we see them.',
  },
  {
    q: 'Can you restore or remake old jewelry?',
    a: 'Yes. We repair and refresh inherited and older pieces so they can be worn again, and we can remake old or broken jewelry into a new custom design.',
  },
  {
    q: 'How do I book a repair?',
    a: 'Our studio at 624 Vaughan Rd, York, Toronto is open by appointment only, Monday to Friday 11 am to 7 pm and Saturday 11 am to 5 pm. Fill in our inquiry form with photos, or call (647) 562-4340 to book a time.',
  },
]

const relatedPages = [
  { name: 'Custom Rings', path: '/custom-rings-toronto' },
  { name: 'Custom Chains', path: '/custom-chains-toronto' },
  { name: 'Custom Grillz', path: '/custom-grillz-toronto' },
  { name: 'FAQ', path: '/faq' },
]

// ---------------------------------------------------------------------------
// Schema (matches the visible text above; no prices)
// ---------------------------------------------------------------------------

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  serviceType: 'Jewelry Repair',
  name: H1,
  description: HERO_SUB,
  url: PAGE_URL,
  provider: STORE_REF,
  areaServed: areaServedFor('toronto'),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Jewelry Repair and Cleaning Services',
    itemListElement: serviceGroups.map((group) => ({
      '@type': 'OfferCatalog',
      name: group.title,
      itemListElement: group.items.map((item) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: item.name, description: item.desc },
      })),
    })),
  },
}

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: 'Home', url: SITE_CONFIG.url },
  { name: 'Jewelry Repair Toronto', url: PAGE_URL },
])

const faqSchema = buildFaqSchema(faq)

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

const h2Class = 'text-3xl md:text-4xl font-bold text-white mb-3'
const headingFont = { fontFamily: 'var(--font-heading)' }
const primaryBtn =
  'inline-flex items-center gap-2 bg-glacier-grey text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-glacier-grey-light transition-all duration-300 shadow-xl hover:shadow-2xl'

export default function JewelryRepairPage() {
  // Section plan: 1. opening words on black with the two ways to start. 2. why us, with the page's
  // opening paragraph. 3. the services, six groups. 4. how a repair works, steps on one line.
  // 5. care for pieces made here. 6. reviews. 7. the studio: address, hours, booking. 8. questions.
  // 9. the closing band.
  return (
    <div className="pg" data-testid="repair-landing">
      {/* ===== HERO ===== */}
      <section className="pg-sec pg-dark city-open">
        <div className="wrap pg-stack">
          <h1 className="pg-h1">{H1}</h1>
          <p className="pg-text svc-sub">{HERO_SUB}</p>
          <div className="city-buttons">
            <NextLink href={FORM_HREF} className="btn btn--chalk" data-hero-cta>
              Request a Repair
            </NextLink>
            <a href={`tel:${SITE_CONFIG.phone}`} className="btn btn--chalk-line">
              <Phone width={16} height={16} aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE AL-ASALI, with the intro ===== */}
      <section className="pg-sec">
        <div className="wrap pg-split">
          <h2 className="pg-h2">
            Why Choose <span className="pg-nw">Al-Asali</span>
          </h2>
          <p className="pg-text">{INTRO}</p>
          <ul className="pg-items pg-items--2">
            {whyCards.map(({ title, text }) => (
              <li key={title}>
                <h3 className="pg-h3">{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="pg-sec pg-wall">
        <div className="wrap pg-split">
          <h2 className="pg-h2">Repair and Cleaning Services</h2>
          <p className="pg-text pg-split__wide">Not sure what your piece needs? Send a photo and we will tell you.</p>
          <div className="pg-items pg-items--3 pg-split__wide">
            {serviceGroups.map(({ title, items }) => (
              <div key={title}>
                <h3 className="pg-h3">{title}</h3>
                <ul className="svc-list">
                  {items.map((item) => (
                    <li key={item.name}>
                      <span className="svc-list__name">{item.name}.</span>{' '}
                      <span>{item.desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="pg-sec">
        <div className="wrap pg-stack pg-stack--wide">
          <h2 className="pg-h2">How a Repair Works</h2>
          <ol className="svc-steps" style={{ '--steps': steps.length } as CSSProperties}>
            {steps.map(({ label, desc }, i) => (
              <li key={label}>
                <span className="svc-steps__name">{i + 1}. {label}</span>
                <span className="svc-steps__desc">{desc}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== AFTERCARE FOR OUR OWN PIECES ===== */}
      <section className="pg-sec pg-wall">
        <div className="wrap pg-spec">
          <div className="pg-spec__head">
            <h2 className="pg-h2">{AFTERCARE_HEADING}</h2>
          </div>
          <div className="pg-spec__body">
            <p className="pg-text">{AFTERCARE}</p>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS (live Google reviews, same as service pages) ===== */}
      <ClientLiveReviewsStrip city="toronto" heading="What Our Toronto Clients Say" variant="light" />

      {/* ===== VISIT THE STUDIO ===== */}
      <section className="pg-sec pg-dark">
        <div className="wrap pg-split">
          <h2 className="pg-h2">Visit Our Toronto Studio</h2>
          <p className="pg-text pg-split__wide">Repairs are seen by appointment only, so we can give your piece our full attention.</p>
          <div className="pg-items pg-items--3 pg-split__wide">
            <div>
              <div className="pg-over">Address</div>
              <p className="svc-fact">624 Vaughan Rd<br />York, Toronto, ON M6E 2X3</p>
              <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="pg-a">
                Open in Google Maps
              </a>
            </div>
            <div>
              <div className="pg-over">Hours, by appointment</div>
              <ul className="loc__hours svc-hours">
                <li><span>Mon to Fri</span><span>11 am to 7 pm</span></li>
                <li><span>Saturday</span><span>11 am to 5 pm</span></li>
                <li><span>Sunday</span><span>Closed</span></li>
              </ul>
            </div>
            <div>
              <div className="pg-over">Book a time</div>
              <a href={`tel:${SITE_CONFIG.phone}`} className="svc-phone">
                {SITE_CONFIG.phoneDisplay}
              </a>
              <p>Or send photos through our inquiry form. Choose Other as the piece type and describe the repair.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ (answers in the HTML; FAQPage schema mirrors this list) ===== */}
      <section className="pg-sec pg-wall">
        <div className="wrap pg-stack pg-stack--wide">
          <h2 className="pg-h2">Jewelry Repair FAQs</h2>
          <div className="pg-faq pg-faq--2">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>
                  <h3>{item.q}</h3>
                  <span className="pg-faq__plus" aria-hidden="true">+</span>
                </summary>
                <div className="pg-faq__a">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA + RELATED PAGES + LOCAL TRUST ===== */}
      <section className="pg-sec pg-dark">
        <div className="wrap">
          <div className="pg-close">
            <div className="pg-stack">
              <h2 className="pg-h2">Ready to Get Your Piece Back?</h2>
              <p className="pg-text">
                Send us a few photos and a short note about what happened. We will get back to you about the next step.
              </p>
              <NextLink href={FORM_HREF} className="btn btn--chalk">
                Request a Repair
              </NextLink>
            </div>
            <div className="pg-close__more">
              <span className="pg-over">Also explore:</span>
              {relatedPages.map((page) => (
                <NextLink key={page.path} href={page.path} className="pg-a">
                  {page.name}
                </NextLink>
              ))}
            </div>
          </div>
          <div className="pg-trust">
            <span>
              <MapPin width={16} height={16} aria-hidden="true" />
              Toronto studio, serving the Greater Toronto Area
            </span>
            <span>
              <span className="pg-stars" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} width={16} height={16} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              5.0 on Google Reviews
            </span>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, breadcrumbSchema, faqSchema]) }}
      />
    </div>
  )
}
