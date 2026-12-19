import { fetchGoogleReviews } from '@/lib/reviews/googlePlaces'
import ReviewsCarousel from './ReviewsCarousel'
import type { City } from '@/lib/locations'

/**
 * Google reviews, fetched on the server (cached 24 h) so the review text is in
 * the HTML. Service pages used to fetch these in the browser after load, so
 * crawlers saw only the fallback quotes (Toronto) or nothing at all (Oakville).
 */
export default async function Reviews({
  city = 'toronto',
  heading,
  tone = 'paper',
}: {
  city?: City
  heading?: string
  tone?: 'ink' | 'paper'
}) {
  const data = await fetchGoogleReviews(city)
  const live = data.source === 'live' && data.reviews.length > 0
  return (
    <ReviewsCarousel
      city={city}
      reviews={live ? data.reviews : undefined}
      rating={live ? data.rating : undefined}
      totalReviews={data.totalReviews}
      heading={heading}
      tone={tone}
    />
  )
}
