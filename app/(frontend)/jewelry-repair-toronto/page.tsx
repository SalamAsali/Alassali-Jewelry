import type { Metadata } from 'next'
import NextLink from 'next/link'
import {
  ArrowRight, Circle, Link as LinkIcon, CircleDot, Flame, Sparkles, Scroll,
  MapPin, Phone, Clock, Search, ShieldCheck, Gem, Star, Calendar,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import DiamondPattern from '@/components/DiamondPattern'
import DotPattern from '@/components/DotPattern'
import FloatingDiamonds from '@/components/FloatingDiamonds'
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
 * times, specific resizing terms, and any claim about servicing pieces made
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
  'Pieces we craft come with a lifetime warranty against manufacturing defects, plus free polishing and rhodium re-plating. Resizing terms depend on your piece, and we confirm them when you get in touch. Repairs for normal wear are available at reasonable rates.'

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
    a: 'Pieces we craft come with a lifetime warranty against manufacturing defects, plus free polishing and rhodium re-plating. Resizing terms depend on your piece, and we confirm them when you get in touch. Repairs for normal wear are available at reasonable rates.',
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
  return (
    <div className="min-h-screen bg-soft-black relative overflow-hidden" data-testid="repair-landing">
      <DotPattern />
      <DiamondPattern className="text-white" />
      <FloatingDiamonds />

      <div className="relative z-10">
        {/* ===== HERO ===== */}
        <section className="min-h-[70vh] flex items-center justify-center text-center px-4 py-20">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6" style={headingFont}>
              {H1}
            </h1>
            <p className="text-xl md:text-2xl text-stone font-light mb-10 max-w-3xl mx-auto leading-relaxed">
              {HERO_SUB}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <NextLink href={FORM_HREF} className={primaryBtn}>
                Request a Repair <ArrowRight className="w-5 h-5" />
              </NextLink>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-soft-black transition-all duration-300"
              >
                <Phone className="w-4 h-4" /> {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        {/* ===== WHY CHOOSE AL-ASALI ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-14" style={headingFont}>
              Why Choose Al-Asali
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyCards.map(({ icon: CardIcon, title, text }) => (
                <div key={title} className="bg-charcoal/50 border border-glacier-grey/20 rounded-xl p-6 text-center hover:border-glacier-grey/40 transition-all">
                  <div className="w-14 h-14 rounded-full bg-glacier-grey/10 border border-glacier-grey/30 flex items-center justify-center mx-auto mb-4">
                    <CardIcon className="w-7 h-7 text-glacier-grey" />
                  </div>
                  <h3 className="text-white font-bold mb-2">{title}</h3>
                  <p className="text-stone text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== INTRO ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-stone leading-relaxed">{INTRO}</p>
          </div>
        </section>

        {/* ===== SERVICES ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10" id="services">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className={h2Class} style={headingFont}>Repair and Cleaning Services</h2>
              <p className="text-stone max-w-2xl mx-auto">Not sure what your piece needs? Send a photo and we will tell you.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceGroups.map(({ icon: GroupIcon, title, items }) => (
                <div key={title} className="bg-charcoal/50 border border-glacier-grey/20 rounded-2xl p-7 hover:border-glacier-grey/40 transition-all">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-full bg-glacier-grey/10 border border-glacier-grey/30 flex items-center justify-center flex-shrink-0">
                      <GroupIcon className="w-5 h-5 text-glacier-grey" />
                    </div>
                    <h3 className="text-white text-xl font-bold" style={headingFont}>{title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li key={item.name} className="text-sm leading-relaxed">
                        <span className="text-white font-semibold">{item.name}.</span>{' '}
                        <span className="text-stone">{item.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROCESS ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className={h2Class} style={headingFont}>How a Repair Works</h2>
            </div>
            <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {steps.map(({ icon: StepIcon, label, desc }, i) => (
                <li key={label} className="flex flex-col items-center justify-center p-5 rounded-xl bg-charcoal/50 border border-glacier-grey/20">
                  <StepIcon className="w-7 h-7 mb-2 text-glacier-grey/60" />
                  <span className="text-white font-medium text-xs text-center mb-1">{i + 1}. {label}</span>
                  <span className="text-stone text-[11px] text-center">{desc}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== AFTERCARE FOR OUR OWN PIECES ===== */}
        <section className="py-16 px-4 border-t border-glacier-grey/10">
          <div className="max-w-3xl mx-auto">
            <div className="bg-charcoal/50 border border-glacier-grey/20 rounded-xl p-8 text-center">
              <h2 className="text-xl font-bold text-white mb-3" style={headingFont}>{AFTERCARE_HEADING}</h2>
              <p className="text-stone text-sm leading-relaxed">{AFTERCARE}</p>
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIALS (live Google reviews, same as service pages) ===== */}
        <ClientLiveReviewsStrip city="toronto" heading="What Our Toronto Clients Say" />

        {/* ===== VISIT THE STUDIO ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className={h2Class} style={headingFont}>Visit Our Toronto Studio</h2>
              <p className="text-stone max-w-2xl mx-auto">Repairs are seen by appointment only, so we can give your piece our full attention.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-charcoal/50 border border-glacier-grey/20 rounded-2xl p-8">
                <MapPin className="w-6 h-6 text-glacier-grey mb-4" />
                <div className="text-xs uppercase tracking-wide text-glacier-grey mb-2">Address</div>
                <p className="text-white text-sm leading-relaxed mb-3">624 Vaughan Rd<br />York, Toronto, ON M6E 2X3</p>
                <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-glacier-grey text-sm font-medium hover:text-glacier-grey-light hover:underline">
                  Open in Google Maps →
                </a>
              </div>
              <div className="bg-charcoal/50 border border-glacier-grey/20 rounded-2xl p-8">
                <Clock className="w-6 h-6 text-glacier-grey mb-4" />
                <div className="text-xs uppercase tracking-wide text-glacier-grey mb-2">Hours, by appointment</div>
                <ul className="text-sm space-y-1.5">
                  <li className="flex justify-between gap-4"><span className="text-stone">Mon to Fri</span><span className="text-white">11 am to 7 pm</span></li>
                  <li className="flex justify-between gap-4"><span className="text-stone">Saturday</span><span className="text-white">11 am to 5 pm</span></li>
                  <li className="flex justify-between gap-4"><span className="text-stone">Sunday</span><span className="text-white">Closed</span></li>
                </ul>
              </div>
              <div className="bg-charcoal/50 border border-glacier-grey/20 rounded-2xl p-8">
                <Phone className="w-6 h-6 text-glacier-grey mb-4" />
                <div className="text-xs uppercase tracking-wide text-glacier-grey mb-2">Book a time</div>
                <a href={`tel:${SITE_CONFIG.phone}`} className="block text-white text-lg font-semibold mb-3 hover:text-glacier-grey" style={headingFont}>
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <p className="text-stone text-sm leading-relaxed">Or send photos through our inquiry form. Choose Other as the piece type and describe the repair.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FAQ (answers in the HTML; FAQPage schema mirrors this list) ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12" style={headingFont}>
              Jewelry Repair FAQs
            </h2>
            <div className="space-y-3">
              {faq.map((item) => (
                <details key={item.q} className="group bg-charcoal/50 border border-glacier-grey/20 rounded-xl overflow-hidden hover:border-glacier-grey/40 transition-colors">
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none">
                    <h3 className="text-white font-bold text-sm md:text-base">{item.q}</h3>
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-glacier-grey flex items-center justify-center text-white group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <div className="px-5 pb-5 text-stone text-sm leading-relaxed">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA + RELATED PAGES ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={headingFont}>
              Ready to Get Your Piece Back?
            </h2>
            <p className="text-stone mb-8 max-w-xl mx-auto">
              Send us a few photos and a short note about what happened. We will get back to you about the next step.
            </p>
            <NextLink href={FORM_HREF} className={`${primaryBtn} mb-12`}>
              Request a Repair <ArrowRight className="w-5 h-5" />
            </NextLink>
            <div className="flex flex-wrap justify-center gap-6 pt-4 border-t border-glacier-grey/10">
              <span className="text-stone text-sm">Also explore:</span>
              {relatedPages.map((page) => (
                <NextLink key={page.path} href={page.path} className="text-glacier-grey text-sm font-medium hover:text-glacier-grey-light hover:underline transition-all">
                  {page.name} →
                </NextLink>
              ))}
            </div>
          </div>
        </section>

        {/* ===== LOCAL TRUST ===== */}
        <section className="py-12 px-4 border-t border-glacier-grey/10">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-glacier-grey" />
              <span className="text-stone text-sm">Toronto studio, serving the Greater Toronto Area</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-stone text-sm ml-2">5.0 on Google Reviews</span>
            </div>
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, breadcrumbSchema, faqSchema]) }}
      />
    </div>
  )
}
