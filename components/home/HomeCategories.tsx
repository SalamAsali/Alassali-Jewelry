import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SanityPicture from '@/components/kit/SanityPicture'
import type { WorkPhoto } from '@/lib/work'

const bespokeCategories = [
  { type: 'engagement-rings', name: 'Engagement Rings', path: '/custom-engagement-rings-toronto', icon: '/images/icons/engagement-rings.svg', blurb: 'Whether you’re drawn to a classic solitaire, a halo setting, something vintage-inspired, or a three-stone design, every ring is built around the two of you.' },
  { type: 'wedding-bands', name: 'Wedding Bands', path: '/custom-wedding-bands-toronto', icon: '/images/icons/bridal-bands.svg', blurb: 'Matching bridal sets, eternity bands, men’s bands, or a fully engraved piece, each one designed to sit right alongside your ring.' },
  { type: 'rings', name: 'Rings', path: '/custom-rings-toronto', icon: '/images/icons/rings.svg', blurb: 'From a signet ring to a statement piece, a stackable set, or something for everyday wear, if you can picture it in gold, platinum, or silver, we can cast it.' },
  { type: 'pendants', name: 'Pendants', path: '/custom-pendants-toronto', icon: '/images/icons/pendants.svg', blurb: 'From a name pendant to a photo piece, a religious symbol, or Arabic calligraphy, every pendant carries something personal.' },
  { type: 'chains', name: 'Chains', path: '/custom-chains-toronto', icon: '/images/icons/chains.svg', blurb: 'Whether it’s a Miami Cuban, a rope chain, a franco, or figaro, everything we make is solid gold, never hollow.' },
  { type: 'earrings', name: 'Earrings', path: '/custom-earrings-toronto', icon: '/images/icons/earrings.svg', blurb: 'Studs for every day, hoops and drops for more movement, or chandeliers for a big night out, all made in diamond and gold.' },
  { type: 'bracelets', name: 'Bracelets', path: '/custom-bracelets-toronto', icon: '/images/icons/bracelets.svg', blurb: 'Tennis bracelets, bangles, cuffs, or an engraved ID bracelet for him, built to fit exactly how you’ll wear it.' },
  { type: 'grillz', name: 'Grillz', path: '/custom-grillz-toronto', icon: '/images/icons/grillz.svg', blurb: 'From a single tooth to a full set, we work in real gold and VVS diamonds, never CZ.' },
]

const inlineLink = 'text-umber underline decoration-gold-deep/50 decoration-1 underline-offset-4 transition-colors hover:text-gold-deep hover:decoration-gold-deep'

export default function HomeCategories({ covers }: { covers: Record<string, WorkPhoto | undefined> }) {
  return (
    <section className="surface-paper relative py-20 sm:py-28" data-testid="bespoke-services-section">
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5 text-gold-deep">Toronto’s Custom Jewelry Studio</p>
            <h2 className="h-section text-umber">Custom Jewelry, Made in Toronto</h2>
          </div>
          <p className="lede text-umber-600 lg:col-span-6">
            Al-Asali Jewelry is a Toronto-based custom jeweler. Master jeweler Mohammad Al-Asali designs and handcrafts every{' '}
            <Link href="/custom-engagement-rings-toronto" className={inlineLink}>engagement ring</Link>,{' '}
            <Link href="/custom-wedding-bands-toronto" className={inlineLink}>wedding band</Link>,{' '}
            <Link href="/custom-pendants-toronto" className={inlineLink}>diamond pendant</Link>,{' '}
            <Link href="/custom-chains-toronto" className={inlineLink}>gold chain</Link>, and{' '}
            <Link href="/custom-grillz-toronto" className={inlineLink}>grillz</Link>{' '}
            piece himself, from first sketch to final polish, backed by a lifetime craftsmanship guarantee. Choose a category to begin.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {bespokeCategories.map((cat) => {
            const cover = covers[cat.type]
            return (
              <li key={cat.name} className="reveal">
                <Link
                  href={cat.path}
                  className="group flex h-full items-center gap-4 rounded-3xl border border-paper-300 bg-paper-50 p-3 transition-all duration-500 ease-jewel hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_30px_60px_-35px_rgba(27,24,21,0.45)] sm:flex-col sm:items-stretch sm:gap-0 sm:p-3"
                >
                  <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-2xl bg-paper-200 sm:w-full">
                    {cover ? (
                      <SanityPicture
                        src={cover.src}
                        alt={cover.name}
                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 96px"
                        className="h-full w-full object-cover transition-transform duration-700 ease-jewel group-hover:scale-[1.06]"
                      />
                    ) : (
                      <div className="lattice flex h-full w-full items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={cat.icon} alt={`${cat.name} icon`} width={64} height={64} loading="lazy" className="h-12 w-12 object-contain opacity-80 sm:h-16 sm:w-16" />
                      </div>
                    )}
                    <span className="absolute left-3 top-3 hidden h-10 w-10 items-center justify-center rounded-full bg-paper/95 shadow-sm ring-1 ring-gold/25 sm:flex">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={cat.icon} alt="" width={22} height={22} loading="lazy" className="h-[22px] w-[22px] object-contain" />
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col sm:px-3 sm:pb-4 sm:pt-5">
                    <h3 className="font-heading text-[1.35rem] leading-tight text-umber transition-colors group-hover:text-gold-deep sm:text-2xl">{cat.name}</h3>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-umber-600 sm:mt-2 sm:flex-1 sm:text-sm">{cat.blurb}</p>
                    <span className="link-arrow mt-3 hidden text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-ink sm:inline-flex">
                      Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
