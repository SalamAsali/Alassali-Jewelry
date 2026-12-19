import 'server-only'
import { getPortfolio, type PortfolioItem } from '@/lib/getPortfolio'

/**
 * Portfolio photos for use outside the portfolio page (home category cards,
 * service-page galleries). Reads the same Sanity data as /portfolio.
 */

export type WorkPhoto = { id: string; name: string; category: string; src: string; images: string[] }

export const TYPE_TO_CATEGORY: Record<string, string> = {
  'engagement-rings': 'Engagement Rings',
  'wedding-bands': 'Wedding Bands',
  rings: 'Rings',
  pendants: 'Pendants',
  chains: 'Chains',
  earrings: 'Earrings',
  bracelets: 'Bracelets',
  grillz: 'Grillz',
}

function toPhoto(it: PortfolioItem): WorkPhoto | null {
  const src = it.image?.url
  if (!src) return null
  const extras = (it.additionalImages ?? []).map((i) => i?.url).filter((u): u is string => Boolean(u))
  return { id: it.id, name: it.name, category: it.category?.name ?? '', src, images: [src, ...extras] }
}

export async function getAllWork(): Promise<WorkPhoto[]> {
  const data = await getPortfolio()
  return (data?.items ?? []).map(toPhoto).filter((p): p is WorkPhoto => Boolean(p))
}

export async function getWorkForType(type: string, limit = 8): Promise<WorkPhoto[]> {
  const cat = TYPE_TO_CATEGORY[type]
  if (!cat) return []
  const all = await getAllWork()
  return all.filter((p) => p.category === cat).slice(0, limit)
}

/** First photo per category, keyed by service type. */
export async function getCoverPerType(): Promise<Record<string, WorkPhoto | undefined>> {
  const all = await getAllWork()
  const out: Record<string, WorkPhoto | undefined> = {}
  for (const [type, cat] of Object.entries(TYPE_TO_CATEGORY)) {
    out[type] = all.find((p) => p.category === cat)
  }
  return out
}
