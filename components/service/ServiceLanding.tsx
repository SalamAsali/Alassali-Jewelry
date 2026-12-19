import Link from 'next/link'
import { MapPin, MessageSquare, Diamond, ShieldCheck, ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { buildServiceSchema, buildBreadcrumbSchema, buildFaqSchema, buildOakvilleStoreSchema } from '@/lib/seo/schema'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'
import { bespokePath, type City } from '@/lib/locations'
import type { LandingEntry } from '@/lib/bespoke/content'
import { typeConfig, sizeConfig, servicePricing } from '@/lib/bespoke/config'
import { getWorkForType } from '@/lib/work'
import ServiceHero from './ServiceHero'
import SectionNav from './SectionNav'
import OptionsExplorer from './OptionsExplorer'
import ShapeGallery from './ShapeGallery'
import NaturalVsLab from './NaturalVsLab'
import GrillzConfigurator from './GrillzConfigurator'
import { ClarityLadder, PendantStyles, PriceGuide, TimelineSection, SizingNote, LocationCards, WorkRail, LocalTrust } from './Sections'
import Reviews from '@/components/kit/Reviews'
import FaqList from '@/components/kit/FaqList'
import { Ornament } from '@/components/kit/SectionHeader'
import SanityPicture from '@/components/kit/SanityPicture'

// Global "Why Choose Al-Asali" cards — identical across every bespoke page
const globalWhyCards: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MapPin, title: 'Made in Toronto', text: 'Every piece is crafted entirely in-house in Toronto. No outsourcing and no middlemen.' },
  { icon: Diamond, title: 'Ethically Sourced', text: 'Natural and lab-grown diamonds, conflict-free sapphires, rubies, and emeralds.' },
  { icon: MessageSquare, title: 'One-on-One Design', text: 'Personal consultation from concept to CAD rendering to finished piece.' },
  { icon: ShieldCheck, title: 'Premium Materials', text: '10K-18K gold, platinum, and sterling silver with optional gemstones.' },
]

const ICONS: Record<string, string> = {
  'engagement-rings': '/images/icons/engagement-rings.svg',
  'wedding-bands': '/images/icons/bridal-bands.svg',
  rings: '/images/icons/rings.svg',
  pendants: '/images/icons/pendants.svg',
  chains: '/images/icons/chains.svg',
  earrings: '/images/icons/earrings.svg',
  bracelets: '/images/icons/bracelets.svg',
  grillz: '/images/icons/grillz.svg',
}

const SHAPE_TYPES = ['engagement-rings', 'rings', 'earrings', 'bracelets', 'pendants', 'wedding-bands']
const DIAMOND_TYPES = ['engagement-rings', 'earrings', 'bracelets', 'wedding-bands']

export default async function ServiceLanding({ type, city, landing }: { type: string; city: City; landing: LandingEntry }) {
  const config = typeConfig[type]
  const cityName = city === 'oakville' ? 'Oakville' : 'Toronto'
  const noun = config.title.replace('Custom ', '')

  // Oakville reframes the consultation card around its own clients. "Made in
  // Toronto" deliberately stays as-is on every page — that is where the work
  // actually happens.
  const whyCards =
    city === 'oakville'
      ? globalWhyCards.map((c) =>
          c.title === 'One-on-One Design'
            ? { ...c, text: 'Private consultations for Oakville clients from concept to CAD rendering to finished piece.' }
            : c,
        )
      : globalWhyCards

  const portfolioCategory = type
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
  const portfolioHref = `/portfolio?category=${encodeURIComponent(portfolioCategory)}`
  const sizeInfo = sizeConfig[type] || sizeConfig['other']
  const photos = await getWorkForType(type, 10)

  const pricing = servicePricing[type]
  const serviceSchema = pricing
    ? buildServiceSchema({
        slug: type,
        city,
        serviceType: pricing.serviceType,
        name: landing.heroH1,
        description: landing.heroSub,
        minPrice: pricing.minPrice,
        maxPrice: pricing.maxPrice,
        styles: config.styles,
      })
    : null
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: `${config.title} ${cityName}`, url: `${SITE_CONFIG.url}${bespokePath(type, city)}` },
  ])
  const faqSchema = buildFaqSchema(landing.faq)
  // The root layout only emits the Toronto store node. Oakville pages need
  // their own branch node present so `provider` on the Service resolves.
  const branchStoreSchema = city === 'oakville' ? buildOakvilleStoreSchema() : null

  const showShapes = SHAPE_TYPES.includes(type)
  const nav = [
    ...(config.styles.length ? [{ id: 'styles', label: 'Styles' }] : []),
    { id: 'metals', label: 'Metals' },
    { id: 'stones', label: 'Stones' },
    ...(showShapes ? [{ id: 'shapes', label: 'Shapes' }] : []),
    ...(type === 'grillz' ? [{ id: 'configurations', label: 'Configurations' }] : []),
    ...(type === 'pendants' ? [{ id: 'pendant-styles', label: 'Pendant Styles' }] : []),
    ...(DIAMOND_TYPES.includes(type) ? [{ id: 'natural-vs-lab', label: 'Natural vs Lab' }] : []),
    { id: 'pricing', label: 'Pricing' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'faq', label: 'FAQ' },
  ]

  return (
    <div className="relative overflow-x-clip" data-testid="custom-landing">
      <ServiceHero
        h1={landing.heroH1}
        sub={landing.heroSub}
        designLabel={`Design Your ${noun}`}
        designHref={`/custom-form?type=${type}`}
        workHref={portfolioHref}
        crumbName={`${config.title} ${cityName}`}
        photos={photos.slice(0, 3)}
        icon={ICONS[type]}
      />

      <SectionNav items={nav} />

      {/* ===== WHY CHOOSE AL-ASALI ===== */}
      <section className="surface-paper py-16 sm:py-20">
        <div className="wrap">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
            <div className="lg:w-64 lg:shrink-0">
              <Ornament className="mb-4 text-gold-deep" />
              <h2 className="font-heading text-4xl leading-tight text-umber sm:text-[2.6rem]">Why Choose <span className="whitespace-nowrap">Al-Asali</span></h2>
            </div>
            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {whyCards.map((card) => {
                const CardIcon = card.icon
                return (
                  <div key={card.title} className="card-paper p-6">
                    <CardIcon className="mb-4 h-6 w-6 text-gold-deep" aria-hidden="true" />
                    <h3 className="font-heading text-xl text-umber">{card.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-umber-600">{card.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== INTRO + CONTEXT ===== */}
      <section className="surface-paper pb-16 sm:pb-20">
        <div className="wrap">
          <div className={`grid items-center gap-10 ${photos[3] ? 'lg:grid-cols-12' : ''}`}>
            <div className={photos[3] ? 'lg:col-span-7' : 'mx-auto max-w-3xl'}>
              <p className="border-l-2 border-gold/50 pl-6 text-lg leading-[1.85] text-umber-700 sm:pl-8 sm:text-xl">
                {landing.intro}
              </p>
            </div>
            {photos[3] ? (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[28px] border border-gold/25 bg-ink p-1.5">
                  <SanityPicture src={photos[3].src} alt={photos[3].name} sizes="(min-width: 1024px) 460px, 92vw" className="aspect-[4/5] h-auto w-full rounded-[22px] object-cover" />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <WorkRail photos={photos.slice(4)} href={portfolioHref} />

      {/* ===== STYLES / METALS / STONES (+ design brief) ===== */}
      <OptionsExplorer type={type} stoneNote={landing.stoneNote} />

      {/* ===== STONE SHAPES ===== */}
      {showShapes && <ShapeGallery id="shapes" blurbs={landing.shapeBlurbs} />}

      {/* ===== CROSS-REFERENCE to a closely related bespoke page ===== */}
      {landing.crossLink && (
        <section className="surface-paper pb-16 sm:pb-20">
          <div className="wrap">
            <p className="mx-auto max-w-3xl rounded-3xl border border-paper-300 bg-paper-50 px-7 py-6 text-center leading-relaxed text-umber-700">
              {landing.crossLink.map((part, i) =>
                typeof part === 'string' ? (
                  <span key={i}>{part}</span>
                ) : (
                  <Link
                    key={i}
                    href={part.path}
                    className="text-umber underline decoration-gold-deep/50 underline-offset-4 transition-colors hover:text-gold-deep"
                  >
                    {part.anchor}
                  </Link>
                ),
              )}
            </p>
          </div>
        </section>
      )}

      {/* ===== NATURAL VS LAB-GROWN (diamond-centric types) ===== */}
      {DIAMOND_TYPES.includes(type) && <NaturalVsLab id="natural-vs-lab" />}

      {/* ===== GRILLZ: teeth config + clarity ladder ===== */}
      {type === 'grillz' && (
        <>
          <GrillzConfigurator id="configurations" />
          <ClarityLadder />
        </>
      )}

      {/* ===== PENDANTS: Arabic calligraphy + religious + logo showcase ===== */}
      {type === 'pendants' && <PendantStyles city={city} id="pendant-styles" />}

      {/* ===== BUDGET GUIDE ===== */}
      <PriceGuide id="pricing" budgetGuide={landing.budgetGuide} />

      {/* ===== TIMELINE & PROCESS ===== */}
      <TimelineSection id="timeline" processNote={landing.processNote} differentiator={landing.differentiator} />

      {/* ===== SIZING INFO ===== */}
      <SizingNote label={sizeInfo.label} />

      {/* ===== TESTIMONIALS (live Google reviews, server-rendered) ===== */}
      <Reviews city={city} heading={`What Our ${cityName} Clients Say`} tone="paper" />

      {/* ===== HOW WE WORK TOGETHER ===== */}
      <LocationCards city={city} type={type} />

      {/* ===== FAQ (Schema eligible) ===== */}
      <section id="faq" className="surface-paper scroll-mt-[36px] py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+80px)]">
              <Ornament className="mb-5 text-gold-deep" />
              <h2 className="h-section text-umber">{config.seoNoun ? `${config.seoNoun} FAQs` : 'Frequently Asked Questions'}</h2>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={landing.faq} tone="paper" questionAs="h3" />
          </div>
        </div>
      </section>

      {/* ===== CTA + RELATED PAGES ===== */}
      <section className="surface-ink grain relative overflow-hidden">
        <div aria-hidden="true" className="lattice pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(60%_70%_at_50%_50%,black,transparent)]" />
        <div className="wrap relative py-20 text-center sm:py-28">
          <Ornament className="mb-6 text-gold" />
          <h2 className="mx-auto max-w-3xl font-heading text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">Ready to Create Your {noun}?</h2>
          <p className="mx-auto mt-6 max-w-xl text-mist-300">
            Start your custom journey and our master craftspeople will bring your vision to life within 24-48 hours of your inquiry.
          </p>
          <Link href={`/custom-form?type=${type}`} className="btn-gold mt-10">
            Start Your Journey <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <div className="mx-auto mt-14 flex max-w-3xl flex-col items-center justify-center gap-3 border-t border-white/10 pt-8 sm:flex-row sm:flex-wrap sm:gap-4">
            <span className="text-sm text-mist-400">Also explore:</span>
            {landing.relatedPages.map((page) => (
              <Link
                key={page.path}
                href={page.path}
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-mist transition-colors hover:border-gold/60 hover:text-gold-light"
              >
                {page.name} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LOCAL TRUST ===== */}
      <LocalTrust />

      {/* Schema JSON-LD: Service + BreadcrumbList + FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([branchStoreSchema, serviceSchema, breadcrumbSchema, faqSchema].filter(Boolean)),
        }}
      />
    </div>
  )
}
