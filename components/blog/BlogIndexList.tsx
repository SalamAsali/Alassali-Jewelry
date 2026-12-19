'use client'

import { useState } from 'react'
import NextLink from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'

export type IndexPost = {
  slug: string
  title: string
  excerpt?: string | null
  date?: string | null
  readingMinutes?: number | null
  tag?: string | null
  coverImage?: string
  coverImageAlt?: string
}

// Dates are plain calendar days ('2026-04-17'). Formatting them in UTC keeps the
// server HTML and the visitor's browser on the same day in every time zone.
const fmt = (d: string) => new Date(d).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

function responsiveStatic(src: string, widths = [640, 828, 1080, 1200]) {
  return widths.map((w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75 ${w}w`).join(', ')
}

/**
 * Blog index list with working category filters (the old chips were static
 * labels). Every post is in the server HTML; filtering only hides cards.
 */
export default function BlogIndexList({ posts, categories }: { posts: IndexPost[]; categories: string[] }) {
  const [cat, setCat] = useState('All')
  const shown = cat === 'All' ? posts : posts.filter((p) => p.tag === cat)
  const [featured, ...rest] = shown

  return (
    <div>
      <div className="mb-12 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter guides by category">
        {categories.map((c) => {
          const on = c === cat
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setCat(c)}
              className={`min-h-[42px] rounded-full border px-5 text-sm font-medium transition-all duration-300 ${
                on ? 'border-ink bg-ink text-gold-light' : 'border-paper-300 bg-paper-50 text-umber-700 hover:border-gold/60'
              }`}
            >
              {c === 'All' ? 'All Guides' : c}
            </button>
          )
        })}
      </div>

      {featured && (
        <NextLink
          href={`/blog/${featured.slug}`}
          className="group mb-6 grid overflow-hidden rounded-[32px] border border-paper-300 bg-paper-50 transition-all duration-500 ease-jewel hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_40px_80px_-50px_rgba(27,24,21,0.6)] md:grid-cols-2"
        >
          {featured.coverImage && (
            <span className="block overflow-hidden bg-paper-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.coverImage}
                srcSet={responsiveStatic(featured.coverImage)}
                sizes="(min-width: 768px) 560px, 92vw"
                alt={featured.coverImageAlt ?? featured.title}
                width={1920}
                height={1080}
                className="h-full w-full object-cover transition-transform duration-700 ease-jewel group-hover:scale-[1.03]"
              />
            </span>
          )}
          <span className="flex flex-col justify-center p-7 sm:p-10">
            <span className="mb-4 flex flex-wrap items-center gap-3 text-xs text-umber-500">
              {featured.tag && <span className="rounded-full border border-gold/40 px-3 py-1 font-semibold uppercase tracking-[0.16em] text-gold-ink">{featured.tag}</span>}
              {featured.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {fmt(featured.date)}
                </span>
              )}
              {featured.readingMinutes && <span>· {featured.readingMinutes} min read</span>}
              {cat === 'All' && <span className="rounded bg-ink px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-gold-light">Featured</span>}
            </span>
            <h2 className="font-heading text-3xl leading-tight text-umber transition-colors group-hover:text-gold-deep sm:text-4xl">{featured.title}</h2>
            {featured.excerpt && <p className="mt-4 leading-relaxed text-umber-600">{featured.excerpt}</p>}
            <span className="link-arrow mt-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-ink">
              Read the guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
        </NextLink>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {rest.map((post) => (
          <NextLink
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-[28px] border border-paper-300 bg-paper-50 transition-all duration-500 ease-jewel hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_30px_60px_-45px_rgba(27,24,21,0.55)]"
          >
            {post.coverImage && (
              <span className="block overflow-hidden bg-paper-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverImage}
                  srcSet={responsiveStatic(post.coverImage)}
                  sizes="(min-width: 768px) 380px, 92vw"
                  alt={post.coverImageAlt ?? post.title}
                  width={1920}
                  height={1080}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-jewel group-hover:scale-[1.04]"
                />
              </span>
            )}
            <span className="flex flex-1 flex-col p-6">
              <span className="mb-3 flex flex-wrap items-center gap-2.5 text-xs text-umber-500">
                {post.tag && <span className="font-semibold uppercase tracking-[0.16em] text-gold-ink">{post.tag}</span>}
                {post.date && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {fmt(post.date)}
                  </span>
                )}
                {post.readingMinutes && <span>· {post.readingMinutes} min read</span>}
              </span>
              <h2 className="font-heading text-2xl leading-snug text-umber transition-colors group-hover:text-gold-deep">{post.title}</h2>
              {post.excerpt && <p className="mt-3 flex-1 text-sm leading-relaxed text-umber-600">{post.excerpt}</p>}
              <span className="link-arrow mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-ink">
                Read the guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </span>
          </NextLink>
        ))}
      </div>
    </div>
  )
}
