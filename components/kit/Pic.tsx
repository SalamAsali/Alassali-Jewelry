import Image, { type StaticImageData } from 'next/image'
import SanityPicture from './SanityPicture'

export type PicSrc = string | StaticImageData

/**
 * One image API for both sources: CMS images (Sanity CDN URLs) go through
 * SanityPicture, bundled images (static imports from /public) through
 * next/image, so both arrive resized and in a modern format.
 */
export default function Pic({
  src,
  alt,
  sizes,
  className,
  priority,
}: {
  src: PicSrc
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  if (typeof src === 'string') {
    return <SanityPicture src={src} alt={alt} sizes={sizes} className={className} priority={priority} />
  }
  return <Image src={src} alt={alt} sizes={sizes} className={className} priority={priority} placeholder="blur" />
}
