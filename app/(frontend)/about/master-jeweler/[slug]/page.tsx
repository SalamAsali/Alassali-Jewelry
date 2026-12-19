import type { Metadata } from 'next'
import NextLink from 'next/link'
import {
  MapPin, GraduationCap, Hammer, Scroll, Diamond, Sparkles, Star, ArrowRight,
  Phone, Mail,
} from 'lucide-react'
import { getCoverPerType } from '@/lib/work'
import SanityPicture from '@/components/kit/SanityPicture'
import { Ornament } from '@/components/kit/SectionHeader'
import { nb } from '@/components/kit/nb'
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

// Built ahead of time and refreshed hourly (or on CMS publish).
export const revalidate = 3600

export function generateStaticParams() {
  return [{ slug: MASTER_JEWELER.slug }]
}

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

  const covers = await getCoverPerType()
  const work = (['engagement-rings', 'grillz', 'pendants', 'chains'] as const)
    .map((t) => covers[t])
    .filter((w): w is NonNullable<typeof w> => Boolean(w))

  const specialties = [
    { icon: Diamond, title: 'Bespoke Engagement Rings', body: "Solitaire, halo, three-stone, vintage, designed around each couple's story. GIA-graded naturals or IGI-certified lab-grown diamonds." },
    { icon: Sparkles, title: 'Custom Grillz', body: 'Real gold, real diamonds. Single tooth to full sets, VS to VVS clarity, all hand-set in Toronto. No cubic zirconia, ever.' },
    { icon: Scroll, title: 'Arabic Calligraphy Jewelry', body: 'Allah pendants, Ayat al-Kursi, Bismillah, custom Arabic name pendants and rings, crafted with authentic letter forms and balanced proportions.' },
    { icon: Hammer, title: 'Heirloom Resets', body: 'Carefully remove stones from family pieces and set them into new bespoke designs, preserving sentiment while modernizing the look.' },
    { icon: Star, title: 'Custom Gold Chains', body: 'Solid gold Cuban, rope, franco, figaro, and box chains. Built to exact gram weight specifications, never hollow.' },
    { icon: Diamond, title: 'Diamond Setting', body: 'Prong, bezel, channel, pavé, flush, and tension settings. Every stone hand-set and tightened before the piece leaves the studio.' },
  ]

  return (
    <div className="overflow-x-clip">
      {/* HERO */}
      <section className="surface-ink grain relative overflow-hidden">
        <div className="wrap grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <header className="lg:col-span-7">
            <p className="mb-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              <Hammer className="h-4 w-4" aria-hidden="true" />
              <span>{title}</span>
            </p>
            <h1 className="display-metal font-heading text-[clamp(3.2rem,11vw,6.5rem)] leading-[0.95]">{name}</h1>
            <p className="mt-7 max-w-2xl font-accent text-2xl italic leading-snug text-mist-200 sm:text-[1.9rem]">{nb(tagline)}</p>
          </header>
          {work.length >= 2 && (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              {work.map((w, i) => (
                <div key={w.id} className={`overflow-hidden rounded-[22px] border border-gold/25 bg-ink-800 p-1 ${i % 2 === 1 ? 'translate-y-6' : ''}`}>
                  {/* The first row is on screen at once on a phone: load it eagerly so the page's largest image is not held back. */}
                  <SanityPicture src={w.src} alt={w.name} priority={i < 2} sizes="(min-width: 1024px) 220px, 45vw" className="aspect-[4/5] h-auto w-full rounded-[18px] object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BIO + CREDENTIALS */}
      <section className="surface-paper py-20 sm:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 text-lg leading-[1.85] text-umber-700 lg:col-span-7">
            {bioParagraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-xl leading-[1.75] text-umber sm:text-[1.35rem]' : ''}>{nb(p)}</p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-4 lg:sticky lg:top-[calc(var(--header-h)+40px)]">
              <div className="card-paper p-7">
                <GraduationCap className="mb-4 h-7 w-7 text-gold-deep" aria-hidden="true" />
                <h2 className="font-heading text-2xl text-umber">Education</h2>
                <ul className="mt-3 space-y-2 text-sm text-umber-600">
                  <li>
                    <span className="font-semibold text-umber">George Brown College</span>
                    <br />
                    Jewelry Arts Program, Diploma
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl bg-ink p-7 text-mist">
                <Hammer className="mb-4 h-7 w-7 text-gold" aria-hidden="true" />
                <h2 className="font-heading text-2xl text-[#F7F2E8]">Experience</h2>
                <ul className="mt-4 space-y-3 border-l border-gold/30 pl-5 text-sm text-mist-300">
                  <li className="relative before:absolute before:-left-[25px] before:top-1.5 before:h-2 before:w-2 before:rotate-45 before:bg-gold">
                    <span className="font-semibold text-[#F7F2E8]">Practicing since 2017</span>
                  </li>
                  <li className="relative before:absolute before:-left-[25px] before:top-1.5 before:h-2 before:w-2 before:rotate-45 before:bg-gold">
                    <span className="font-semibold text-[#F7F2E8]">Al-Asali Jewelry Studio</span>, Founder &amp; Master Jeweler (Toronto, 2020–present)
                  </li>
                  <li className="relative before:absolute before:-left-[25px] before:top-1.5 before:h-2 before:w-2 before:rotate-45 before:bg-gold">
                    Hundreds of bespoke pieces handcrafted for GTA clients
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALTIES */}
      <section className="surface-ink grain relative overflow-hidden py-20 sm:py-28">
        <div className="wrap">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <Ornament className="mb-5 text-gold" />
            <h2 className="h-section">Specialties</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map(({ icon: Icon, title: specTitle, body }) => (
              <div key={specTitle} className="card-ink reveal p-7">
                <Icon className="mb-5 h-7 w-7 text-gold" aria-hidden="true" />
                <h3 className="font-heading text-2xl text-[#F7F2E8]">{specTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-300">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION + CTA */}
      <section className="surface-paper py-20 sm:py-28">
        <div className="wrap">
          <div className="mx-auto max-w-3xl rounded-[32px] border border-paper-300 bg-paper-50 p-8 text-center shadow-[0_40px_80px_-60px_rgba(27,24,21,0.6)] sm:p-12">
            <MapPin className="mx-auto mb-5 h-8 w-8 text-gold-deep" aria-hidden="true" />
            <h2 className="font-heading text-4xl text-umber sm:text-5xl">Book a Free Consultation</h2>
            <p className="mx-auto mt-4 max-w-xl text-umber-600">
              Every custom project starts with a free consultation, virtually via Zoom, phone, or message, or in-person in Toronto by appointment. Mohammad leads every initial consultation personally.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 text-sm">
              <a href={`tel:${SITE_CONFIG.phone}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-paper-300 px-5 text-umber hover:border-gold-deep">
                <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}
              </a>
              <span className="hidden self-center text-umber-500 sm:inline" aria-hidden="true">·</span>
              <a href={`mailto:${SITE_CONFIG.email}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-paper-300 px-5 text-umber hover:border-gold-deep">
                <Mail className="h-4 w-4 text-gold-deep" aria-hidden="true" /> {SITE_CONFIG.email}
              </a>
            </div>
            <NextLink href="/custom-form" className="btn-gold mt-8">
              Start Your Custom Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </NextLink>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </div>
  )
}
