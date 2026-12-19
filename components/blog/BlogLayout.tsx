import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import NextLink from 'next/link'
import { ArrowRight, Calendar, ChevronDown, Hammer, ChevronRight } from 'lucide-react'
import BlogToc from '@/components/blog/BlogToc'
import FaqList from '@/components/kit/FaqList'
import { nb } from '@/components/kit/nb'
import { MASTER_JEWELER } from '@/lib/seo/siteConfig'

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
  /** The post's FAQ (the same list its FAQPage schema is built from). */
  faq?: { q: string; a: string }[]
}

/**
 * Same src (the URL Google Images knows), plus resized versions through the
 * Next.js image endpoint so phones never download the 1–2 MB original PNG.
 */
export function responsiveStatic(src: string, widths = [640, 828, 1080, 1200, 1920]) {
  return widths.map((w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75 ${w}w`).join(', ')
}

const textOf = (node: ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children)
  return ''
}

/** Old redirecting slugs (/custom-grillz) → the live -toronto pages, no extra hop. */
const directHref = (href: string) =>
  /^\/custom-[a-z-]+$/.test(href) && !/-(toronto|oakville|form)$/.test(href) ? `${href}-toronto` : href

/**
 * Walk the article body once on the server:
 *  - every h2 gets the id it has always had (section-0, section-1, …; Google
 *    shows "jump to" links to these), so the contents list works without JS;
 *  - every <img> gets lazy loading and a responsive srcset, keeping its src.
 */
function prepareBody(children: ReactNode) {
  const toc: { id: string; text: string }[] = []
  let h2 = 0
  const enhanceImg = (el: ReactElement): ReactElement => {
    const p = el.props as Record<string, unknown> & { children?: ReactNode }
    if (el.type === 'img' && typeof p.src === 'string' && p.src.startsWith('/')) {
      return cloneElement(el as ReactElement<Record<string, unknown>>, {
        loading: 'lazy',
        decoding: 'async',
        srcSet: responsiveStatic(p.src),
        sizes: '(min-width: 1024px) 720px, 92vw',
      })
    }
    if (p && p.children && typeof el.type === 'string') {
      return cloneElement(el as ReactElement<Record<string, unknown>>, {}, Children.map(p.children, (c) => (isValidElement(c) ? enhanceImg(c) : c)))
    }
    return el
  }
  const body = Children.map(children, (child) => {
    if (!isValidElement(child)) return child
    if (child.type === 'h2') {
      const id = ((child.props as { id?: string }).id as string) || `section-${h2}`
      h2 += 1
      const kids = (child.props as { children?: ReactNode }).children
      toc.push({ id, text: textOf(kids) })
      return cloneElement(child as ReactElement<Record<string, unknown>>, { id }, nb(kids))
    }
    return enhanceImg(child)
  })
  return { body, toc, h2Count: h2 }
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
  faq,
}: Props) {
  const formattedDate = new Date(datePublished).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
  const { body, toc, h2Count } = prepareBody(children)
  const faqId = `section-${h2Count}`
  const tocItems = faq && faq.length ? [...toc, { id: faqId, text: 'Frequently Asked Questions' }] : toc

  return (
    <div className="relative">
      {/* Reading progress — CSS scroll timeline, no script */}
      <style>{`
        @supports (animation-timeline: scroll()) {
          .read-progress { animation: read-grow linear both; animation-timeline: scroll(root); }
          @keyframes read-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        }
      `}</style>
      <div aria-hidden="true" className="read-progress fixed left-0 right-0 top-[var(--header-h)] z-40 h-[2px] origin-left scale-x-0 bg-gold" />

      <header className="surface-ink grain relative overflow-hidden">
        <div className="wrap relative pb-16 pt-14 sm:pb-20 sm:pt-20">
          <div className="max-w-4xl">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-7">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-mist-400">
                <li><NextLink href="/" className="hover:text-gold-light">Home</NextLink></li>
                <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
                <li><NextLink href="/blog" className="hover:text-gold-light">Blog</NextLink></li>
                {category && (
                  <>
                    <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
                    <li className="text-mist-200">{category}</li>
                  </>
                )}
              </ol>
            </nav>

            {category && (
              <span className="mb-5 inline-block rounded-full border border-gold/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                {category}
              </span>
            )}

            <h1 className="font-heading text-4xl leading-[1.06] text-[#F7F2E8] sm:text-5xl lg:text-[3.6rem]">{title}</h1>
            {subtitle && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mist-300 sm:text-xl">{subtitle}</p>}

            {/* Metadata row */}
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mist-300">
              <span className="inline-flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/15">
                  <Hammer className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                </span>
                By {MASTER_JEWELER.name}, Master Jeweler
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {formattedDate}
              </span>
              {readingMinutes != null && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{readingMinutes} min read</span>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="surface-paper">
        <div className="wrap grid gap-12 pb-20 pt-0 lg:grid-cols-12 lg:gap-16 lg:pb-28">
          <article className="min-w-0 lg:col-span-8">
            {/* Cover image */}
            {coverImage && (
              <div className="-mt-8 mb-12 overflow-hidden rounded-[28px] border border-paper-300 bg-paper-50 shadow-[0_40px_80px_-50px_rgba(27,24,21,0.6)] sm:-mt-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverImage}
                  srcSet={responsiveStatic(coverImage)}
                  sizes="(min-width: 1280px) 800px, (min-width: 1024px) 66vw, 92vw"
                  alt={coverImageAlt ?? title}
                  width={1920}
                  height={1080}
                  fetchPriority="high"
                  className="h-auto w-full"
                />
              </div>
            )}

            {/* Contents list for phones and tablets (the sidebar takes over on desktop).
                Native <details>: the links are in the HTML and work without JS. */}
            {tocItems.length > 0 && (
              <details className="group mb-10 rounded-2xl border border-paper-300 bg-paper-50 lg:hidden">
                <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-ink">
                  Table of Contents
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ol className="border-t border-paper-300 px-5 py-3">
                  {tocItems.map(({ id, text }) => (
                    <li key={id}>
                      <a href={`#${id}`} className="block py-2 text-[0.95rem] leading-snug text-umber-700 hover:text-umber">
                        {text}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <div className="prose-blog" data-blog-content>
              {body}
              {faq && faq.length > 0 && <h2 id={faqId}>Frequently Asked Questions</h2>}
            </div>
            {/* The FAQ rows sit outside the article typography so their own
                question/toggle layout is not overridden by the h3 rules. */}
            {faq && faq.length > 0 && (
              <div className="mt-2">
                <FaqList items={faq} tone="paper" questionAs="h3" />
              </div>
            )}

            <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-4 rounded-3xl border border-paper-300 bg-paper-50 p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-gold-light">
                <Hammer className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-xl text-umber">{MASTER_JEWELER.name}</p>
                <p className="text-sm text-umber-600">{MASTER_JEWELER.jobTitle}</p>
              </div>
              <NextLink href={`/about/master-jeweler/${MASTER_JEWELER.slug}`} className="link-arrow shrink-0 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-ink hover:text-umber max-sm:basis-full max-sm:pl-[76px] sm:ml-auto">
                Read Mohammad’s story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </NextLink>
            </div>

            {relatedLinks && relatedLinks.length > 0 && (
              <aside className="mt-12">
                <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink">Related</h2>
                <ul className="grid gap-3 sm:grid-cols-3">
                  {relatedLinks.map((link) => (
                    <li key={link.href}>
                      <NextLink
                        href={directHref(link.href)}
                        className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-paper-300 bg-paper-50 p-5 text-umber transition-all hover:-translate-y-0.5 hover:border-gold/50"
                      >
                        <span className="font-heading text-lg leading-snug">{link.label}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </NextLink>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            <div className="mt-14 text-center">
              <NextLink href="/custom-form" className="btn-gold">
                Start Your Custom Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </NextLink>
            </div>
          </article>

          <BlogToc items={tocItems} />
        </div>
      </div>
    </div>
  )
}
