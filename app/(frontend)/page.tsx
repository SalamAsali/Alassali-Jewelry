import type { Metadata } from 'next'
import { mergeOpenGraph } from '@/lib/mergeOpenGraph'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'
import { buildFaqSchema, buildBreadcrumbSchema } from '@/lib/seo/schema'
import { getHomepage } from '@/lib/sanity'
import { getImageUrl } from '@/lib/getImageUrl'
import { getCoverPerType } from '@/lib/work'
import HomeHero from '@/components/home/HomeHero'
import HomeCategories from '@/components/home/HomeCategories'
import MadeInToronto from '@/components/home/MadeInToronto'
import ProcessTimeline, { type ProcessStep } from '@/components/home/ProcessTimeline'
import { WhySection, MasterJeweler, HowWeWork, HomeFaq } from '@/components/home/HomeSections'
import Reviews from '@/components/kit/Reviews'
import CtaBand from '@/components/kit/CtaBand'
import chainSilver from '@/public/images/portfolio/chains-silver-cuban-link.jpg'
import chainChoker from '@/public/images/portfolio/chains-cuban-link-choker.jpg'
import accentRing from '@/public/images/portfolio/engagement-oval-halo-ring.jpg'
import accentPendants from '@/public/images/portfolio/pendants-photo-medallions.jpg'

// Rebuilt hourly (and on CMS publish via /api/revalidate) instead of rendered
// on every request: same content, served from the edge cache.
export const revalidate = 3600

// Self-referential canonical + og:url for the highest-priority URL. Title and
// description are inherited from the root layout's metadata defaults.
export const metadata: Metadata = {
  alternates: { canonical: `${SITE_CONFIG.url}/` },
  openGraph: mergeOpenGraph({ url: '/' }),
}

const FALLBACK_PROCESS: ProcessStep[] = [
  { label: 'Consultation', description: 'We start with a personal conversation to understand your vision, style preferences, and the story behind your piece.' },
  { label: 'Sketch', description: 'Our designers create detailed sketches and CAD renderings, refining until every detail matches your dream.' },
  { label: 'Material Selection', description: 'Hand-pick from the finest metals and ethically sourced gemstones, including diamonds, sapphires, rubies, and more.' },
  { label: 'Design', description: 'Your approved design is finalized with precise CAD models, ready for our master craftspeople.' },
  { label: 'In-House Manufacture', description: 'Every piece is crafted entirely in-house in Toronto using traditional techniques and modern precision.' },
  { label: 'Presentation', description: 'Your finished piece is presented in luxury packaging, making the reveal as special as the jewelry itself.' },
]

// FAQ — answers the top "custom jewelry toronto" search queries
const homepageFaq = [
  { q: 'Where is Al-Asali Jewelry based?', a: 'Al-Asali Jewelry Studio is a Toronto-based custom jewelry studio at 624 Vaughan Rd. We work by appointment only and offer virtual consultations via Zoom, phone, or message, and complimentary insured delivery across the Greater Toronto Area, with optional in-person meetings in Toronto when preferred.' },
  { q: 'What does custom jewelry cost in Toronto?', a: 'Most of our custom pieces start between $500 (single-tooth grillz) and $1,000 (custom rings, pendants, earrings, bracelets, chains), scaling with metal weight, stones, and design complexity. Custom engagement rings typically start at $2,500. Every project is quoted up front with no hidden fees.' },
  { q: 'How long does custom jewelry take?', a: 'Most pieces take 2–6 weeks: grillz 1–2 weeks, pendants 2–4 weeks, chains and earrings 2–4 weeks, rings and bracelets 3–5 weeks, engagement rings 4–6 weeks. Rush orders are available for an additional fee.' },
  { q: 'How do I start a custom jewelry project?', a: 'Book a free virtual consultation via Zoom, phone, or message, or an in-person consultation in Toronto by appointment. We discuss your vision, budget, and timeline, then produce CAD renderings for your approval before any crafting begins.' },
  { q: 'Do you offer lab-grown diamonds?', a: 'Yes, we offer both natural and lab-grown diamonds. Lab-grown stones are chemically and visually identical to natural diamonds and offer significant savings on carat-for-carat value, both fully GIA-graded.' },
  { q: 'Can you reset family diamonds into a new design?', a: 'Absolutely. Heirloom resets are some of our most meaningful projects. We carefully remove the stones from your existing piece and set them into your new custom design while preserving every detail you want to keep.' },
  { q: 'Do you offer Arabic calligraphy jewelry?', a: 'Yes, Arabic calligraphy pendants and engravings are something we do often, from Allah and Ayat al-Kursi pendants to Bismillah pendants and engraved Arabic wedding bands.' },
  { q: 'What areas around Toronto do you serve?', a: 'Our studio is in Toronto, and we regularly work with clients from across the Greater Toronto Area including Mississauga, Etobicoke, North York, Scarborough, Vaughan, Markham, Oakville, Burlington, Brampton, Milton, and Richmond Hill.' },
  { q: 'Do I need an appointment to visit the studio?', a: 'Yes, we work by appointment only. Book a free consultation by phone, email, or through our custom inquiry form and we’ll confirm a time that works.' },
  { q: 'Do you ship outside of Toronto?', a: 'We ship securely across the GTA and anywhere in Canada, with every finished piece fully insured in transit.' },
]

async function loadHomepage() {
  try {
    return await getHomepage()
  } catch {
    return null
  }
}

export default async function Home() {
  const [cms, covers] = await Promise.all([loadHomepage(), getCoverPerType()])

  // Process steps and "Made in Toronto" photos stay CMS-editable, exactly as
  // before; blank CMS fields fall back to the built-in copy and photos. The
  // difference is that this now happens on the server, so the HTML carries
  // whichever version visitors see.
  const cmsSteps = ((cms as { processSteps?: Array<Record<string, unknown>> } | null)?.processSteps ?? [])
    .map((s) => ({
      label: String(s.label ?? s.title ?? ''),
      description: String(s.description ?? s.text ?? ''),
      iconUrl: s.icon ? getImageUrl(s.icon as never) : null,
    }))
    .map((s) => ({ ...s, label: s.label === 'null' ? '' : s.label, description: s.description === 'null' ? '' : s.description }))
    .filter((s) => s.label || s.description)
  const steps = cmsSteps.length ? cmsSteps : FALLBACK_PROCESS

  const cmsToronto = ((cms as { madeInTorontoImages?: unknown[] } | null)?.madeInTorontoImages ?? [])
    .map((i) => getImageUrl(i as never))
    .filter((u) => u && !u.includes('placeholder'))
  // Alt text as on the live site: one wording under the wordmark on phones, another on the desktop collage.
  const chainAlts = [
    { alt: 'Silver Cuban chain crafted in Toronto', altWide: 'Silver Cuban chain - Toronto craftsmanship' },
    { alt: 'Custom chain design crafted in Toronto', altWide: 'Custom gold chain - Toronto artistry' },
  ]
  const chains: [
    { src: typeof chainSilver | string; alt: string; altWide: string },
    { src: typeof chainChoker | string; alt: string; altWide: string },
  ] =
    cmsToronto.length >= 2
      ? [
          { src: cmsToronto[0], ...chainAlts[0] },
          { src: cmsToronto[1], ...chainAlts[1] },
        ]
      : [
          { src: chainSilver, ...chainAlts[0] },
          { src: chainChoker, ...chainAlts[1] },
        ]

  return (
    <div className="overflow-x-clip">
      <HomeHero />
      <HomeCategories covers={covers} />
      <MadeInToronto
        chains={chains}
        accents={[
          { src: accentRing, alt: 'Custom diamond engagement ring' },
          { src: accentPendants, alt: 'Custom photo pendants' },
        ]}
      />
      <ProcessTimeline steps={steps} />
      <WhySection />
      <MasterJeweler />
      <Reviews heading="What Our Toronto Clients Say" tone="paper" />
      <HowWeWork />
      <HomeFaq items={homepageFaq} />
      <CtaBand
        title={
          <>
            Start Your Custom Jewelry Design
            <br />
            <span className="text-gold-light">in Toronto</span>
          </>
        }
        body="Free consultation. No obligation. Tell us what you have in mind and we’ll send back a sketch, a quote, and a timeline."
        cta="START YOUR JOURNEY TODAY"
        href="/custom-form"
      />

      {/* ===== SCHEMA: FAQPage + BreadcrumbList for the homepage ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            buildFaqSchema(homepageFaq),
            buildBreadcrumbSchema([{ name: 'Home', url: SITE_CONFIG.url }]),
          ]),
        }}
      />
    </div>
  )
}
