import type { Metadata } from 'next'
import { getServerSideURL } from '@/lib/getURL'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import JsonLd from '@/components/seo/JsonLd'
import {
  buildJewelryStoreSchema,
  buildOrganizationSchema,
  buildMasterJewelerSchema,
  buildWebsiteSchema,
} from '@/lib/seo/schema'
import { fetchGoogleReviews } from '@/lib/reviews/googlePlaces'
import { fontVariables } from './fonts'

// VERCEL_ENV is 'production' only for production deployments (www and apex
// domains); previews report 'preview' and local builds leave it unset.
const IS_PRODUCTION = process.env.VERCEL_ENV === 'production'

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: {
    default: 'Custom Jeweler Toronto | Rings, Chains & Grillz | Al-Asali Jewelry',
    template: '%s | Al-Asali Jewelry',
  },
  description: 'Toronto\'s premier custom jeweler. Bespoke engagement rings, gold chains, diamond pendants, and grillz handcrafted in-house. 5-star rated on Google.',
  openGraph: mergeOpenGraph(),
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const reviewsData = await fetchGoogleReviews()

  return (
    <html lang="en" className={fontVariables}>
      <head>
        {/* Warm up the image CDN connection — portfolio/product images are
            served from Sanity and this shaves ~150ms off the first request. */}
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        {/* Analytics run on production deployments only, so preview builds and
            test runs never send page views to the client's GA4 / Ahrefs data.
            Production output is unchanged. */}
        {IS_PRODUCTION && (
          <>
            <script
              src="https://analytics.ahrefs.com/analytics.js"
              data-key="AVNynhehvSQEh5GaujqbDg"
              async
            />
            <script
              async
              src="https://www.googletagmanager.com/gtag/js?id=G-51DE9LX7GE"
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-51DE9LX7GE');
            `,
              }}
            />
          </>
        )}
      </head>
      <body className="antialiased">
        {/* ClerkProvider now lives in the /account layout (and the paused chain
            catalog routes), the only places that render Clerk components. Public
            pages no longer download clerk-js. Server-side auth (middleware,
            /api/inquiries) does not depend on the provider. */}
        <JsonLd
            id="site-schema"
            data={[
              buildJewelryStoreSchema(
                reviewsData.source === 'live' ? reviewsData : undefined,
              ),
              buildOrganizationSchema(),
              buildMasterJewelerSchema(),
              buildWebsiteSchema(),
            ]}
        />
        {children}
      </body>
    </html>
  )
}
