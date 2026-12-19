import Pic, { type PicSrc } from '@/components/kit/Pic'

type Img = { src: PicSrc; alt: string }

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
    <section className="surface-ink grain relative overflow-hidden py-24 sm:py-32" aria-labelledby="made-in-toronto-heading">
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          @supports (animation-timeline: view()) {
            .drift-a { animation: drift-a linear both; animation-timeline: view(); animation-range: cover; }
            .drift-b { animation: drift-b linear both; animation-timeline: view(); animation-range: cover; }
            .drift-c { animation: drift-c linear both; animation-timeline: view(); animation-range: cover; }
            .mit-word { animation: mit-word linear both; animation-timeline: view(); animation-range: entry 10% cover 45%; }
          }
        }
        @keyframes drift-a { from { transform: translateY(70px) rotate(-5deg); } to { transform: translateY(-70px) rotate(-2deg); } }
        @keyframes drift-b { from { transform: translateY(110px) rotate(4deg); } to { transform: translateY(-110px) rotate(1deg); } }
        @keyframes drift-c { from { transform: translateY(40px) rotate(-2deg); } to { transform: translateY(-40px) rotate(3deg); } }
        @keyframes mit-word { from { letter-spacing: 0.1em; } to { letter-spacing: 0.01em; } }
      `}</style>
      <div className="wrap relative">
        <h2
          id="made-in-toronto-heading"
          className="mit-word display-metal relative z-0 text-center font-heading text-[clamp(4.25rem,17vw,15.5rem)] leading-[0.82] tracking-[0.01em]"
        >
          MADE IN<span className="sr-only"> </span>
          <br />
          TORONTO
        </h2>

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

        {/* Desktop: photos scattered across the wordmark like pieces on the bench */}
        <div aria-hidden="false" className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className={`${frame} drift-a absolute left-[3%] top-[-4%] w-[17%] rotate-[-4deg]`}>
            <Pic src={chains[0].src} alt={chains[0].alt} sizes="240px" className="aspect-[3/4] h-auto w-full rounded-[18px] object-cover" />
          </div>
          <div className={`${frame} drift-b absolute right-[4%] top-[34%] w-[18%] rotate-[3deg]`}>
            <Pic src={chains[1].src} alt={chains[1].alt} sizes="260px" className="aspect-[3/4] h-auto w-full rounded-[18px] object-cover object-[70%_center]" />
          </div>
          <div className={`${frame} drift-c absolute right-[16%] top-[-10%] w-[12%]`}>
            <Pic src={accents[0].src} alt={accents[0].alt} sizes="180px" className="aspect-square h-auto w-full rounded-[18px] object-cover" />
          </div>
          <div className={`${frame} drift-a absolute bottom-[-14%] left-[16%] w-[15%] [animation-direction:reverse]`}>
            <Pic src={accents[1].src} alt={accents[1].alt} sizes="220px" className="aspect-[4/3] h-auto w-full rounded-[18px] object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
