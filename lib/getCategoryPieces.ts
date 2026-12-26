import { getPortfolioItems } from './sanity'

/**
 * Real pieces for a category page, read from the studio's own portfolio in the
 * order the studio set there. Photos only, each with its real pixel size, so a
 * page can show a piece whole and never draw a photo past its real size.
 * Read only: nothing here writes to the CMS.
 */

export type PiecePhoto = { src: string; width: number; height: number; alt: string }
export type CategoryPiece = { id: string; name: string; category: string; photos: PiecePhoto[] }

/** Page type (the address segment) to the portfolio's category name. */
const CATEGORY_NAME: Record<string, string> = {
  'engagement-rings': 'Engagement Rings',
  'wedding-bands': 'Wedding Bands',
  rings: 'Rings',
  pendants: 'Pendants',
  chains: 'Chains',
  earrings: 'Earrings',
  bracelets: 'Bracelets',
  grillz: 'Grillz',
}

type AssetLike = { asset?: { url?: string; metadata?: { dimensions?: { width?: number; height?: number } } } | null; alt?: string; _type?: string }

function toPhoto(img: AssetLike | null | undefined, name: string, n: number): PiecePhoto | null {
  const url = img?.asset?.url
  const width = img?.asset?.metadata?.dimensions?.width
  const height = img?.asset?.metadata?.dimensions?.height
  if (!url || !width || !height) return null
  return { src: url, width, height, alt: img?.alt?.trim() || (n === 0 ? name : `${name}, view ${n + 1}`) }
}

export async function getCategoryPieces(type: string, limit = 7): Promise<CategoryPiece[]> {
  const category = CATEGORY_NAME[type]
  if (!category) return []
  try {
    const items = await getPortfolioItems()
    return items
      .filter((item) => item.category?.name === category)
      .map((item) => {
        const all = [item.image as AssetLike, ...((item.additionalImages ?? []) as AssetLike[]).filter((a) => a?._type !== 'portfolioVideo')]
        const photos = all.map((img, i) => toPhoto(img, item.name, i)).filter((p): p is PiecePhoto => p !== null)
        return { id: item._id, name: item.name, category, photos }
      })
      .filter((piece) => piece.photos.length > 0)
      .slice(0, limit)
  } catch {
    return []
  }
}
