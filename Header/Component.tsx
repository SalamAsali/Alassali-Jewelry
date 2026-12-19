import SiteHeader from '@/components/site/SiteHeader'

/**
 * The header no longer reads the logo from Sanity: it uses the vector wordmark
 * in /public/images/brand (same "Al-Asali Custom Jewelry" mark, crisp at any
 * size, no layout shift, one less CMS request per page).
 */
export async function Header() {
  return <SiteHeader />
}
