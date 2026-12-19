import { parseTypeSegment, GEO_CITIES } from '@/lib/locations'
import { getBespokeLanding } from '@/lib/bespoke/getBespoke'
import { typeConfig } from '@/lib/bespoke/config'
import ServiceLanding from '@/components/service/ServiceLanding'
import dynamic from 'next/dynamic'

// The inquiry form (with its animation library) is split into its own chunk,
// so the 16 landing pages that share this route never download it.
const CustomFormClient = dynamic(() => import('./_client'))

const TYPES = ['engagement-rings', 'wedding-bands', 'rings', 'pendants', 'chains', 'earrings', 'bracelets', 'grillz']

// All 16 service pages (and the form) are built ahead of time and refreshed
// hourly, or straight away when Sanity publishes (/api/revalidate). They used
// to be rendered on every request.
export const revalidate = 3600

export function generateStaticParams() {
  return [
    { type: 'general' },
    ...TYPES.map((t) => ({ type: t })),
    ...TYPES.flatMap((t) => GEO_CITIES.map((c) => ({ type: `${t}-${c}` }))),
  ]
}

/**
 * Server entry for the bespoke pages.
 *
 * Copy is resolved here so the CMS text lands in the initial HTML — these
 * pages are the site's main organic entry points. The landing page itself is
 * now a server component with small client islands; /custom-form renders the
 * inquiry form, exactly as before.
 */
export default async function CustomJewelryPage({
  params,
}: {
  params: Promise<{ type: string }>
}) {
  const { type: segment } = await params
  const { type, city } = parseTypeSegment(segment || 'general')
  if (type === 'general' || !(type in typeConfig) || type === 'other') {
    return <CustomFormClient />
  }
  const { landing } = await getBespokeLanding(type, city)
  if (!landing) return <CustomFormClient />
  return <ServiceLanding type={type} city={city} landing={landing} />
}
