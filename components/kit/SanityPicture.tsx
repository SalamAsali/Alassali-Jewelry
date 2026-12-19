/**
 * Responsive <img> for Sanity CDN and local images, rendered on the server.
 *
 * Sanity's own CDN resizes and converts (auto=format → AVIF/WebP), so these
 * images never go through Vercel's image optimizer. Intrinsic width/height are
 * read from the asset filename (…-3024x4032.jpg) so the browser reserves space
 * and nothing shifts while images load.
 */

const SANITY = /cdn\.sanity\.io/

export function sanityDims(url?: string | null): { w: number; h: number } | null {
  if (!url) return null
  const m = url.match(/-(\d+)x(\d+)\.(?:jpe?g|png|webp|gif|avif)/i)
  return m ? { w: Number(m[1]), h: Number(m[2]) } : null
}

export function sanitySrc(url: string, width: number, quality = 72): string {
  if (!SANITY.test(url)) return url
  const base = url.split('?')[0]
  return `${base}?w=${width}&auto=format&fit=max&q=${quality}`
}

type Props = {
  src: string
  alt: string
  /** CSS sizes attribute. Default assumes a card in a 3-column grid. */
  sizes?: string
  widths?: number[]
  className?: string
  priority?: boolean
  width?: number
  height?: number
  quality?: number
}

export default function SanityPicture({
  src,
  alt,
  sizes = '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw',
  widths = [320, 480, 640, 800, 1080, 1400],
  className,
  priority = false,
  width,
  height,
  quality,
}: Props) {
  const dims = sanityDims(src)
  const w = width ?? dims?.w ?? 1200
  const h = height ?? dims?.h ?? 1200
  const isSanity = SANITY.test(src)
  const usable = isSanity && dims ? widths.filter((x) => x <= dims.w) : widths
  const list = usable.length ? usable : [Math.min(widths[0], dims?.w ?? widths[0])]
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={isSanity ? sanitySrc(src, list[Math.min(2, list.length - 1)], quality) : src}
      srcSet={isSanity ? list.map((x) => `${sanitySrc(src, x, quality)} ${x}w`).join(', ') : undefined}
      sizes={isSanity ? sizes : undefined}
      alt={alt}
      width={w}
      height={h}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      className={className}
    />
  )
}
