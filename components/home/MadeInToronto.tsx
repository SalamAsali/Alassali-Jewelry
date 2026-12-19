import Pic, { type PicSrc } from '@/components/kit/Pic'

type Img = { src: PicSrc; alt: string; altWide?: string }

/**
 * "Made in Toronto" — the giant two-line wordmark with work photos drifting
 * across it as you scroll. The drift is a CSS scroll-driven animation
 * (see .drift-* in this file's style block); without support, or with reduced
 * motion, the composition simply sits still.
 */
export default function MadeInToronto({ chains, accents }: { chains: [Img, Img]; accents: [Img, Img] }) {
  const frame =
    'overflow-hidden rounded-[22px] border border-gold/25 bg-ink-800 p-1 shadow-[0_40px_70px_-35px_rgba(0,0,0,0.95)]'
  return (
    <section className="surface-ink grain relative overflow-hidden py-24 sm:py-32 lg:py-44" aria-labelledby="made-in-toronto-heading">
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          @supports (animation-timeline: view()) {
            .drift-a { animation: drift-a linear both; animation-timeline: view(); animation-range: cover; }
            .drift-b { animation: drift-b linear both; animation-timeline: view(); animation-range: cover; }
            .drift-c { animation: drift-c linear both; animation-timeline: view(); animation-range: cover; }
            .mit-word { animation: mit-word linear both; animation-timeline: view(); animation-range: entry 10% cover 45%; }
          }
        }
        @keyframes drift-a { from { transform: translateY(45px) rotate(-5deg); } to { transform: translateY(-45px) rotate(-2deg); } }
        @keyframes drift-b { from { transform: translateY(60px) rotate(4deg); } to { transform: translateY(-60px) rotate(1deg); } }
        @keyframes drift-c { from { transform: translateY(30px) rotate(-2deg); } to { transform: translateY(-30px) rotate(3deg); } }
        @keyframes mit-word { from { letter-spacing: 0.1em; } to { letter-spacing: 0.01em; } }
      `}</style>
      <div className="wrap relative text-center">
        {/* The wordmark and its photos share one box, sized by the letters, so
            the photos frame the words at every width instead of covering them. */}
        <div className="relative inline-block">
          <h2
            id="made-in-toronto-heading"
            className="mit-word display-metal relative z-0 font-heading text-[clamp(4.25rem,17vw,13.75rem)] leading-[0.82] tracking-[0.01em]"
          >
            MADE IN<span className="sr-only"> </span>
            <br />
            TORONTO
          </h2>

          {/* Desktop: photos set at the corners of the wordmark, like pieces on the bench */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            <div className={`${frame} drift-a absolute left-[-5%] top-[-26%] w-[18%] rotate-[-4deg] xl:left-[-10%]`}>
              <Pic src={chains[0].src} alt={chains[0].altWide ?? chains[0].alt} sizes="220px" className="aspect-[3/4] h-auto w-full rounded-[18px] object-cover" />
            </div>
            <div className={`${frame} drift-b absolute right-[-5%] top-[-30%] w-[19%] rotate-[3deg] xl:right-[-10%]`}>
              <Pic src={chains[1].src} alt={chains[1].altWide ?? chains[1].alt} sizes="230px" className="aspect-[3/4] h-auto w-full rounded-[18px] object-cover object-[70%_center]" />
            </div>
            <div className={`${frame} drift-c absolute bottom-[-27%] right-[9%] w-[12.5%]`}>
              <Pic src={accents[0].src} alt={accents[0].alt} sizes="150px" className="aspect-square h-auto w-full rounded-[18px] object-cover" />
            </div>
            <div className={`${frame} drift-a absolute bottom-[-22%] left-[7%] w-[14.5%] [animation-direction:reverse]`}>
              <Pic src={accents[1].src} alt={accents[1].alt} sizes="170px" className="aspect-[4/3] h-auto w-full rounded-[18px] object-cover" />
            </div>
          </div>
        </div>

        {/* Mobile and tablet: a tidy grid under the wordmark */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:hidden">
          <div className={`${frame} aspect-[3/4]`}>
            <Pic src={chains[0].src} alt={chains[0].alt} sizes="45vw" className="h-full w-full rounded-[18px] object-cover" />
          </div>
          <div className={`${frame} aspect-[3/4]`}>
            <Pic src={chains[1].src} alt={chains[1].alt} sizes="45vw" className="h-full w-full rounded-[18px] object-cover object-[70%_center]" />
          </div>
          <div className={`${frame} aspect-square`}>
            <Pic src={accents[0].src} alt={accents[0].alt} sizes="45vw" className="h-full w-full rounded-[18px] object-cover" />
          </div>
          <div className={`${frame} aspect-square`}>
            <Pic src={accents[1].src} alt={accents[1].alt} sizes="45vw" className="h-full w-full rounded-[18px] object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
