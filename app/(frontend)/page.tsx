import type { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Calendar, Mail, Phone, Star } from 'lucide-react'
import PieceStage from '@/components/home/PieceStage'
import ServiceIndex from '@/components/home/ServiceIndex'
import TapGallery, { type TapItem } from '@/components/home/TapGallery'
import ReviewsScroller from '@/components/reviews/ReviewsScroller'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'
import { buildFaqSchema, buildBreadcrumbSchema } from '@/lib/seo/schema'
import { fetchGoogleReviews } from '@/lib/reviews/googlePlaces'
import { getHomepage } from '@/lib/sanity'
import { getImageUrl } from '@/lib/getImageUrl'
import {
  hero,
  heroPieces,
  servicesIntro,
  madeInToronto,
  processIntro,
  FALLBACK_PROCESS,
  type ProcessStep,
  maker,
  makerPhoto,
  why,
  reviewsHeading,
  faqIntro,
  homepageFaq,
  closing,
  howWeWork,
} from '@/content/home'
import './home.css'

export const dynamic = 'force-dynamic'

// Self-referential canonical + og:url for the highest-priority URL. Title and
// description are inherited from the root layout's metadata defaults.
export const metadata: Metadata = {
  alternates: { canonical: `${SITE_CONFIG.url}/` },
  openGraph: mergeOpenGraph({ url: '/' }),
}

/**
 * Process steps and the first two "Made in Toronto" pictures can be set in the
 * CMS, exactly as before. Until someone fills them in there, the page uses the
 * steps and pictures in content/home.ts.
 */
async function getCmsOverrides(): Promise<{ steps: ProcessStep[]; pictures: TapItem[] }> {
  let steps = FALLBACK_PROCESS
  let pictures: TapItem[] = madeInToronto.pictures

  try {
    const data = (await getHomepage()) as
      | { processSteps?: Array<Record<string, unknown>>; madeInTorontoImages?: unknown[] }
      | null

    if (data?.processSteps?.length) {
      const mapped = data.processSteps
        .map((s) => {
          const icon = s.icon ? getImageUrl(s.icon as Parameters<typeof getImageUrl>[0]) : ''
          return {
            label: String(s.label ?? s.title ?? ''),
            description: String(s.description ?? s.text ?? ''),
            icon: icon && !icon.includes('placeholder') ? icon : null,
          }
        })
        .filter((s) => s.label || s.description)
      if (mapped.length) steps = mapped
    }

    if (data?.madeInTorontoImages?.length) {
      const urls = data.madeInTorontoImages
        .map((i) => getImageUrl(i as Parameters<typeof getImageUrl>[0]))
        .filter((url) => url && !url.includes('placeholder'))
      if (urls.length >= 2) {
        pictures = pictures.map((p, i) => (i < 2 ? { ...p, src: urls[i], width: 1200, height: 1600, focus: '50% 50%' } : p))
      }
    }
  } catch {
    /* use the steps and pictures in content/home.ts */
  }

  return { steps, pictures }
}

/** Keeps the studio's name on one line wherever a heading wraps. The words are unchanged. */
function keepName(text: string) {
  return text.split('Al-Asali').flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <span key={i} className="hm-nw">
            Al-Asali
          </span>,
          part,
        ],
  )
}

export default async function Home() {
  const [{ reviews, rating, totalReviews, source }, cms] = await Promise.all([fetchGoogleReviews(), getCmsOverrides()])

  // Pass live reviews down when the Places API returns them; the strip falls
  // back to its own curated quotes when source === 'fallback'.
  const liveReviews = source === 'live' && reviews.length > 0 ? reviews : undefined

  // Same figures the review strip shows, so the two can never disagree.
  const shownRating = (rating ?? 5.0).toFixed(1)
  const shownCount = totalReviews ?? SITE_CONFIG.aggregateRating.reviewCount

  return (
    <div className="hm">
      {/* ===== OPENING: one real piece, held up ===== */}
      <section className="hm-hero" data-testid="homepage-hero" aria-labelledby="hm-h1">
        <div className="hm-hero__words">
          <h1 id="hm-h1" className="hm-h1">
            <span className="hm-h1__big">{hero.big}</span>{' '}
            <span className="hm-h1__sub">{hero.sub}</span>
          </h1>
          <p className="hm-hero__line">{hero.line}</p>
        </div>

        <PieceStage pieces={heroPieces}>
          <div className="hm-hero__actions">
            <div className="hm-hero__buttons">
              <Link href={hero.primary.href} className="btn btn--ink" data-hero-cta data-testid="hero-cta-primary">
                {hero.primary.label}
              </Link>
              <Link href={hero.secondary.href} className="btn btn--ink-line">
                {hero.secondary.label}
              </Link>
            </div>
            <a href="#reviews" className="hm-hero__proof">
              <span className="hm-stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} width={14} height={14} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span>
                {shownRating} · {shownCount} Google reviews
              </span>
            </a>
          </div>
        </PieceStage>
      </section>

      {/* ===== WHAT WE MAKE: ten names, one real piece ===== */}
      <section className="hm-svc hm-sec" data-testid="bespoke-services-section">
        <div className="hm-wrap hm-svc__grid">
          <header className="hm-svc__intro">
            <h2 className="hm-h2">{servicesIntro.heading}</h2>
            <p className="hm-lead">{servicesIntro.label}</p>
            <p className="hm-text">
              Al-Asali Jewelry is a Toronto-based custom jeweler. Master jeweler Mohammad Al-Asali designs and handcrafts every{' '}
              <Link href="/custom-engagement-rings-toronto">engagement ring</Link>,{' '}
              <Link href="/custom-wedding-bands-toronto">wedding band</Link>,{' '}
              <Link href="/custom-pendants-toronto">diamond pendant</Link>,{' '}
              <Link href="/custom-chains-toronto">gold chain</Link>, and{' '}
              <Link href="/custom-grillz-toronto">grillz</Link>{' '}
              piece himself, from first sketch to final polish, backed by a lifetime craftsmanship guarantee. Choose a category to begin.
            </p>
          </header>
          <ServiceIndex />
        </div>
      </section>

      {/* ===== MADE IN TORONTO: the one oversized line ===== */}
      <section className="hm-mit hm-sec hm-dark" aria-labelledby="made-in-toronto-heading">
        <div className="hm-wrap hm-mit__wrap">
          <h2 id="made-in-toronto-heading" className="hm-mit__line">
            MADE IN <br className="hm-mit__br" />
            TORONTO
          </h2>
          <TapGallery className="hm-mit__row" items={cms.pictures} sizes="(min-width: 768px) 17vw, 50vw" />
        </div>
      </section>

      {/* ===== OUR PROCESS: a timeline, steps standing on and hanging from one line ===== */}
      <section className="hm-proc hm-sec" data-testid="process-section">
        <div className="hm-wrap">
          <header className="hm-proc__head">
            <h2 className="hm-h2">{processIntro.heading}</h2>
            <p className="hm-text">{processIntro.line}</p>
          </header>
          <ol className="hm-proc__line" style={{ '--cols': cms.steps.length + 1 } as CSSProperties}>
            {cms.steps.map((step, i) => (
              <li key={`${step.label}-${i}`} style={{ '--col': i + 1, '--row': i % 2 === 0 ? 1 : 3 } as CSSProperties}>
                {step.icon ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={step.icon} alt={step.label} width={32} height={32} className="hm-proc__icon" loading="lazy" />
                ) : null}
                <h3 className="hm-proc__name">{step.label}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== THE MAKER ===== */}
      <section className="hm-maker hm-dark" data-testid="master-jeweler-section">
        <TapGallery className="hm-maker__pic" items={[makerPhoto]} sizes="(min-width: 1024px) 45vw, 100vw" />
        <div className="hm-maker__words">
          <h2 className="hm-h2">{maker.heading}</h2>
          <p className="hm-lead">{maker.label}</p>
          <p className="hm-text">{maker.body}</p>
          <Link href={maker.link.href} className="hm-link">
            {maker.link.label}
          </Link>
        </div>
      </section>

      {/* ===== WHY AL-ASALI ===== */}
      <section className="hm-why hm-sec" data-testid="why-section">
        <div className="hm-wrap hm-why__grid">
          <h2 className="hm-h2 hm-why__h2">{keepName(why.heading)}</h2>
          <p className="hm-text">{why.body}</p>
          <ul className="hm-why__list">
            {why.pillars.map((pillar) => (
              <li key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <ReviewsScroller
        reviews={liveReviews}
        rating={rating}
        totalReviews={totalReviews}
        variant="light"
        heading={reviewsHeading}
      />

      {/* ===== FAQ ===== */}
      <section className="hm-faq hm-sec" data-testid="faq-section">
        <div className="hm-wrap hm-faq__grid">
          <h2 className="hm-h2 hm-faq__h2">{faqIntro.heading}</h2>
          <p className="hm-text hm-faq__intro">{faqIntro.body}</p>
          <div className="hm-faq__list">
            {homepageFaq.map((item) => (
              <details key={item.q} name="home-faq">
                <summary>
                  <h3>{item.q}</h3>
                  <span className="hm-faq__plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="hm-faq__a">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW TO START, AND HOW WE WORK ===== */}
      <section className="hm-close hm-sec hm-dark" data-testid="final-cta-section">
        <div className="hm-wrap hm-close__grid">
          <div className="hm-close__start">
            <h2 className="hm-h2">
              {closing.headingTop}
              <br />
              <span>{closing.headingBottom}</span>
            </h2>
            <p className="hm-text">{closing.body}</p>
            <Link href={closing.button.href} className="btn btn--chalk">
              {closing.button.label}
            </Link>
          </div>

          <div className="hm-close__how" data-testid="location-section">
            <h2 className="hm-h2">{howWeWork.heading}</h2>
            <p className="hm-text">{howWeWork.body}</p>
            <ul className="hm-close__contact">
              <li>
                <a href={`tel:${SITE_CONFIG.phone}`}>
                  <Phone width={16} height={16} aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`}>
                  <Mail width={16} height={16} aria-hidden="true" /> {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <span>
                  <Calendar width={16} height={16} aria-hidden="true" /> {howWeWork.appointment}
                </span>
              </li>
            </ul>
            <p className="hm-close__areas">{howWeWork.areas}</p>
          </div>
        </div>
      </section>

      {/* ===== SCHEMA: FAQPage + BreadcrumbList for the homepage ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            buildFaqSchema(homepageFaq),
            buildBreadcrumbSchema([{ name: 'Home', url: SITE_CONFIG.url }]),
          ]),
        }}
      />

      {/* ===== DIVIDER ===== */}
      <div className="hm-divider" aria-hidden="true">
        <span />
        <i />
        <i />
        <i />
        <span />
      </div>
    </div>
  )
}
