/**
 * Pictures that live in the studio's CMS are resized by the CMS's own image
 * service, never enlarged past the original (fit=max). Pictures in this
 * repository keep the site's normal image handling.
 */
const SANITY = 'https://cdn.sanity.io/'

export const isCmsPicture = (src: string) => src.startsWith(SANITY)

export function cmsLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  return `${src.split('?')[0]}?w=${width}&q=${quality ?? 82}&auto=format&fit=max`
}

/** Pass as next/image's loader: undefined keeps the default for local files. */
export const loaderFor = (src: string) => (isCmsPicture(src) ? cmsLoader : undefined)
