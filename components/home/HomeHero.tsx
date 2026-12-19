import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import heroRing from '@/public/images/portfolio/rings-pave-dome-duo.png'
import heroGrillz from '@/public/images/portfolio/grillz-gold-fang-set.jpg'
import heroPendant from '@/public/images/portfolio/pendants-g-initial.jpg'

/** Large faceted diamond outline, drawn from the logo's stone. Decorative. */
export function DiamondLines({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="0.8">
        <path d="M120 70h160l70 80-150 190L50 150z" />
        <path d="M50 150h300M120 70l40 80 40-80 40 80 40-80M160 150l40 190 40-190" />
        <path d="M120 70 80 150M280 70l40 80" opacity=".6" />
      </g>
    </svg>
  )
}

// Names as they appear in the portfolio.
const HERO_WORK = [
  { img: heroRing, alt: 'Full Pave Diamond Dome Pinky Ring Duo' },
  { img: heroGrillz, alt: 'Gold Open-Face Fang Grillz Set' },
  { img: heroPendant, alt: 'Gold Diamond-Pave "G" Initial Pendant' },
]

const frame = 'overflow-hidden rounded-[26px] border border-gold/25 bg-ink-800 p-1.5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]'

export default function HomeHero() {
  return (
    <section className="surface-ink grain relative overflow-hidden" data-testid="homepage-hero">
      <DiamondLines className="pointer-events-none absolute -right-24 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 text-gold/[0.12] lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="wrap relative grid min-h-[calc(100svh-68px)] items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-6 xl:col-span-6">
          <h1 className="mb-7">
            <span className="display-metal block font-heading text-[clamp(3.9rem,17.5vw,7.6rem)] leading-[0.84] tracking-[0.015em] lg:text-[clamp(5.4rem,7.4vw,7.6rem)]">
              TORONTO
            </span>{' '}
            <span className="mt-4 block font-accent text-[2.5rem] italic leading-none text-mist-200 sm:text-6xl">
              Custom Jewelry
            </span>
          </h1>
          <p className="eyebrow mb-10 text-gold">ONLY THE FINEST</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/portfolio" className="btn-gold" data-testid="hero-cta-primary">
              VIEW MY WORK
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/custom-form" className="btn-ghost-light">
              INQUIRE NOW
            </Link>
          </div>
        </div>

        {/* Work, not stock: three real pieces from the studio */}
        <div className="relative lg:col-span-6 xl:col-span-6">
          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:hidden">
            {HERO_WORK.map(({ img, alt }, i) => (
              <div key={i} className={`${frame} relative aspect-[4/5] !rounded-2xl !p-1`}>
                <Image
                  src={img}
                  alt={alt}
                  sizes="33vw"
                  className="h-full w-full rounded-xl object-cover"
                  placeholder="blur"
                />
              </div>
            ))}
          </div>

          <div className="relative mx-auto hidden h-[560px] max-w-[560px] lg:block xl:h-[600px]">
            <div className={`${frame} absolute left-[4%] top-[6%] w-[52%] animate-float-slow`}>
              <Image
                src={heroRing}
                alt={HERO_WORK[0].alt}
                priority
                sizes="300px"
                placeholder="blur"
                className="aspect-[3/4] h-auto w-full rounded-[20px] object-cover"
              />
            </div>
            <div className={`${frame} absolute right-[2%] top-0 w-[40%] animate-float-slow [animation-delay:-3s]`}>
              <Image
                src={heroGrillz}
                alt={HERO_WORK[1].alt}
                sizes="230px"
                placeholder="blur"
                className="aspect-square h-auto w-full rounded-[20px] object-cover"
              />
            </div>
            <div className={`${frame} absolute bottom-[2%] right-[8%] w-[44%] animate-float-slow [animation-delay:-6s]`}>
              <Image
                src={heroPendant}
                alt={HERO_WORK[2].alt}
                sizes="250px"
                placeholder="blur"
                className="aspect-[4/5] h-auto w-full rounded-[20px] object-cover"
              />
            </div>
            <div aria-hidden="true" className="absolute bottom-[14%] left-[10%] h-24 w-24 rounded-full border border-gold/20" />
            <div aria-hidden="true" className="absolute left-[48%] top-[2%] h-2 w-2 rotate-45 bg-gold/70" />
          </div>
        </div>
      </div>
    </section>
  )
}
