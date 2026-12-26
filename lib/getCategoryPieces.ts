import { getPortfolioItems } from './sanity'

/**
 * Real pieces read from the studio's own portfolio, in the order the studio
 * set there, each photo with its real pixel size so a page can show a piece
 * whole and never draw a photo past its real size.
 * Read only: nothing here writes to the CMS.
 */

export type PiecePhoto = { src: string; width: number; height: number; alt: string }
export type PieceVideo = { url: string; mimeType?: string; poster?: PiecePhoto }
export type PieceMedia = ({ kind: 'photo' } & PiecePhoto) | ({ kind: 'video' } & PieceVideo)
export type CategoryPiece = { id: string; name: string; category: string; photos: PiecePhoto[] }
export type PortfolioPiece = { id: string; name: string; category: string; media: PieceMedia[] }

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

/**
 * PRIVACY. The studio asked that this ring be shown from the front only: its
 * sides may show a client's name. Wherever this build shows the piece, it
 * shows this one cropped photo and none of the portfolio's other views.
 * Never widen the crop and never add its other photos or videos back.
 */
const FRONT_ONLY: Record<string, PiecePhoto> = {
  'Custom Two-Tone Rose and White Gold Iced-Out Pave "J" Signet Ring': {
    src: '/images/home/index-setting-j-signet-front-460x760.webp',
    width: 460,
    height: 760,
    alt: 'Custom Two-Tone Rose and White Gold Iced-Out Pave "J" Signet Ring, front',
  },
}

/**
 * The photo the studio approved to lead each category page (26 Dec 2026), and
 * the portfolio piece it shows. That piece comes first, opening on this
 * photo. `drop` is the place, in the piece's own portfolio photos, of the same
 * shot, so it is not shown twice.
 */
const CATEGORY_LEAD: Record<string, { piece: string; photo: PiecePhoto; drop: number }> = {
  'engagement-rings': {
    piece: 'Triple Round Stone Engagement Ring with Pave Band',
    photo: { src: '/images/home/index-engagement-triple-round-stone-1800x2400.webp', width: 1800, height: 2400, alt: 'Triple Round Stone Engagement Ring with Pave Band' },
    drop: 0,
  },
  'wedding-bands': {
    piece: 'The Wazir Khan Band: Hand Engraved Wood Grain Wedding Band',
    photo: { src: '/images/home/index-wedding-wazir-khan-band-2580x1935.webp', width: 2580, height: 1935, alt: 'The Wazir Khan Band: Hand Engraved Wood Grain Wedding Band' },
    drop: 0,
  },
  rings: {
    piece: 'Gold Butterfly Wrap Ring',
    photo: { src: '/images/home/index-rings-butterfly-wrap-2400x1600.webp', width: 2400, height: 1600, alt: 'Gold Butterfly Wrap Ring' },
    drop: 0,
  },
  pendants: {
    piece: 'Custom "M" Initial Pendant',
    photo: { src: '/images/home/index-pendants-m-initial-1864x1881.webp', width: 1864, height: 1881, alt: 'Custom "M" Initial Pendant' },
    drop: 0,
  },
  chains: {
    piece: 'Italian Made Silver Curb Link Chain',
    photo: { src: '/images/home/index-chains-curb-link-1800x2400.webp', width: 1800, height: 2400, alt: 'Italian Made Silver Curb Link Chain' },
    drop: 1,
  },
  bracelets: {
    piece: 'Custom Al-Asali Gold Cuban Link Bracelet with Pave Diamond Clasp',
    photo: { src: '/images/home/mit-gold-cuban-bracelet-1600x2000.webp', width: 1600, height: 2000, alt: 'Custom Al-Asali Gold Cuban Link Bracelet with Pave Diamond Clasp' },
    drop: 0,
  },
  grillz: {
    piece: 'Custom Yellow Gold Faceted Bottom Grillz',
    photo: { src: '/images/home/index-grillz-faceted-bottom-2400x1600.webp', width: 2400, height: 1600, alt: 'Custom Yellow Gold Faceted Bottom Grillz' },
    drop: 0,
  },
}

type AssetLike = {
  _type?: string
  alt?: string
  asset?: { url?: string; metadata?: { dimensions?: { width?: number; height?: number } } } | null
  file?: { asset?: { url?: string; mimeType?: string } | null } | null
  poster?: AssetLike | null
}

function toPhoto(img: AssetLike | null | undefined, name: string, n: number): PiecePhoto | null {
  const url = img?.asset?.url
  const width = img?.asset?.metadata?.dimensions?.width
  const height = img?.asset?.metadata?.dimensions?.height
  if (!url || !width || !height) return null
  return { src: url, width, height, alt: img?.alt?.trim() || (n === 0 ? name : `${name}, view ${n + 1}`) }
}

/** Every piece in the portfolio, in the studio's order, with its photos and videos in their own order. */
export async function getPortfolioPieces(): Promise<PortfolioPiece[]> {
  try {
    const items = await getPortfolioItems()
    return items
      .map((item): PortfolioPiece => {
        const category = item.category?.name ?? 'Uncategorized'
        const front = FRONT_ONLY[item.name]
        if (front) return { id: item._id, name: item.name, category, media: [{ kind: 'photo', ...front }] }

        const media: PieceMedia[] = []
        const all = [item.image as AssetLike, ...((item.additionalImages ?? []) as AssetLike[])]
        let n = 0
        for (const entry of all) {
          if (entry?._type === 'portfolioVideo') {
            const url = entry.file?.asset?.url
            if (!url) continue
            media.push({ kind: 'video', url, mimeType: entry.file?.asset?.mimeType, poster: toPhoto(entry.poster, item.name, n) ?? undefined })
          } else {
            const photo = toPhoto(entry, item.name, n)
            if (photo) {
              media.push({ kind: 'photo', ...photo })
              n++
            }
          }
        }
        return { id: item._id, name: item.name, category, media }
      })
      .filter((piece) => piece.media.some((m) => m.kind === 'photo'))
  } catch {
    return []
  }
}

/** The pieces of one kind for a category page's opening: photos only, the approved photo leading. */
export async function getCategoryPieces(type: string, limit = 7): Promise<CategoryPiece[]> {
  const category = CATEGORY_NAME[type]
  if (!category) return []
  const all = await getPortfolioPieces()
  const pieces: CategoryPiece[] = all
    .filter((piece) => piece.category === category)
    .map((piece) => ({
      id: piece.id,
      name: piece.name,
      category,
      photos: piece.media.filter((m): m is { kind: 'photo' } & PiecePhoto => m.kind === 'photo').map(({ src, width, height, alt }) => ({ src, width, height, alt })),
    }))

  const lead = CATEGORY_LEAD[type]
  if (!lead) return pieces.slice(0, limit)

  const found = pieces.find((piece) => piece.name === lead.piece)
  const rest = pieces.filter((piece) => piece !== found)
  const first: CategoryPiece = found
    ? { ...found, photos: [lead.photo, ...found.photos.filter((_, i) => i !== lead.drop)] }
    : { id: `lead-${type}`, name: lead.piece, category, photos: [lead.photo] }
  return [first, ...rest].slice(0, limit)
}
