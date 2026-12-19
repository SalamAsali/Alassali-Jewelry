'use client'

import { useState } from 'react'
import SmileMap from './SmileMap'

const teethConfigs = [
  { name: 'Single Tooth', desc: 'One tooth, usually a canine or front tooth. The most accessible entry point, starting at $500 in plain 10K gold or $1,400 with VS diamond pavé.' },
  { name: 'Top 6', desc: 'Six top teeth (canine to canine). Our most popular set. Plain 10K from $2,000, diamond-set VS from $4,500, VVS from $6,500.' },
  { name: 'Bottom 6', desc: 'Six bottom teeth. Subtle from the front but striking when you smile. Plain 10K from $2,000, diamond-set VS from $4,500.' },
  { name: 'Top 8 / Bottom 8', desc: 'Extended 8-tooth coverage for a wider smile line. Plain 10K from $2,800, diamond-set VS from $6,000.' },
  { name: 'Full Set', desc: 'Top + bottom = 12 teeth. The statement piece. Plain 10K from $4,500, diamond-set VS from $9,500, full VVS from $14,000+.' },
  { name: 'Fangs', desc: 'Canine teeth only (pair). Bold, iconic, and budget-friendly. Plain 10K from $800, diamond-set from $1,400.' },
  { name: 'Open-Face', desc: 'Outline-only grillz with no metal covering the tooth surface, so the enamel shows through the centre. Plain 10K starts at $1,400 per 4 teeth.' },
  { name: 'Honeycomb / Bar', desc: 'Geometric lattice designs set with diamonds. From $1,800 for bar top 6, from $5,500 diamond-set.' },
  { name: 'Diamond Dust', desc: 'A textured finish with micro-set diamonds across the surface, for subtle sparkle rather than full pavé. Add $300-$600 to any configuration.' },
]

/**
 * Teeth Configurations — the same nine configurations and prices as before.
 * Picking (or hovering) one shows its coverage on the smile diagram; each
 * card also carries a small diagram so the page reads on a phone without
 * any interaction.
 */
export default function GrillzConfigurator({ id }: { id?: string }) {
  const [active, setActive] = useState('Top 6')
  return (
    <section id={id} className="surface-ink grain relative scroll-mt-[136px] overflow-hidden py-20 sm:py-28">
      <div className="wrap">
        <div className="max-w-3xl">
          <h2 className="h-section">Teeth Configurations</h2>
          <p className="lede mt-5 text-mist-300">
            Every configuration we make, with real starting prices. Mix configurations (e.g. top 6 + bottom fangs) on request.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--header-h)+80px)] rounded-[32px] border border-gold/25 bg-gradient-to-b from-ink-700 to-ink-800 p-8">
              <SmileMap name={active} className="h-auto w-full" idSuffix="big" />
              <p aria-live="polite" className="mt-6 text-center font-heading text-3xl text-gold-light">
                <span className="sr-only">Showing: </span>
                {active}
              </p>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1 xl:grid-cols-2">
            {teethConfigs.map((c) => {
              const on = c.name === active
              return (
                <li key={c.name}>
                  <article
                    onMouseEnter={() => setActive(c.name)}
                    className={`relative h-full rounded-3xl border p-5 transition-all duration-300 ease-jewel sm:p-6 ${
                      on ? 'border-gold/60 bg-gold/[0.08]' : 'border-white/10 bg-white/[0.03] hover:border-gold/30'
                    }`}
                  >
                    <div className="mb-4 overflow-hidden rounded-2xl bg-ink-800/80 px-4 py-3 lg:hidden">
                      <SmileMap name={c.name} className="mx-auto h-24 w-auto" idSuffix={c.name.replace(/\W/g, '')} />
                    </div>
                    <h3 className="font-heading text-[1.35rem] leading-tight text-[#F7F2E8]">
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setActive(c.name)}
                        className="text-left outline-none after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-gold"
                      >
                        {c.name}
                      </button>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist-300">{c.desc}</p>
                  </article>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
