import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { LOCATIONS, SERVICES, getLocation, getFullAddress } from '@/lib/locations'
import { MapPin, Phone, Clock, CalendarClock, ArrowRight, Gem, Shield, Diamond, Award, Video, Hammer } from 'lucide-react'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { buildBreadcrumbSchema, buildOakvilleStoreSchema } from '@/lib/seo/schema'
import { fetchGoogleReviews } from '@/lib/reviews/googlePlaces'
import { SITE_CONFIG, OAKVILLE_LOCATION } from '@/lib/seo/siteConfig'
import { getCoverPerType } from '@/lib/work'
import SanityPicture from '@/components/kit/SanityPicture'
import CategoryGlyph from '@/components/kit/CategoryGlyph'
import MapFacade from '@/components/kit/MapFacade'
import Reviews from '@/components/kit/Reviews'
import CtaBand from '@/components/kit/CtaBand'
import { Ornament } from '@/components/kit/SectionHeader'
import { DiamondLines } from '@/components/home/HomeHero'

// Line icon per service, for the tile shown when a category has no photo yet.
const SERVICE_ICONS: Record<string, string> = {
  'engagement-rings': '/images/icons/engagement-rings.svg',
  'wedding-bands': '/images/icons/bridal-bands.svg',
  rings: '/images/icons/rings.svg',
  pendants: '/images/icons/pendants.svg',
  chains: '/images/icons/chains.svg',
  earrings: '/images/icons/earrings.svg',
  bracelets: '/images/icons/bracelets.svg',
  grillz: '/images/icons/grillz.svg',
}

type Props = { params: Promise<{ city: string }> }

// Studio hours — shared across both meeting locations.
const HOURS = [
  { days: 'Monday – Friday', time: '11:00 AM – 7:00 PM' },
  { days: 'Saturday', time: '11:00 AM – 5:00 PM' },
  { days: 'Sunday', time: 'Closed' },
]

const OAKVILLE_EMBED =
  'https://www.google.com/maps?q=Al-asali%20Custom%20Jewelry%20Oakville%2C%203148%20Sixth%20Line%2C%20Oakville%2C%20ON%20L6M%204J9&output=embed'

export async function generateStaticParams() {
  return LOCATIONS.map((l) => ({ city: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params
  const loc = getLocation(city)
  if (!loc || loc.slug === 'toronto') return {}
  return {
    title: `Custom Jeweler in ${loc.name}`,
    description: `Custom jeweler in ${loc.name} for engagement rings, wedding bands, gold chains, pendants, and grillz. Meet by appointment or virtually, handcrafted in-house in Toronto. 10K, 14K, 18K gold, GIA diamonds. Book a free consultation.`,
    alternates: { canonical: `https://www.alasalicustomjewelry.ca/${city}` },
    openGraph: mergeOpenGraph({
      title: `Custom Jeweler in ${loc.name} | Al-Asali Jewelry`,
      description: `Serving ${loc.name} by appointment & virtually. Custom engagement rings, gold chains, grillz & more, handcrafted in-house in Toronto.`,
      url: `/${city}`,
    }),
  }
}

const heroLink = 'text-mist underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-light'

export default async function CityPage({ params }: Props) {
  const { city } = await params
  const loc = getLocation(city)
  if (!loc) notFound()

  // Toronto → homepage
  if (loc.slug === 'toronto') redirect('/')

  // This location's own Google reviews, so the schema rating below describes
  // Oakville rather than inheriting Toronto's.
  const [oakvilleReviews, covers] = await Promise.all([fetchGoogleReviews('oakville'), getCoverPerType()])
  const tel = `tel:${loc.phone.replace(/[^0-9+]/g, '')}`

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="surface-ink grain relative overflow-hidden">
        <DiamondLines className="pointer-events-none absolute -right-32 -top-20 h-[620px] w-[620px] text-gold/[0.09]" />
        <div className="wrap relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6 text-gold">By Appointment &amp; Virtual · Crafted in Toronto</p>
            <h1 className="mb-7">
              <span className="display-metal block font-heading text-[clamp(3.6rem,15vw,7.8rem)] leading-[0.86] tracking-[0.015em]">
                {loc.name.toUpperCase()}
              </span>
              <span className="mt-3 block font-accent text-4xl italic text-mist-200 sm:text-5xl">Custom Jewelry</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-mist-300 sm:text-lg">
              In our Toronto studio, we handcraft{' '}
              <Link href={`/custom-engagement-rings-${loc.slug}`} className={heroLink}>engagement rings</Link>,{' '}
              <Link href={`/custom-wedding-bands-${loc.slug}`} className={heroLink}>wedding bands</Link>,{' '}
              <Link href={`/custom-chains-${loc.slug}`} className={heroLink}>gold chains</Link>,{' '}
              <Link href={`/custom-pendants-${loc.slug}`} className={heroLink}>pendants</Link>, and{' '}
              <Link href={`/custom-grillz-${loc.slug}`} className={heroLink}>grillz</Link>{' '}
              designed with you in {loc.name}. Meet our custom jeweler in {loc.name} by appointment, or work with us fully online.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/custom-form" className="btn-gold">
                Book Free Consultation
              </Link>
              <a href={tel} className="btn-ghost-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {loc.phone}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[28px] border border-gold/25 bg-ink-800 p-1.5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
              <MapFacade
                embedUrl={OAKVILLE_EMBED}
                directionsUrl={OAKVILLE_LOCATION.googleMapsUrl}
                title={`${loc.name} studio location | Al-Asali Custom Jewelry`}
                address={getFullAddress(loc)}
                tone="ink"
                className="aspect-[4/3.4] rounded-[22px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="border-b border-paper-300 bg-paper-200">
        <div className="wrap flex flex-col items-center justify-center gap-x-10 gap-y-3 py-5 text-sm sm:flex-row">
          <div className="flex items-center gap-2 text-umber-700">
            <MapPin className="h-4 w-4 text-gold-deep" aria-hidden="true" />
            <span>{getFullAddress(loc)}</span>
          </div>
          <div className="flex items-center gap-2 font-semibold text-umber">
            <CalendarClock className="h-4 w-4 text-gold-deep" aria-hidden="true" />
            <span>By appointment only</span>
          </div>
          <a href={tel} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 font-semibold text-mist transition-colors hover:bg-ink-600">
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            {loc.phone}
          </a>
        </div>
      </section>

      {/* How we work — virtual-first + by-appointment meeting space */}
      <section className="surface-paper py-20 sm:py-28">
        <div className="wrap">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <Ornament className="mb-5 text-gold-deep" />
            <h2 className="h-section text-umber">How We Work With {loc.name} Clients</h2>
            <p className="lede mt-5 text-umber-600">
              Most {loc.name} clients design their custom jewelry with us virtually: send over your ideas, references, and budget, and we&rsquo;ll walk you through every step. If you&rsquo;d prefer to sit down together, our {loc.name} studio is open for private, by-appointment consultations. Every custom piece is then made entirely in-house at our Toronto workshop.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-4">
            {[
              { icon: Video, title: 'Design Virtually', desc: `Consult and send references over video, email, or text from anywhere in ${loc.name}, and approve every detail online.` },
              { icon: CalendarClock, title: 'Meet by Appointment', desc: `Prefer in person? Reserve a private session at our ${loc.name} location. Visits are by appointment only.` },
              { icon: Hammer, title: 'Handcrafted in Toronto', desc: 'Cast, set, and finished entirely in-house at our Toronto workshop. Nothing gets outsourced.' },
            ].map((step, i) => (
              <div key={step.title} className="card-paper reveal relative p-7">
                <span aria-hidden="true" data-n={`0${i + 1}`} className="absolute right-6 top-5 font-heading text-5xl text-paper-300 before:content-[attr(data-n)]" />
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-gold-light">
                  <step.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-2xl text-umber">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-umber-600">{step.desc}</p>
              </div>
            ))}

            {/* Hours */}
            <div className="reveal rounded-2xl bg-ink p-7 text-mist">
              <div className="mb-5 flex items-center gap-2">
                <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
                <h3 className="font-heading text-2xl text-[#F7F2E8]">Studio Hours</h3>
              </div>
              <div className="space-y-2">
                {HOURS.map((h) => (
                  <div key={h.days} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-white/10 pb-2 text-sm">
                    <span className="whitespace-nowrap font-medium text-[#F7F2E8]">{h.days}</span>
                    <span className={`whitespace-nowrap tabular-nums ${h.time === 'Closed' ? 'italic text-mist-400' : 'text-mist-300'}`}>{h.time}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs italic text-mist-400">By appointment only. Please call ahead to book.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="surface-ink grain relative overflow-hidden py-20 sm:py-28">
        <div className="wrap">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <Ornament className="mb-5 text-gold" />
            <h2 className="h-section">Why Choose <span className="whitespace-nowrap">Al-Asali</span> in {loc.name}</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Gem, title: 'Certified Materials', desc: '10K, 14K & 18K gold. Natural and lab-grown diamonds, ethically sourced.' },
              { icon: Shield, title: 'Lifetime Guarantee', desc: 'Free polishing, rhodium re-plating, and resizing for life on every piece.' },
              { icon: Diamond, title: 'GIA-Graded Diamonds', desc: 'Conflict-free diamonds graded to GIA standards. Full certification included.' },
              { icon: Award, title: 'Master Craftsmanship', desc: 'Every custom piece is handcrafted in-house by master jeweler Mohammad Al-Asali.' },
            ].map((card) => (
              <div key={card.title} className="card-ink reveal p-7">
                <card.icon className="mb-5 h-7 w-7 text-gold" aria-hidden="true" />
                <h3 className="font-heading text-2xl text-[#F7F2E8]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-300">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="surface-paper py-20 sm:py-28">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-12">
            <h2 className="h-section text-umber lg:col-span-6">Our Services in {loc.name}</h2>
            <p className="lede text-umber-600 lg:col-span-6">Every piece custom designed and handcrafted to your specifications.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {SERVICES.map((svc) => {
              const cover = covers[svc.formType]
              return (
                <Link
                  key={svc.slug}
                  href={`/custom-${svc.formType}-${loc.slug}`}
                  className="group reveal relative overflow-hidden rounded-3xl bg-ink"
                >
                  <div className="aspect-[4/5]">
                    {cover ? (
                      <SanityPicture
                        src={cover.src}
                        alt={cover.name}
                        sizes="(min-width: 1024px) 280px, 46vw"
                        className="h-full w-full object-cover opacity-80 transition-all duration-700 ease-jewel group-hover:scale-105 group-hover:opacity-100"
                      />
                    ) : (
                      <CategoryGlyph icon={SERVICE_ICONS[svc.formType] ?? '/images/icons/rings.svg'} tone="ink" />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <h3 className="font-heading text-xl leading-tight text-[#F7F2E8] sm:text-2xl">{svc.name}</h3>
                    <span className="link-arrow mt-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                      Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* This location's own Google reviews (renders nothing when there are none) */}
      <Reviews city="oakville" heading="What Our Oakville Clients Say" tone="paper" />

      {/* Neighborhoods */}
      <section className="surface-paper py-16 sm:py-20">
        <div className="wrap">
          <h2 className="mb-6 font-heading text-3xl text-umber sm:text-4xl">
            Serving {loc.name} &amp; Surrounding Areas
          </h2>
          <ul className="flex flex-wrap gap-2">
            {loc.neighborhoods.map((n) => (
              <li key={n} className="rounded-full border border-paper-300 bg-paper-50 px-4 py-2 text-sm text-umber-700">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Start Your Custom Design"
        body="Free consultation. No obligation. Tell us what you have in mind."
        cta="Start Your Journey"
        href="/custom-form"
      />

      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            buildOakvilleStoreSchema(oakvilleReviews),
            buildBreadcrumbSchema([
              { name: 'Home', url: SITE_CONFIG.url },
              { name: loc.name, url: `${SITE_CONFIG.url}/${city}` },
            ]),
          ]),
        }}
      />
    </div>
  )
}
