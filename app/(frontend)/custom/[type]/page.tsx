import { parseTypeSegment } from '@/lib/locations'
import { getBespokeLanding } from '@/lib/bespoke/getBespoke'
import { getCategoryPieces } from '@/lib/getCategoryPieces'
import CustomJewelryClient from './_client'

/**
 * Server entry for the bespoke pages.
 *
 * Copy is resolved here rather than in the client component so the CMS text
 * lands in the initial HTML — these pages are the site's main organic
 * entry points, so the content has to be present for crawlers, not painted
 * in after hydration.
 */
export default async function CustomJewelryPage({
  params,
}: {
  params: Promise<{ type: string }>
}) {
  const { type: segment } = await params
  const { type, city } = parseTypeSegment(segment || 'general')
  // The words and the real pieces for the opening are both read here, so the
  // first picture and every sentence are in the first HTML.
  const [{ landing }, pieces] = await Promise.all([
    getBespokeLanding(type, city),
    type === 'general' ? Promise.resolve([]) : getCategoryPieces(type),
  ])

  return <CustomJewelryClient type={type} city={city} landing={landing} pieces={pieces} />
}
