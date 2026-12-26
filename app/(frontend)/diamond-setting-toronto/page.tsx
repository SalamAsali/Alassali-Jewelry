import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import TapGallery from '@/components/home/TapGallery'
import NextLink from 'next/link'
import Image from 'next/image'
import {
  ArrowRight, MapPin, Phone, Search, Gem, Star, Hammer,
  MessageSquare, PenTool, ShieldCheck, Sparkles,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import ClientLiveReviewsStrip from '@/components/reviews/ClientLiveReviewsStrip'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'
import { STORE_REF, areaServedFor, buildBreadcrumbSchema, buildFaqSchema } from '@/lib/seo/schema'

/**
 * Diamond setting service page (Toronto). Same layout and components as
 * /jewelry-repair-toronto: a server component, so all copy and FAQ answers
 * are in the initial HTML, with copy kept in JS strings.
 *
 * Every claim here is already made elsewhere on the site (product page FAQs,
 * stone notes, the homepage and the master jeweler page). No prices, times
 * or guarantees, and the Service schema carries no Offer.
 */

const PATH = '/diamond-setting-toronto'
const PAGE_URL = `${SITE_CONFIG.url}${PATH}`
const FORM_HREF = '/custom-form'

const TITLE = 'Diamond Setting Toronto | Al-Asali Jewelry'
const DESCRIPTION =
  'Natural and lab-grown diamonds and gemstones hand-set in our Toronto studio. Prong, bezel, channel, pavé, flush and tension settings, plus heirloom resets.'

const H1 = 'Diamond Setting in Toronto'
const HERO_SUB =
  'Natural and lab-grown diamonds and gemstones, hand-set by our master jeweler in our Toronto studio. For new custom pieces and treasured family stones.'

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
  { icon: Hammer, title: 'Set In-House', text: 'Every piece is designed, cast, set and finished in our Toronto studio. Nothing gets outsourced.' },
  { icon: Search, title: 'Checked Under the Loupe', text: 'Mohammad checks every stone under the loupe himself before it is set.' },
  { icon: Gem, title: 'Real Stones', text: 'Natural and lab-grown diamonds and gemstones. No cubic zirconia or moissanite on any piece.' },
  { icon: ShieldCheck, title: 'Your Own Stones', text: 'We can set a gemstone you source, or reset diamonds from a family piece.' },
]

const INTRO =
  'The setting decides how a stone catches the light and how well it holds up to daily wear. At Al-Asali Jewelry, our master jeweler hand-sets every diamond and gemstone in our Toronto studio, whether it is the centre stone of an engagement ring, a row of diamonds in a wedding band or a fully iced-out grill. We help you choose the setting that suits your design and the way you will wear it.'

const settingStyles: { name: string; desc: string; usedFor: string }[] = [
  { name: 'Prong', desc: 'Small metal claws hold the stone and let in the most light.', usedFor: 'Solitaires and tennis bracelets' },
  { name: 'Bezel', desc: 'A rim of metal wraps around the stone for a smooth, secure hold.', usedFor: 'Centre stones in rings and pendants' },
  { name: 'Channel', desc: 'Stones sit in a row between two walls of metal, with no prongs showing.', usedFor: 'Wedding bands, eternity bands and grillz' },
  { name: 'Pavé', desc: 'Many small diamonds set close together so the surface sparkles.', usedFor: 'Hoops, name pendants, bangles and grillz' },
  { name: 'Halo', desc: 'A ring of smaller diamonds frames a centre stone.', usedFor: 'Engagement rings and photo pendants' },
  { name: 'Flush', desc: 'The stone sits level with the metal for a clean, low look.', usedFor: 'Rings for everyday wear' },
  { name: 'Tension', desc: 'The stone is held between the two ends of the band.', usedFor: 'Modern custom rings' },
  { name: 'Bead and shared prong', desc: 'Small beads or shared claws hold each stone in a band.', usedFor: 'Wedding and anniversary bands' },
  { name: 'Diamond dust', desc: 'Tiny diamonds set across a surface for subtle sparkle.', usedFor: 'Grillz' },
]

const pieces: { name: string; path: string; text: string }[] = [
  { name: 'Engagement Rings', path: '/custom-engagement-rings-toronto', text: 'Solitaire, halo, three-stone and bezel-set centre stones.' },
  { name: 'Wedding Bands', path: '/custom-wedding-bands-toronto', text: 'Eternity, half-eternity and birthstone bands.' },
  { name: 'Rings', path: '/custom-rings-toronto', text: 'Signet, statement and stackable rings with flush, prong or channel stones.' },
  { name: 'Pendants', path: '/custom-pendants-toronto', text: 'Diamond initials, pavé name pendants and bezel-set centre stones.' },
  { name: 'Earrings', path: '/custom-earrings-toronto', text: 'Diamond studs, pavé hoops and drops with coloured gemstones.' },
  { name: 'Bracelets', path: '/custom-bracelets-toronto', text: 'Tennis bracelets, pavé bangles and diamond-accent cuffs.' },
  { name: 'Grillz', path: '/custom-grillz-toronto', text: 'Channel-set, diamond dust and fully iced-out sets in real diamonds.' },
]

const HEIRLOOM_HEADING = 'Heirloom Resets'
const HEIRLOOM =
  'Heirloom resets are some of our most meaningful projects. We carefully remove the stones from your existing piece and set them into your new custom design, preserving the sentiment while giving it a look that suits you today.'

const steps: { icon: LucideIcon; label: string; desc: string }[] = [
  { icon: MessageSquare, label: 'Consultation', desc: 'Free, virtual or in person by appointment' },
  { icon: Gem, label: 'Choose stones', desc: 'Compare natural and lab-grown options' },
  { icon: PenTool, label: 'Design', desc: 'Approve your CAD rendering first' },
  { icon: Search, label: 'Loupe check', desc: 'Each stone checked before it is set' },
  { icon: Sparkles, label: 'Hand-setting', desc: 'Set and tightened in our studio' },
]

// Real pixel sizes, so a tap can open each photo full screen and none is drawn past its size.
const gallery: { src: string; alt: string; width: number; height: number; focus: string }[] = [
  { src: '/images/portfolio/engagement-oval-halo-ring.jpg', alt: 'Oval diamond halo engagement ring set in Toronto', width: 1789, height: 2352, focus: '50% 45%' },
  { src: '/images/portfolio/rings-pave-dome-duo.png', alt: 'Two pavé diamond dome rings', width: 1800, height: 2231, focus: '50% 50%' },
  { src: '/images/portfolio/pendants-g-initial.jpg', alt: 'Diamond-set script initial pendant', width: 910, height: 1224, focus: '50% 50%' },
]

// The photo the studio approved for this page: the front of the ring only.
// Its sides may show a client's name, so no other view of it is shown anywhere.
const leadPhoto = {
  src: '/images/home/index-setting-j-signet-front-460x760.webp',
  alt: 'Custom Two-Tone Rose and White Gold Iced-Out Pave "J" Signet Ring, front',
  width: 460,
  height: 760,
}

const faq: { q: string; a: string }[] = [
  {
    q: 'What diamond setting styles do you offer?',
    a: 'We set stones in prong, bezel, channel, pavé, flush and tension settings, as well as halo, bead, shared prong and diamond dust designs. We help you choose the one that suits your piece and how you will wear it.',
  },
  {
    q: 'Who sets the stones?',
    a: 'Our master jeweler hand-sets every stone in our Toronto studio. Mohammad checks each stone under the loupe himself before it is set, and nothing is sent out to another workshop.',
  },
  {
    q: 'Can you set a stone I already have?',
    a: 'Yes. We can set natural or lab-grown diamonds, sapphires, rubies, emeralds, birthstones or any gemstone you source.',
  },
  {
    q: 'Can you set stones into jewelry from another jeweler or into a watch?',
    a: 'Yes. We can set new stones into jewelry made elsewhere and into watches. Bring the piece to a free consultation and we will look at it with you.',
  },
  {
    q: 'Can you reset a family diamond into a new piece?',
    a: 'Yes. We carefully remove the stones from your existing piece and set them into your new custom design, preserving the sentiment while modernizing the look.',
  },
  {
    q: 'Should I choose a natural or lab-grown diamond?',
    a: 'Both are real diamonds. Lab-grown diamonds bring the price down and give you a larger size for your budget, while natural diamonds hold long-term value and carry heirloom sentiment. We never use cubic zirconia or moissanite on any piece. We can show you loose stones of both during your consultation.',
  },
  {
    q: 'How do I start a diamond setting project?',
    a: 'Book a free consultation through our inquiry form or call (647) 562-4340. Our Toronto studio at 624 Vaughan Rd works by appointment only, and we also meet virtually by Zoom, phone or message.',
  },
]

const relatedPages = [
  { name: 'Custom Engagement Rings', path: '/custom-engagement-rings-toronto' },
  { name: 'Custom Rings', path: '/custom-rings-toronto' },
  { name: 'Custom Grillz', path: '/custom-grillz-toronto' },
  { name: 'Jewelry Repair', path: '/jewelry-repair-toronto' },
]

// ---------------------------------------------------------------------------
// Schema (matches the visible text above; no prices)
// ---------------------------------------------------------------------------

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  serviceType: 'Diamond Setting',
  name: H1,
  description: HERO_SUB,
  url: PAGE_URL,
  provider: STORE_REF,
  areaServed: areaServedFor('toronto'),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Diamond and Gemstone Setting Styles',
    itemListElement: settingStyles.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: `${s.name} setting`, description: s.desc },
    })),
  },
}

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: 'Home', url: SITE_CONFIG.url },
  { name: 'Diamond Setting Toronto', url: PAGE_URL },
])

const faqSchema = buildFaqSchema(faq)

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

const h2Class = 'text-3xl md:text-4xl font-bold text-white mb-3'
const headingFont = { fontFamily: 'var(--font-heading)' }
const primaryBtn =
  'inline-flex items-center gap-2 bg-glacier-grey text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-glacier-grey-light transition-all duration-300 shadow-xl hover:shadow-2xl'

export default function DiamondSettingPage() {
  // Section plan: 1. opening words on black, one hand-set piece at its real size beside them.
  // 2. why us, with the page's opening paragraph. 3. the setting styles. 4. stones we have set:
  // three photos that open full screen. 5. the kinds of piece we set, each a link. 6. heirloom
  // resets. 7. the setting process, steps on one line. 8. reviews. 9. questions. 10. the closing band.
  return (
    <div className="pg" data-testid="diamond-setting-landing">
      {/* ===== HERO ===== */}
      <section className="pg-sec pg-dark city-open">
        <div className="wrap svc-open">
          <div className="pg-stack">
            <h1 className="pg-h1">{H1}</h1>
            <p className="pg-text svc-sub">{HERO_SUB}</p>
            <div className="city-buttons">
              <NextLink href={FORM_HREF} className="btn btn--chalk" data-hero-cta>
                Start Your Piece
              </NextLink>
              <NextLink href="/portfolio" className="btn btn--chalk-line">
                View Our Work
              </NextLink>
            </div>
          </div>
          <TapGallery className="svc-open__pic" items={[leadPhoto]} sizes="460px" />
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

      {/* ===== SETTING STYLES ===== */}
      <section id="setting-styles" className="pg-sec pg-wall">
        <div className="wrap pg-split">
          <h2 className="pg-h2">Setting Styles</h2>
          <p className="pg-text pg-split__wide">Not sure which setting suits your design? We will walk you through it.</p>
          <div className="pg-items pg-items--3 pg-split__wide">
            {settingStyles.map((s) => (
              <div key={s.name}>
                <h3 className="pg-h3">{s.name}</h3>
                <p>{s.desc}</p>
                <p className="svc-used">Popular for: <span>{s.usedFor}</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="pg-sec">
        <div className="wrap pg-stack pg-stack--wide">
          <h2 className="pg-h2">Stones We Have Set</h2>
          <TapGallery className="svc-gallery" items={gallery} sizes="(min-width: 640px) 33vw, 100vw" />
          <div>
            <NextLink href="/portfolio" className="pg-a">
              See the full portfolio
            </NextLink>
          </div>
        </div>
      </section>

      {/* ===== WHERE WE SET STONES ===== */}
      <section className="pg-sec pg-wall">
        <div className="wrap pg-spec">
          <div className="pg-spec__head">
            <h2 className="pg-h2">Pieces We Set</h2>
          </div>
          <div className="svc-links">
            {pieces.map((p) => (
              <NextLink key={p.path} href={p.path} className="svc-link">
                {/* the heading keeps its live text, arrow included; the arrow is just not drawn */}
                <h3 className="pg-h3">{p.name} <span className="pg-hide" aria-hidden="true">→</span></h3>
                <p>{p.text}</p>
              </NextLink>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HEIRLOOM RESETS ===== */}
      <section className="pg-sec">
        <div className="wrap pg-spec">
          <div className="pg-spec__head">
            <h2 className="pg-h2">{HEIRLOOM_HEADING}</h2>
          </div>
          <div className="pg-spec__body">
            <p className="pg-text">{HEIRLOOM}</p>
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="pg-sec pg-dark">
        <div className="wrap pg-stack pg-stack--wide">
          <h2 className="pg-h2">Our Setting Process</h2>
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

      {/* ===== TESTIMONIALS ===== */}
      <ClientLiveReviewsStrip city="toronto" heading="What Our Toronto Clients Say" variant="light" />

      {/* ===== FAQ ===== */}
      <section className="pg-sec pg-wall">
        <div className="wrap pg-stack pg-stack--wide">
          <h2 className="pg-h2">Diamond Setting FAQs</h2>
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
              <h2 className="pg-h2">Ready to Set Your Stone?</h2>
              <p className="pg-text">
                Tell us about your piece and your stones, and book a free consultation with our master jeweler.
              </p>
              <div className="city-buttons">
                <NextLink href={FORM_HREF} className="btn btn--chalk">
                  Start Your Piece
                </NextLink>
                <a href={`tel:${SITE_CONFIG.phone}`} className="btn btn--chalk-line">
                  <Phone width={16} height={16} aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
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
              Hand-set in Toronto, serving the Greater Toronto Area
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
