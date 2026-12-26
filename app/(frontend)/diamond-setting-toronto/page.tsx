import type { Metadata } from 'next'
import NextLink from 'next/link'
import Image from 'next/image'
import {
  ArrowRight, MapPin, Phone, Search, Gem, Star, Hammer,
  MessageSquare, PenTool, ShieldCheck, Sparkles,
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

const gallery: { src: string; alt: string }[] = [
  { src: '/images/portfolio/engagement-oval-halo-ring.jpg', alt: 'Oval diamond halo engagement ring set in Toronto' },
  { src: '/images/portfolio/rings-pave-dome-duo.png', alt: 'Two pavé diamond dome rings' },
  { src: '/images/portfolio/pendants-g-initial.jpg', alt: 'Diamond-set script initial pendant' },
]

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
  return (
    <div className="min-h-screen bg-soft-black relative overflow-hidden text-pretty [&_h1]:text-balance [&_h2]:text-balance [&_h3]:text-balance [&_li_span]:text-balance [&_p.text-sm]:text-balance" data-testid="diamond-setting-landing">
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
                Start Your Piece <ArrowRight className="w-5 h-5" />
              </NextLink>
              <NextLink
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-soft-black transition-all duration-300"
              >
                View Our Work
              </NextLink>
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

        {/* ===== SETTING STYLES ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10" id="setting-styles">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className={h2Class} style={headingFont}>Setting Styles</h2>
              <p className="text-stone max-w-2xl mx-auto">Not sure which setting suits your design? We will walk you through it.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {settingStyles.map((s) => (
                <div key={s.name} className="bg-charcoal/50 border border-glacier-grey/20 rounded-2xl p-7 hover:border-glacier-grey/40 transition-all">
                  <h3 className="text-white text-xl font-bold mb-3" style={headingFont}>{s.name}</h3>
                  <p className="text-stone text-sm leading-relaxed mb-3">{s.desc}</p>
                  <p className="text-xs uppercase tracking-wide text-glacier-grey">Popular for: <span className="normal-case tracking-normal text-white">{s.usedFor}</span></p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== GALLERY ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className={h2Class} style={headingFont}>Stones We Have Set</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {gallery.map((g) => (
                <div key={g.src} className="relative aspect-square rounded-2xl overflow-hidden border border-glacier-grey/20 bg-charcoal/50">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <NextLink href="/portfolio" className="text-glacier-grey text-sm font-medium hover:text-glacier-grey-light hover:underline">
                See the full portfolio →
              </NextLink>
            </div>
          </div>
        </section>

        {/* ===== WHERE WE SET STONES ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className={h2Class} style={headingFont}>Pieces We Set</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {pieces.map((p) => (
                <NextLink key={p.path} href={p.path} className="block bg-charcoal/50 border border-glacier-grey/20 rounded-xl p-5 hover:border-glacier-grey/40 transition-all">
                  <h3 className="text-white font-bold mb-2">{p.name} →</h3>
                  <p className="text-stone text-sm leading-relaxed">{p.text}</p>
                </NextLink>
              ))}
            </div>
          </div>
        </section>

        {/* ===== HEIRLOOM RESETS ===== */}
        <section className="py-16 px-4 border-t border-glacier-grey/10">
          <div className="max-w-3xl mx-auto">
            <div className="bg-charcoal/50 border border-glacier-grey/20 rounded-xl p-8 text-center">
              <h2 className="text-xl font-bold text-white mb-3" style={headingFont}>{HEIRLOOM_HEADING}</h2>
              <p className="text-stone text-sm leading-relaxed">{HEIRLOOM}</p>
            </div>
          </div>
        </section>

        {/* ===== PROCESS ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className={h2Class} style={headingFont}>Our Setting Process</h2>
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

        {/* ===== TESTIMONIALS ===== */}
        <ClientLiveReviewsStrip city="toronto" heading="What Our Toronto Clients Say" />

        {/* ===== FAQ ===== */}
        <section className="py-20 px-4 border-t border-glacier-grey/10">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12" style={headingFont}>
              Diamond Setting FAQs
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
              Ready to Set Your Stone?
            </h2>
            <p className="text-stone mb-8 max-w-xl mx-auto">
              Tell us about your piece and your stones, and book a free consultation with our master jeweler.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <NextLink href={FORM_HREF} className={primaryBtn}>
                Start Your Piece <ArrowRight className="w-5 h-5" />
              </NextLink>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-soft-black transition-all duration-300"
              >
                <Phone className="w-4 h-4" /> {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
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
              <span className="text-stone text-sm">Hand-set in Toronto, serving the Greater Toronto Area</span>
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
