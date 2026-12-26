import type { Metadata } from 'next'

import NextLink from 'next/link'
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

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  'Engagement Rings': { bg: 'bg-[#B89778]/10', text: 'text-[#B89778]', border: 'border-[#B89778]/40', dot: 'bg-[#B89778]' },
  'Grillz': { bg: 'bg-[#8E9196]/10', text: 'text-[#A3A7AC]', border: 'border-[#8E9196]/40', dot: 'bg-[#A3A7AC]' },
  'Diamonds': { bg: 'bg-[#D4CFC5]/10', text: 'text-[#D4CFC5]', border: 'border-[#D4CFC5]/30', dot: 'bg-[#D4CFC5]' },
  'Heritage': { bg: 'bg-[#8B7D6B]/10', text: 'text-[#8B7D6B]', border: 'border-[#8B7D6B]/40', dot: 'bg-[#8B7D6B]' },
}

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

  const featured = posts[0]

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Blog', url: `${SITE_CONFIG.url}/blog` },
  ])

  const when = (date: string) => new Date(date).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })

  // Section plan: 1. the heading, plain, with the topics the guides cover.
  // 2. the newest guide, large. 3. the other guides, one row each.
  return (
    <div className="pg">
      <header className="pg-sec pg-wall pg-open">
        <div className="wrap pg-stack">
          <h1 className="pg-h1">{heading}</h1>
          <p className="pg-text">{intro}</p>
          {/* The topics. They are names, not buttons: nothing here filters. */}
          <div className="pg-tags blog-topics">
            {ALL_CATEGORIES.map((cat) => (
              <span key={cat}>{cat === 'All' ? 'All Guides' : cat}</span>
            ))}
          </div>
        </div>
      </header>

      <section className="pg-sec">
        <div className="wrap">
          {/* Featured post */}
          {featured && (
            <NextLink href={`/blog/${featured.slug}`} className="blog-row blog-row--first">
              {(featured as any).coverImage && (
                <div className="blog-row__pic">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={(featured as any).coverImage}
                    alt={(featured as any).coverImageAlt ?? featured.title}
                    width={640}
                    height={360}
                  />
                </div>
              )}
              <div className="blog-row__words">
                <div className="blog-meta">
                  {featured.tag && <span>{featured.tag}</span>}
                  {featured.date && <span>{when(featured.date)}</span>}
                  {featured.readingMinutes && <><span>·</span><span>{featured.readingMinutes} min read</span></>}
                  <span className="blog-flag">Featured</span>
                </div>
                <h2 className="pg-h2">{featured.title}</h2>
                {featured.excerpt && <p className="pg-text">{featured.excerpt}</p>}
                <span className="blog-go">Read the guide</span>
              </div>
            </NextLink>
          )}

          {/* Remaining posts */}
          <div className="blog-list">
            {posts.slice(1).map((post) => {
              const cover = (post as any).coverImage
              return (
                <NextLink key={post.slug} href={`/blog/${post.slug}`} className="blog-row">
                  {cover && (
                    <div className="blog-row__pic">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={cover} alt={(post as any).coverImageAlt ?? post.title} width={448} height={252} loading="lazy" />
                    </div>
                  )}
                  <div className="blog-row__words">
                    <div className="blog-meta">
                      {post.tag ? <span>{post.tag}</span> : null}
                      {post.date && <span>{when(post.date)}</span>}
                      {post.readingMinutes && <><span>·</span><span>{post.readingMinutes} min read</span></>}
                    </div>
                    <h2 className="pg-h3 blog-row__title">{post.title}</h2>
                    {post.excerpt && <p className="pg-text">{post.excerpt}</p>}
                    <span className="blog-go">Read the guide</span>
                  </div>
                </NextLink>
              )
            })}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </div>
  )
}
