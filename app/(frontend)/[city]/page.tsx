import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { LOCATIONS, SERVICES, getLocation, getFullAddress } from '@/lib/locations'
import { MapPin, Phone, CalendarClock } from 'lucide-react'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { buildBreadcrumbSchema, buildOakvilleStoreSchema } from '@/lib/seo/schema'
import { fetchGoogleReviews } from '@/lib/reviews/googlePlaces'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'

type Props = { params: Promise<{ city: string }> }

// Studio hours — shared across both meeting locations.
const HOURS = [
  { days: 'Monday – Friday', time: '11:00 AM – 7:00 PM' },
  { days: 'Saturday', time: '11:00 AM – 5:00 PM' },
  { days: 'Sunday', time: 'Closed' },
]

export async function generateStaticParams() {
  return LOCATIONS.map(l => ({ city: l.slug }))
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

export default async function CityPage({ params }: Props) {
  const { city } = await params
  const loc = getLocation(city)
  if (!loc) notFound()

  // Toronto → homepage
  if (loc.slug === 'toronto') redirect('/')

  // This location's own Google reviews, so the schema rating below describes
  // Oakville rather than inheriting Toronto's.
  const oakvilleReviews = await fetchGoogleReviews('oakville')

  // Oakville (and future cities) get a landing page
  // Section plan: 1. the opening words on black, with the two ways to reach the studio.
  // 2. address, appointment and phone in one line. 3. how we work: three ways, and the hours.
  // 4. four reasons. 5. the eight kinds of piece, each a link. 6. the areas served. 7. the closing band.
  return (
    <div className="pg">
      <section className="pg-sec pg-dark city-open">
        <div className="wrap pg-stack">
          <h1 className="city-h1">
            <span className="city-h1__big">{loc.name.toUpperCase()}</span>
            <span className="city-h1__sub">Custom Jewelry</span>
          </h1>
          <p className="pg-lead">By Appointment &amp; Virtual · Crafted in Toronto</p>
          <p className="pg-text">
            In our Toronto studio, we handcraft{' '}
            <Link href={`/custom-engagement-rings-${loc.slug}`}>engagement rings</Link>,{' '}
            <Link href={`/custom-wedding-bands-${loc.slug}`}>wedding bands</Link>,{' '}
            <Link href={`/custom-chains-${loc.slug}`}>gold chains</Link>,{' '}
            <Link href={`/custom-pendants-${loc.slug}`}>pendants</Link>, and{' '}
            <Link href={`/custom-grillz-${loc.slug}`}>grillz</Link>{' '}
            designed with you in {loc.name}. Meet our custom jeweler in {loc.name} by appointment, or work with us fully online.
          </p>
          <div className="city-buttons">
            <Link href="/custom-form" className="btn btn--chalk" data-hero-cta>
              Book Free Consultation
            </Link>
            <a href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`} className="btn btn--chalk-line">
              <Phone width={16} height={16} aria-hidden="true" />
              {loc.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="city-facts">
        <div className="wrap city-facts__row">
          <div>
            <MapPin width={16} height={16} aria-hidden="true" />
            <span>{getFullAddress(loc)}</span>
          </div>
          <div>
            <CalendarClock width={16} height={16} aria-hidden="true" />
            <span>By appointment only</span>
          </div>
          <a href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`}>
            <Phone width={16} height={16} aria-hidden="true" />
            {loc.phone}
          </a>
        </div>
      </section>

      {/* How we work — virtual-first + by-appointment meeting space */}
      <section className="pg-sec">
        <div className="wrap pg-split">
          <h2 className="pg-h2">How We Work With {loc.name} Clients</h2>
          <p className="pg-text pg-split__wide">
            Most {loc.name} clients design their custom jewelry with us virtually: send over your ideas, references, and budget, and we&rsquo;ll walk you through every step. If you&rsquo;d prefer to sit down together, our {loc.name} studio is open for private, by-appointment consultations. Every custom piece is then made entirely in-house at our Toronto workshop.
          </p>
          <div className="pg-items pg-items--3 pg-split__wide">
            {[
              { title: 'Design Virtually', desc: `Consult and send references over video, email, or text from anywhere in ${loc.name}, and approve every detail online.` },
              { title: 'Meet by Appointment', desc: `Prefer in person? Reserve a private session at our ${loc.name} location. Visits are by appointment only.` },
              { title: 'Handcrafted in Toronto', desc: 'Cast, set, and finished entirely in-house at our Toronto workshop. Nothing gets outsourced.' },
            ].map((step) => (
              <div key={step.title}>
                <h3 className="pg-h3">{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
          {/* Hours */}
          <div className="pg-spec pg-split__wide city-hours">
            <div className="pg-spec__head">
              <h3 className="pg-h2">Studio Hours</h3>
            </div>
            <div className="pg-spec__body">
              <div className="loc__hours city-hours__list">
                {HOURS.map((h) => (
                  <div key={h.days}>
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
              <p className="pg-text">By appointment only. Please call ahead to book.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="pg-sec pg-wall">
        <div className="wrap pg-split">
          <h2 className="pg-h2">
            Why Choose <span className="pg-nw">Al-Asali</span> in {loc.name}
          </h2>
          <div className="pg-items pg-items--4 pg-split__wide">
            {[
              { title: 'Certified Materials', desc: '10K, 14K & 18K gold. Natural and lab-grown diamonds, ethically sourced.' },
              { title: 'Lifetime Guarantee', desc: 'One free cleaning in the first year on every piece.' },
              { title: 'GIA-Graded Diamonds', desc: 'Conflict-free diamonds graded to GIA standards. Full certification included.' },
              { title: 'Master Craftsmanship', desc: 'Every custom piece is handcrafted in-house by master jeweler Mohammad Al-Asali.' },
            ].map((card) => (
              <div key={card.title}>
                <h3 className="pg-h3">{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="pg-sec">
        <div className="wrap pg-spec">
          <div className="pg-spec__head">
            <h2 className="pg-h2">Our Services in {loc.name}</h2>
            <p className="pg-text">Every piece custom designed and handcrafted to your specifications.</p>
          </div>
          <div className="city-services">
            {SERVICES.map((svc) => (
              <Link key={svc.slug} href={`/custom-${svc.formType}-${loc.slug}`} className="city-service">
                <h3 className="pg-h3">{svc.name}</h3>
                <span>Explore</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="pg-sec pg-wall">
        <div className="wrap pg-spec">
          <div className="pg-spec__head">
            <h2 className="pg-h2">
              Serving {loc.name} &amp; Surrounding Areas
            </h2>
          </div>
          <div className="pg-tags city-areas">
            {loc.neighborhoods.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pg-sec pg-dark">
        <div className="wrap pg-stack">
          <h2 className="pg-h2">Start Your Custom Design</h2>
          <p className="pg-text">Free consultation. No obligation. Tell us what you have in mind.</p>
          <Link href="/custom-form" className="btn btn--chalk">
            Start Your Journey
          </Link>
        </div>
      </section>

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
