import { Cormorant_Garamond, Inter } from 'next/font/google'

/**
 * Self-hosted fonts (next/font). They replace the render-blocking Google Fonts
 * @import that used to sit at the top of globals.css, which made every page
 * wait on a third-party stylesheet before any text could paint.
 *
 * Only two files are preloaded: Inter (body, one variable file) and Cormorant
 * Garamond 600 (every heading, including the LCP heading on most pages). The
 * italic accent face loads on demand and swaps in.
 */
export const fontHeading = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600'],
  style: ['normal'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const fontAccent = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500'],
  style: ['italic'],
  variable: '--font-cormorant-italic',
  display: 'swap',
  preload: false,
})

export const fontBody = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const fontVariables = `${fontHeading.variable} ${fontAccent.variable} ${fontBody.variable}`
