import PortfolioWall from '@/components/portfolio/PortfolioWall'
import type { PortfolioGridItem } from '@/components/portfolio/PortfolioGrid'
import JsonLd from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/seo/schema'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'
import { getPortfolio } from '@/lib/getPortfolio'
import { getPortfolioPieces, type PortfolioPiece } from '@/lib/getCategoryPieces'

const FALLBACK_HEADING = 'PORTFOLIO'

const FALLBACK_CATEGORIES = [
  'Rings',
  'Pendants',
  'Chains',
  'Grillz',
  'Bracelets',
  'Glasses',
  'Engagement Rings',
]

const FALLBACK_ITEMS: PortfolioGridItem[] = [
  { id: 'bracelets-1', name: 'Gold Cuban Link Bracelet with Pave Diamond Clasp', category: 'Bracelets', image: '/images/portfolio/bracelets-cuban-link-bracelet.jpg' },
  { id: 'chains-1', name: 'Sterling Silver Heavy Cuban Link Chain', category: 'Chains', image: '/images/portfolio/chains-silver-cuban-link.jpg' },
  { id: 'chains-2', name: 'Sterling Silver Miami Cuban Link Choker', category: 'Chains', image: '/images/portfolio/chains-cuban-link-choker.jpg' },
  { id: 'engagement-1', name: 'Oval Diamond Halo Engagement Ring with Pave Band', category: 'Engagement Rings', image: '/images/portfolio/engagement-oval-halo-ring.jpg' },
  { id: 'glasses-1', name: 'Rimless Diamond-Bridge Sunglasses in Gold', category: 'Glasses', image: '/images/portfolio/glasses-diamond-bridge.jpg' },
  { id: 'glasses-2', name: 'Diamond-Accented Rimless Sunglasses Duo', category: 'Glasses', image: '/images/portfolio/glasses-rimless-duo.jpg' },
  { id: 'grillz-2', name: 'White Gold Single-Tooth Open-Face Grill', category: 'Grillz', image: '/images/portfolio/grillz-single-open-face.jpg' },
  { id: 'grillz-3', name: 'Gold Open-Face Fang Grillz Set', category: 'Grillz', image: '/images/portfolio/grillz-gold-fang-set.jpg' },
  { id: 'grillz-4', name: 'Gold Single-Tooth Canine Grill', category: 'Grillz', image: '/images/portfolio/grillz-gold-single-canine.jpg' },
  { id: 'grillz-5', name: 'Gold 6-Piece Bottom Grillz Set', category: 'Grillz', image: '/images/portfolio/grillz-gold-bottom-set.png' },
  { id: 'pendants-1', name: 'Rose Gold Khanda Medallion Pendant', category: 'Pendants', image: '/images/portfolio/pendants-khanda-medallion.jpg' },
  { id: 'pendants-2', name: 'Gold Script "Dima" Custom Name Necklace', category: 'Pendants', image: '/images/portfolio/pendants-dima-name-necklace.png' },
  { id: 'pendants-3', name: 'Gold Iced-Out Photo Medallion Pendants', category: 'Pendants', image: '/images/portfolio/pendants-photo-medallions.jpg' },
  { id: 'pendants-4', name: 'Gold Script "Zayden" Custom Name Necklace', category: 'Pendants', image: '/images/portfolio/pendants-zayden-name-necklace.jpg' },
  { id: 'pendants-6', name: 'Gold Diamond-Pave "G" Initial Pendant', category: 'Pendants', image: '/images/portfolio/pendants-g-initial.jpg' },
  { id: 'rings-1', name: 'Gold Anchor Chain-Link Band Ring', category: 'Rings', image: '/images/portfolio/rings-anchor-chain-band.jpg' },
  { id: 'rings-2', name: 'Sterling Silver "SA" Monogram Signet Ring', category: 'Rings', image: '/images/portfolio/rings-sa-signet.jpg' },
  { id: 'rings-3', name: 'Sterling Silver Crown of Thorns Band', category: 'Rings', image: '/images/portfolio/rings-crown-thorns-band.jpg' },
  { id: 'rings-4', name: 'Gold Butterfly Wrap Ring', category: 'Rings', image: '/images/portfolio/rings-butterfly-wrap.jpg' },
  { id: 'rings-5', name: 'Full Pave Diamond Dome Pinky Ring Duo', category: 'Rings', image: '/images/portfolio/rings-pave-dome-duo.png' },
  { id: 'rings-6', name: 'Iced-Out Gothic "03" Number Ring', category: 'Rings', image: '/images/portfolio/rings-03-number.jpg' },
]

export default async function PortfolioPage() {
  // The heading, intro and category names come from the CMS as before. The
  // pieces are read with their real pixel sizes and their videos, in the
  // studio's own order.
  const [cms, cmsPieces] = await Promise.all([getPortfolio(), getPortfolioPieces()])

  const heading = cms?.page?.heading?.trim() || FALLBACK_HEADING
  const intro = cms?.page?.intro?.trim() || null

  const categoryNames =
    cms && cms.categories.length > 0
      ? cms.categories.map((c) => c.name)
      : FALLBACK_CATEGORIES

  // If the CMS cannot be read, the page still shows the pieces kept in the repository.
  const pieces: PortfolioPiece[] =
    cmsPieces.length > 0
      ? cmsPieces
      : FALLBACK_ITEMS.map((item) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          media: [{ kind: 'photo' as const, src: item.image, width: 1200, height: 1500, alt: item.name }],
        }))

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
    { name: 'Portfolio', url: `${SITE_CONFIG.url}/portfolio` },
  ])

  return (
    <div className="pg">
      <JsonLd id="portfolio-breadcrumb" data={breadcrumb} />
      {/* The heading stands plain; the pieces are the page. */}
      <section className="pg-sec pw-head">
        <div className="wrap pg-stack">
          <h1 className="pg-h1">{heading}</h1>
          {intro ? <p className="pg-text pw-head__intro">{intro}</p> : null}
        </div>
      </section>

      <PortfolioWall pieces={pieces} categories={categoryNames} />
    </div>
  )
}
