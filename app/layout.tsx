import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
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

// The brand's own two families, kept from the live site and now served from
// the site itself instead of a Google stylesheet.
// Headings: Cormorant Garamond, one family with the logo's wordmark. Used in
// its heavier weights so it holds on a phone.
// Small text and buttons: Inter.
const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal'],
  display: 'swap',
  variable: '--font-display',
})
const text = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-text',
})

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
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <head>
        {/* Warm up the image CDN connection — portfolio/product images are
            served from Sanity and this shaves ~150ms off the first request. */}
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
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
      </head>
      <body className="antialiased">
        <ClerkProvider>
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
        </ClerkProvider>
      </body>
    </html>
  )
}
