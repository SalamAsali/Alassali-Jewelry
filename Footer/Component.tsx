import { getFooter } from '@/lib/getGlobals'
import SiteFooter from '@/components/site/SiteFooter'

export async function Footer() {
  const data = await getFooter()
  return (
    <SiteFooter
      tagline={data?.tagline}
      phone={data?.phone}
      email={data?.email}
      location={data?.location}
    />
  )
}
