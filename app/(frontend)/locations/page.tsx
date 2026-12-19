import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, Clock, CalendarClock, Navigation, ArrowRight } from 'lucide-react'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { buildBreadcrumbSchema } from '@/lib/seo/schema'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'
import MapFacade from '@/components/kit/MapFacade'
import { Ornament } from '@/components/kit/SectionHeader'

const TITLE = 'Our Locations | Toronto & Oakville Studios'
const DESCRIPTION =
  'Visit Al-Asali Custom Jewelry at our Toronto and Oakville studios. Custom engagement rings, gold chains, grillz & more. Book your free consultation.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_CONFIG.url}/locations` },
  openGraph: mergeOpenGraph({ title: `${TITLE} | Al-Asali Jewelry`, description: DESCRIPTION, url: '/locations' }),
}

const locations = [
  {
    name: 'Toronto',
    address: '624 Vaughan Rd',
    city: 'Toronto, ON M6E 2X3',
    postalCode: 'M6E 2X3',
    phone: '(647) 562-4340',
    phoneSchema: '+1-647-562-4340',
    hours: [
      { days: 'Monday – Friday', time: '11:00 AM – 7:00 PM', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:00', closes: '19:00' },
      { days: 'Saturday', time: '11:00 AM – 5:00 PM', dayOfWeek: 'Saturday', opens: '11:00', closes: '17:00' },
      { days: 'Sunday', time: 'Closed' },
    ],
    hoursNote: 'By appointment only',
    rating: '5.0',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.8662181637624!2d-79.44107981534424!3d43.69254459710162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b43ebc5d39ceb%3A0xe7cb39f29dad222f!2sAl-assali%20Jewelry%20Studio!5e0!3m2!1sen!2sca!4v1776446921332!5m2!1sen!2sca',
    mapUrl: 'https://www.google.com/maps?cid=16702507357223854639',
    cta: { label: 'Learn More', href: '/' },
    isMain: true,
  },
  {
    name: 'Oakville',
    // Street number corrected from 3158 to 3148 to match the Oakville Google
    // Business Profile, the /oakville page and the site-wide schema.
    address: '3148 Sixth Line',
    city: 'Oakville, ON L6M 4J9',
    postalCode: 'L6M 4J9',
    phone: '(289) 430-0393',
    phoneSchema: '+1-289-430-0393',
    hours: [
      { days: 'Monday – Friday', time: '11:00 AM – 7:00 PM', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:00', closes: '19:00' },
      { days: 'Saturday', time: '11:00 AM – 5:00 PM', dayOfWeek: 'Saturday', opens: '11:00', closes: '17:00' },
      { days: 'Sunday', time: 'Closed' },
    ],
    hoursNote: 'By appointment only',
    rating: '5.0',
    // The previous embed pointed at approximate coordinates with no pin; this
    // one resolves to the Oakville Google Business Profile listing.
    mapEmbed: 'https://www.google.com/maps?q=Al-asali%20Custom%20Jewelry%20Oakville%2C%203148%20Sixth%20Line%2C%20Oakville%2C%20ON%20L6M%204J9&output=embed',
    mapUrl: 'https://maps.google.com/?cid=15145788245092294201',
    cta: { label: 'Learn More', href: '/oakville' },
    isMain: false,
  },
]

export default function LocationsPage() {
  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="surface-ink grain relative overflow-hidden">
        <div className="wrap py-20 text-center sm:py-28">
          <Ornament className="mb-6 text-gold" />
          <h1 className="display-metal font-heading text-6xl leading-none sm:text-7xl lg:text-8xl">Our Locations</h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-mist-300">
            Visit us at our Toronto or Oakville studio. Every piece is handcrafted in-house by master jewelers. Book your free consultation today.
          </p>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="surface-paper py-16 sm:py-24">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {locations.map((loc) => (
              <article key={loc.name} id={loc.name.toLowerCase()} className="overflow-hidden rounded-[32px] border border-paper-300 bg-paper-50 shadow-[0_30px_60px_-45px_rgba(27,24,21,0.5)]">
                {/* Map with GBP pin, loaded on request */}
                <MapFacade
                  embedUrl={loc.mapEmbed}
                  title={`${loc.name} studio location | Al-Asali Custom Jewelry`}
                  address={`${loc.address}, ${loc.city}`}
                  className="h-[260px] sm:h-[300px]"
                />

                <div className="p-6 sm:p-9">
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <h2 className="font-heading text-4xl text-umber sm:text-5xl">{loc.name}</h2>
                    <span
                      aria-hidden="true"
                      data-n={loc.isMain ? '01' : '02'}
                      className="mb-2 hidden text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-ink before:content-[attr(data-n)] sm:block"
                    />
                  </div>

                  {/* By Appointment Only — most important detail */}
                  <div className="mb-7 rounded-2xl bg-ink p-5 text-mist">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gold/15">
                          <CalendarClock className="h-5 w-5 text-gold-light" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-heading text-lg uppercase leading-tight tracking-wide text-[#F7F2E8]">By Appointment Only</p>
                          <p className="text-xs text-mist-400">Call ahead to book your private visit</p>
                        </div>
                      </div>
                      <a
                        href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`}
                        className="btn-gold !min-h-[44px] whitespace-nowrap !px-5 sm:ml-auto"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        {loc.phone}
                      </a>
                    </div>
                  </div>

                  <div className="mb-8 grid gap-5 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:grid-cols-1 xl:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
                    {/* Address */}
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-deep" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-umber">{loc.address}</p>
                        <p className="text-sm text-umber-600">{loc.city}</p>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-deep" aria-hidden="true" />
                      <div className="w-full space-y-1">
                        {loc.hours.map((h) => (
                          <div key={h.days} className="flex justify-between gap-4 text-sm">
                            <span className="whitespace-nowrap font-medium text-umber">{h.days}</span>
                            <span className={`whitespace-nowrap tabular-nums ${h.time === 'Closed' ? 'italic text-umber-500' : 'text-umber-600'}`}>{h.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Link href={loc.cta.href} className="btn-ink">
                      {loc.cta.label}
                      {/* Says where the link goes for screen readers and crawlers; the button still reads "Learn More". */}
                      <span className="sr-only"> about our {loc.name} studio</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a href={loc.mapUrl} target="_blank" rel="nofollow noopener noreferrer" className="btn-ghost-dark">
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      Get Directions
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            ...locations.map((loc) => ({
              '@context': 'https://schema.org',
              '@type': 'JewelryStore',
              name: `Al-Asali Custom Jewelry (${loc.name})`,
              address: {
                '@type': 'PostalAddress',
                streetAddress: loc.address,
                addressLocality: loc.name,
                addressRegion: 'ON',
                postalCode: loc.postalCode,
                addressCountry: 'CA',
              },
              telephone: loc.phoneSchema,
              openingHoursSpecification: loc.hours
                .filter((h) => h.opens && h.closes)
                .map((h) => ({
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: h.dayOfWeek,
                  opens: h.opens,
                  closes: h.closes,
                })),
              url: `${SITE_CONFIG.url}${loc.cta.href}`,
              ...(loc.isMain
                ? {
                    aggregateRating: {
                      '@type': 'AggregateRating',
                      ratingValue: loc.rating,
                      reviewCount: Number(SITE_CONFIG.aggregateRating.reviewCount),
                    },
                  }
                : {}),
            })),
            buildBreadcrumbSchema([
              { name: 'Home', url: SITE_CONFIG.url },
              { name: 'Locations', url: `${SITE_CONFIG.url}/locations` },
            ]),
          ]),
        }}
      />
    </div>
  )
}
