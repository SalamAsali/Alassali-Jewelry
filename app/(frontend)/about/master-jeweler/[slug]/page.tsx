import type { Metadata } from 'next'
import NextLink from 'next/link'
import {
  MapPin, GraduationCap, Hammer, Scroll, Diamond, Sparkles, Star, ArrowRight,
  Phone, Mail,
} from 'lucide-react'
import { SITE_CONFIG, MASTER_JEWELER } from '@/lib/seo/siteConfig'
import { buildBreadcrumbSchema } from '@/lib/seo/schema'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { getMasterJeweler } from '@/lib/getMasterJeweler'

const FALLBACK_TITLE = 'Master Jeweler & Founder'
const FALLBACK_TAGLINE = "Toronto's bespoke jeweler behind every piece that leaves Al-Asali Jewelry Studio."
const FALLBACK_BIO = [
  'Mohammad Al-Asali is the founder and master jeweler behind Al-Asali Jewelry Studio in Toronto. A graduate of the George Brown College Jewelry Arts Program and a working goldsmith since 2017, Mohammad has personally designed and handcrafted hundreds of bespoke engagement rings, wedding bands, diamond pendants, gold chains, tennis bracelets, and custom grillz for clients across the Greater Toronto Area.',
  'What began as a sole-proprietor commission practice at the end of 2020 has grown into a full Toronto bespoke studio, still operating with the same principle Mohammad started with: every piece is designed, cast, set, and finished in-house. No outsourcing, no middlemen, no shortcuts. If Al-Asali Jewelry made it, Mohammad inspected it.',
  'Mohammad has built a reputation for deep expertise in Arabic calligraphy jewelry, a specialty few Toronto jewelers can authentically execute. From Allah pendants and Ayat al-Kursi pendants to custom Arabic name rings and engraved wedding bands, his work has been carried by clients in Toronto, Mississauga, Vaughan, Markham, and beyond.',
].join('\n\n')
const FALLBACK_SEO_TITLE = 'Mohammad Al-Asali | Master Jeweler & Founder | Al-Asali Jewelry Toronto'
const FALLBACK_SEO_DESCRIPTION =
  'Meet Mohammad Al-Asali, master jeweler and founder of Al-Asali Jewelry Studio in Toronto. George Brown College Jewelry Arts graduate, practicing since 2017.'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const cms = await getMasterJeweler(slug)
  const seoTitle = cms?.seoTitle?.trim() || FALLBACK_SEO_TITLE
  const seoDescription = cms?.seoDescription?.trim() || FALLBACK_SEO_DESCRIPTION
  return {
    // `absolute` avoids doubling the brand suffix already present in the title.
    title: { absolute: seoTitle },
    description: seoDescription,
    alternates: { canonical: `${SITE_CONFIG.url}/about/master-jeweler/${slug}` },
    openGraph: mergeOpenGraph({
      title: seoTitle,
      description: seoDescription,
      url: `/about/master-jeweler/${slug}`,
    }),
  }
}

export default async function MasterJewelerPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const cms = await getMasterJeweler(slug)

  const name = cms?.name?.trim() || MASTER_JEWELER.name
  const title = cms?.title?.trim() || FALLBACK_TITLE
  const tagline = cms?.tagline?.trim() || FALLBACK_TAGLINE
  const bio = cms?.bio?.trim() || FALLBACK_BIO
  const bioParagraphs = bio.split(/\n\n+/)

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name, url: `${SITE_CONFIG.url}/about/master-jeweler/${slug}` },
  ])

  // Section plan: 1. the name and title on black, words only (there is no portrait on file, and
  // nothing stands in for one). 2. his story beside his education and experience.
  // 3. six specialties. 4. how to book, on black.
  return (
    <div className="pg">
      {/* HERO */}
      <header className="pg-sec pg-dark city-open">
        <div className="wrap pg-stack">
          <h1 className="pg-h1">{name}</h1>
          <p className="pg-lead">{title}</p>
          <p className="pg-text svc-sub">{tagline}</p>
        </div>
      </header>

      <section className="pg-sec">
        <div className="wrap mj-grid">
          {/* BIO */}
          <div className="mj-bio">
            {bioParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* CREDENTIALS */}
          <div className="mj-facts">
            <div>
              <h2 className="pg-h3">Education</h2>
              <ul>
                <li>
                  <span>George Brown College</span>
                  <br />
                  Jewelry Arts Program, Diploma
                </li>
              </ul>
            </div>
            <div>
              <h2 className="pg-h3">Experience</h2>
              <ul>
                <li><span>Practicing since 2017</span></li>
                <li><span>Al-Asali Jewelry Studio</span>, Founder &amp; Master Jeweler (Toronto, 2020–present)</li>
                <li>Hundreds of bespoke pieces handcrafted for GTA clients</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALTIES */}
      <section className="pg-sec pg-wall">
        <div className="wrap pg-split">
          <h2 className="pg-h2">Specialties</h2>
          <div className="pg-items pg-items--3 pg-split__wide">
            {[
              { icon: Diamond, title: 'Bespoke Engagement Rings', body: "Solitaire, halo, three-stone, vintage, designed around each couple's story. GIA-graded naturals or IGI-certified lab-grown diamonds." },
              { icon: Sparkles, title: 'Custom Grillz', body: 'Real gold, real diamonds. Single tooth to full sets, VS to VVS clarity, all hand-set in Toronto. No cubic zirconia, ever.' },
              { icon: Scroll, title: 'Arabic Calligraphy Jewelry', body: 'Allah pendants, Ayat al-Kursi, Bismillah, custom Arabic name pendants and rings, crafted with authentic letter forms and balanced proportions.' },
              { icon: Hammer, title: 'Heirloom Resets', body: 'Carefully remove stones from family pieces and set them into new bespoke designs, preserving sentiment while modernizing the look.' },
              { icon: Star, title: 'Custom Gold Chains', body: 'Solid gold Cuban, rope, franco, figaro, and box chains. Built to exact gram weight specifications, never hollow.' },
              { icon: Diamond, title: 'Diamond Setting', body: 'Prong, bezel, channel, pavé, flush, and tension settings. Every stone hand-set and tightened before the piece leaves the studio.' },
            ].map(({ title: specTitle, body }) => (
              <div key={specTitle}>
                <h3 className="pg-h3">{specTitle}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION + CTA */}
      <section className="pg-sec pg-dark">
        <div className="wrap pg-stack">
          <h2 className="pg-h2">Book a Free Consultation</h2>
          <p className="pg-text">
            Every custom project starts with a free consultation, virtually via Zoom, phone, or message, or in-person in Toronto by appointment. Mohammad leads every initial consultation personally.
          </p>
          <div className="mj-contact">
            <a href={`tel:${SITE_CONFIG.phone}`}>
              <Phone width={16} height={16} aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${SITE_CONFIG.email}`}>
              <Mail width={16} height={16} aria-hidden="true" /> {SITE_CONFIG.email}
            </a>
          </div>
          <NextLink href="/custom-form" className="btn btn--chalk">
            Start Your Custom Project
          </NextLink>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </div>
  )
}
