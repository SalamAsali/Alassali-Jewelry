import { ReactNode } from 'react'
import NextLink from 'next/link'
import BlogSidebar from '@/components/blog/BlogSidebar'
import { MASTER_JEWELER } from '@/lib/seo/siteConfig'

const CATEGORY_COLORS: Record<string, string> = {
  'Engagement Rings': 'bg-rose-gold/10 text-rose-gold border-rose-gold/30',
  'Grillz': 'bg-glacier-grey/10 text-glacier-grey-light border-glacier-grey/30',
  'Diamonds': 'bg-stone/10 text-stone border-stone/30',
  'Heritage': 'bg-taupe/10 text-taupe border-taupe/30',
}

type Props = {
  title: string
  subtitle?: string
  datePublished: string
  readingMinutes?: number
  category?: string
  coverImage?: string
  coverImageAlt?: string
  children: ReactNode
  relatedLinks?: { label: string; href: string }[]
}

export default function BlogLayout({
  title,
  subtitle,
  datePublished,
  readingMinutes,
  category,
  coverImage,
  coverImageAlt,
  children,
  relatedLinks,
}: Props) {
  const formattedDate = new Date(datePublished).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const categoryClass = category ? (CATEGORY_COLORS[category] ?? 'bg-glacier-grey/10 text-glacier-grey border-glacier-grey/30') : null

  // Section plan: 1. the heading on the wall: where you are, the title, who wrote it and when.
  // 2. the article in one readable column, its cover first, with the contents list beside it.
  // 3. related pages and the way to start.
  return (
    <div className="pg">
      <article>
        <header className="pg-sec pg-wall pg-open">
          <div className="wrap pg-stack">
            {/* Breadcrumb */}
            <div className="blog-crumbs">
              <NextLink href="/">Home</NextLink>
              <span>·</span>
              <NextLink href="/blog">Blog</NextLink>
              {category && <><span>·</span><span>{category}</span></>}
            </div>

            {/* Category */}
            {category && categoryClass && <span className="blog-cat">{category}</span>}

            <h1 className="pg-h1 blog-h1">{title}</h1>

            {subtitle && <p className="pg-text svc-sub">{subtitle}</p>}

            {/* Metadata row */}
            <div className="blog-meta">
              <span>By {MASTER_JEWELER.name}, Master Jeweler</span>
              <span>·</span>
              <span>{formattedDate}</span>
              {readingMinutes != null && (
                <>
                  <span>·</span>
                  <span>{readingMinutes} min read</span>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="wrap blog-grid">
          <div className="blog-article">
            {/* Cover image */}
            {coverImage && (
              <div className="blog-cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={coverImage} alt={coverImageAlt ?? title} width={1920} height={1080} />
              </div>
            )}

            <div data-blog-content className="blog-body">
              {children}
            </div>

            {relatedLinks && relatedLinks.length > 0 && (
              <aside className="blog-related">
                <h2 className="pg-h3">Related</h2>
                <ul>
                  {relatedLinks.map((link) => (
                    <li key={link.href}>
                      <NextLink href={link.href} className="pg-a">
                        {link.label}
                      </NextLink>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            <div className="blog-cta">
              <NextLink href="/custom-form" className="btn btn--ink">
                Start Your Custom Project
              </NextLink>
            </div>
          </div>

          <BlogSidebar />
        </div>
      </article>
    </div>
  )
}
