import {
  getPortfolioPage,
  getPortfolioCategories,
  getPortfolioItems,
  getSanityImageUrl,
  type PortfolioCategory as SanityPortfolioCategory,
  type PortfolioItem as SanityPortfolioItem,
  type SanityImage,
  type PortfolioCarouselVideo,
} from './sanity'

export type PortfolioPageMeta = {
  heading?: string | null
  intro?: string | null
}

export type PortfolioCategory = {
  id: string
  name: string
  slug: string
  order?: number | null
}

export type PortfolioItem = {
  id: string
  name: string
  order?: number | null
  category?: PortfolioCategory | null
  image?: { url?: string; alt?: string; width?: number; height?: number } | null
  additionalImages?: { url?: string; alt?: string; width?: number; height?: number }[] | null
  /** Photos and videos after the main photo, in slider order. */
  media?: PortfolioMedia[] | null
}

export type PortfolioMedia =
  | { kind: 'image'; url: string; alt?: string }
  | { kind: 'video'; url: string; mimeType?: string; poster?: string }

export type PortfolioData = {
  page: PortfolioPageMeta | null
  categories: PortfolioCategory[]
  items: PortfolioItem[]
}

function mapImage(img: SanityImage | undefined | null): { url?: string; alt?: string; width?: number; height?: number } | null {
  if (!img?.asset) return null
  const url = getSanityImageUrl(img, 800)
  return { url, alt: img.alt }
}

function mapCategory(cat: SanityPortfolioCategory): PortfolioCategory {
  return {
    id: cat._id,
    name: cat.name,
    slug: cat.slug?.current ?? '',
    order: cat.order,
  }
}

function mapItem(item: SanityPortfolioItem): PortfolioItem {
  return {
    id: item._id,
    name: item.name,
    order: item.order,
    category: item.category ? mapCategory(item.category) : null,
    image: mapImage(item.image),
    additionalImages: (item.additionalImages ?? [])
      .filter((a) => a?._type !== 'portfolioVideo')
      .map((a) => mapImage(a as SanityImage))
      .filter(Boolean) as PortfolioItem['additionalImages'],
    media: (item.additionalImages ?? [])
      .map((a): PortfolioMedia | null => {
        if (a?._type === 'portfolioVideo') {
          const v = a as PortfolioCarouselVideo
          const url = v.file?.asset?.url
          if (!url) return null
          return { kind: 'video', url, mimeType: v.file?.asset?.mimeType, poster: mapImage(v.poster)?.url }
        }
        const img = mapImage(a as SanityImage)
        return img?.url ? { kind: 'image', url: img.url, alt: img.alt } : null
      })
      .filter((m): m is PortfolioMedia => m !== null),
  }
}

export async function getPortfolio(): Promise<PortfolioData | null> {
  try {
    const [page, categories, items] = await Promise.all([
      getPortfolioPage(),
      getPortfolioCategories(),
      getPortfolioItems(),
    ])
    return {
      page: page ?? null,
      categories: (categories ?? []).map(mapCategory),
      items: (items ?? []).map(mapItem),
    }
  } catch {
    return null
  }
}
