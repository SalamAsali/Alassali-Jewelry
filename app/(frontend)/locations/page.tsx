import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, Clock, Navigation } from 'lucide-react'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { buildBreadcrumbSchema } from '@/lib/seo/schema'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'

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
    phone: '(647) 562-4340',
    phoneSchema: '+1-647-562-4340',
    hours: [
      { days: 'Monday – Friday', time: '11:00 AM – 7:00 PM', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:00', closes: '19:00' },
      { days: 'Saturday', time: '11:00 AM – 5:00 PM', dayOfWeek: 'Saturday', opens: '11:00', closes: '17:00' },
      { days: 'Sunday', time: 'Closed' },
    ],
    hoursNote: 'By appointment only',
    rating: '5.0',
    reviews: '42+',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.8662181637624!2d-79.44107981534424!3d43.69254459710162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b43ebc5d39ceb%3A0xe7cb39f29dad222f!2sAl-assali%20Jewelry%20Studio!5e0!3m2!1sen!2sca!4v1776446921332!5m2!1sen!2sca',
    mapUrl: 'https://www.google.com/maps?cid=16702507357223854639',
    cta: { label: 'Learn More', href: '/' },
    isMain: true,
  },
  {
    name: 'Oakville',
    address: '3158 Sixth Line',
    city: 'Oakville, ON L6M 4J9',
    phone: '(289) 430-0393',
    phoneSchema: '+1-289-430-0393',
    hours: [
      { days: 'Monday – Friday', time: '11:00 AM – 7:00 PM', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:00', closes: '19:00' },
      { days: 'Saturday', time: '11:00 AM – 5:00 PM', dayOfWeek: 'Saturday', opens: '11:00', closes: '17:00' },
      { days: 'Sunday', time: 'Closed' },
    ],
    hoursNote: 'By appointment only',
    rating: '5.0',
    reviews: 'New',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2900.0!2d-79.7!3d43.43!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z3158+Sixth+Line+Oakville!5e0!3m2!1sen!2sca!4v1',
    mapUrl: 'https://maps.google.com/?q=3158+Sixth+Line+Oakville+ON+L6M+4J9',
    cta: { label: 'Learn More', href: '/oakville' },
    isMain: false,
  },
]

export default function LocationsPage() {
  return (
    <div className="pg">
      {/* Section plan: 1. the heading, plain. 2. the two studios side by side, each with its details first and its map under them. */}
      <section className="pg-sec pg-wall pg-open">
        <div className="wrap pg-stack">
          <h1 className="pg-h1">Our Locations</h1>
          <p className="pg-text">
            Visit us at our Toronto or Oakville studio. Every piece is handcrafted in-house by master jewelers. Book your free consultation today.
          </p>
        </div>
      </section>

      <section className="pg-sec">
        <div className="wrap loc-grid">
          {locations.map((loc) => (
            <article key={loc.name} className="loc">
              <h2 className="pg-h2">{loc.name}</h2>

              {/* By Appointment Only — most important detail */}
              <div className="loc__appt">
                <div>
                  <p className="pg-lead">By Appointment Only</p>
                  <p className="pg-text">Call ahead to book your private visit</p>
                </div>
                <a href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`} className="btn btn--ink">
                  <Phone width={16} height={16} aria-hidden="true" />
                  {loc.phone}
                </a>
              </div>

              <div className="loc__facts">
                <div className="loc__fact">
                  <MapPin width={18} height={18} aria-hidden="true" />
                  <div>
                    <p>{loc.address}</p>
                    <p>{loc.city}</p>
                  </div>
                </div>
                <div className="loc__fact">
                  <Clock width={18} height={18} aria-hidden="true" />
                  <div className="loc__hours">
                    {loc.hours.map((h) => (
                      <div key={h.days}>
                        <span>{h.days}</span>
                        <span>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="loc__links">
                <Link href={loc.cta.href} className="btn btn--ink-line">
                  {loc.cta.label}
                </Link>
                <a href={loc.mapUrl} target="_blank" rel="nofollow noopener noreferrer" className="btn btn--ink-line">
                  <Navigation width={16} height={16} aria-hidden="true" />
                  Get Directions
                </a>
              </div>

              {/* Map with GBP pin */}
              <div className="loc__map">
                <iframe
                  src={loc.mapEmbed}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${loc.name} studio location | Al-Asali Custom Jewelry`}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            ...locations.map(loc => ({
              '@context': 'https://schema.org',
              '@type': 'JewelryStore',
              name: `Al-Asali Custom Jewelry (${loc.name})`,
              address: {
                '@type': 'PostalAddress',
                streetAddress: loc.address,
                addressLocality: loc.name,
                addressRegion: 'ON',
                addressCountry: 'CA',
              },
              telephone: loc.phoneSchema,
              openingHoursSpecification: loc.hours.filter(h => h.opens && h.closes).map(h => ({
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: h.dayOfWeek,
                opens: h.opens,
                closes: h.closes,
              })),
              url: `${SITE_CONFIG.url}${loc.cta.href}`,
              ...(loc.isMain ? {
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: loc.rating,
                  reviewCount: Number(SITE_CONFIG.aggregateRating.reviewCount),
                },
              } : {}),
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
