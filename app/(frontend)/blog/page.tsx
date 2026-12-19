import type { Metadata } from 'next'

import BlogIndexList, { type IndexPost } from '@/components/blog/BlogIndexList'
import { Ornament } from '@/components/kit/SectionHeader'
import { buildBreadcrumbSchema } from '@/lib/seo/schema'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { getBlogIndex, BlogPostSummary } from '@/lib/getBlog'

const FALLBACK_HEADING = 'Jewelry Guides'
const FALLBACK_INTRO =
  'Straight answers on pricing, craftsmanship, and how to shop for custom jewelry in Toronto, from our master jeweler.'
const FALLBACK_SEO_TITLE = 'Custom Jewelry Guides & Toronto Jeweler Insights | Al-Asali Jewelry'
const FALLBACK_SEO_DESCRIPTION =
  "Expert guides from Toronto's bespoke jeweler: custom engagement ring costs, grillz pricing, lab-grown vs natural diamonds, and more."

const FALLBACK_POSTS: BlogPostSummary[] = [
  {
    id: 'custom-engagement-ring-cost-toronto-2026',
    slug: 'custom-engagement-ring-cost-toronto-2026',
    title: 'How Much Does a Custom Engagement Ring Cost in Toronto? (2026 Guide)',
    excerpt: 'No generic ranges: real starting prices by style, metal, and diamond origin, from a working Toronto custom jeweler.',
    date: '2026-04-17',
    readingMinutes: 7,
    tag: 'Engagement Rings',
    coverImage: '/blog/custom-engagement-ring-cost-toronto-2026-cover.png',
    coverImageAlt: 'Custom engagement ring cost Toronto 2026: pricing by style table from solitaire to toi et moi',
  },
  {
    id: 'grillz-price-guide-toronto-2026',
    slug: 'grillz-price-guide-toronto-2026',
    title: 'How Much Do Custom Grillz Cost in Toronto? (2026 Price Guide)',
    excerpt: 'Real 2026 numbers for gold grillz, diamond grillz, and VVS full sets, from a working Toronto grillz studio.',
    date: '2026-04-17',
    readingMinutes: 6,
    tag: 'Grillz',
    coverImage: '/blog/grillz-price-guide-toronto-2026-cover.png',
    coverImageAlt: 'Custom grillz price guide Toronto 2026: pricing from single tooth $500 to full VVS set $14,000',
  },
  {
    id: 'lab-grown-vs-natural-diamonds-toronto',
    slug: 'lab-grown-vs-natural-diamonds-toronto',
    title: "Lab-Grown vs Natural Diamonds in Toronto: A Jeweler's Honest 2026 Guide",
    excerpt: "Both are real diamonds. Here's how to choose, without the sales pitch.",
    date: '2026-04-17',
    readingMinutes: 8,
    tag: 'Diamonds',
    coverImage: '/blog/lab-grown-vs-natural-diamonds-toronto-cover.png',
    coverImageAlt: 'Lab-grown vs natural diamonds Toronto 2026: 11-attribute head-to-head comparison',
  },
  {
    id: 'arabic-calligraphy-jewelry-toronto',
    slug: 'arabic-calligraphy-jewelry-toronto',
    title: "Arabic Calligraphy Jewelry in Toronto: A Craftsman's Guide",
    excerpt: 'Arabic calligraphy pendants, rings, and engravings, explained by a Toronto custom jeweler. Fonts, verses, meanings, prices, and what to ask for.',
    date: '2026-04-19',
    readingMinutes: 7,
    tag: 'Heritage',
    coverImage: '/blog/arabic-calligraphy-jewelry-toronto-cover.png',
    coverImageAlt: 'Arabic calligraphy jewelry Toronto 2026: pricing guide for name pendants, Allah, Ayat al-Kursi',
  },
]

const ALL_CATEGORIES = ['All', 'Engagement Rings', 'Grillz', 'Diamonds', 'Heritage']

// Sanity CMS stores British spellings and "Al-Assali" (double-s).
// Normalize to American spelling and correct brand name.
const fixCms = (s: string) =>
  s.replace(/Al-Assali/g, 'Al-Asali')
   .replace(/Jewellery/g, 'Jewelry')
   .replace(/Jeweller(?!s)/g, 'Jeweler')

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getBlogIndex()
  const title = fixCms(cms?.page?.seoTitle?.trim() || FALLBACK_SEO_TITLE)
  const description = fixCms(cms?.page?.seoDescription?.trim() || FALLBACK_SEO_DESCRIPTION)
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${SITE_CONFIG.url}/blog` },
    openGraph: mergeOpenGraph({ title, description, url: '/blog' }),
  }
}

export default async function BlogIndex() {
  const cms = await getBlogIndex()
  const heading = cms?.page?.heading?.trim() || FALLBACK_HEADING
  const intro = cms?.page?.intro?.trim() || FALLBACK_INTRO
  const posts = cms && cms.posts.length > 0 ? cms.posts : FALLBACK_POSTS

  // CMS posts carry no cover image; each post's cover lives in /public/blog
  // under its slug, so the index can show it.
  const covers = Object.fromEntries(FALLBACK_POSTS.map((p) => [p.slug, { coverImage: p.coverImage as string, coverImageAlt: p.coverImageAlt as string }]))
  const list: IndexPost[] = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    date: p.date,
    readingMinutes: p.readingMinutes,
    tag: p.tag,
    coverImage: ((p as Record<string, unknown>).coverImage as string | undefined) ?? covers[p.slug]?.coverImage,
    coverImageAlt: ((p as Record<string, unknown>).coverImageAlt as string | undefined) ?? covers[p.slug]?.coverImageAlt,
  }))

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Blog', url: `${SITE_CONFIG.url}/blog` },
  ])

  return (
    <div className="overflow-x-clip">
      <section className="surface-ink grain relative overflow-hidden">
        <div className="wrap py-20 text-center sm:py-28">
          <Ornament className="mb-6 text-gold" />
          <h1 className="display-metal font-heading text-5xl leading-none sm:text-7xl">{heading}</h1>
          <p className="mx-auto mt-6 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-mist-300">{intro}</p>
        </div>
      </section>

      <section className="surface-paper py-14 sm:py-20">
        <div className="wrap">
          <BlogIndexList posts={list} categories={ALL_CATEGORIES} />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </div>
  )
}
