// PREVIEW ONLY. Drop this file, public/preview-sample/ and its import in
// app/(frontend)/portfolio/page.tsx before merging to main.
//
// Adds one demo piece (the Iced-Out Pave J Signet Ring, with its approved
// video) to the portfolio on Vercel preview builds, so the video card can be
// reviewed before any video exists in Sanity. Production never shows it.
import type { PortfolioGridItem } from '@/components/portfolio/PortfolioGrid'

export const PREVIEW_SAMPLE_ENABLED =
  process.env.VERCEL_ENV === 'preview' || process.env.PORTFOLIO_VIDEO_SAMPLE === '1'

export const PREVIEW_SAMPLE_ITEM: PortfolioGridItem = {
  id: 'preview-sample-j-ring',
  name: 'Iced-Out Pave J Signet Ring (preview sample)',
  category: 'Rings',
  image: '/preview-sample/j-ring-05.jpg',
  images: [
    '/preview-sample/j-ring-05.jpg',
    '/preview-sample/j-ring-03.jpg',
    '/preview-sample/j-ring-07.jpg',
    '/preview-sample/j-ring-09.jpg',
  ],
  video: {
    url: '/preview-sample/j-ring.mp4',
    poster: '/preview-sample/j-ring-poster.jpg',
    mimeType: 'video/mp4',
  },
}
