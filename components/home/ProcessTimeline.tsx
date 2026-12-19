'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageSquare, Pencil, Gem, PenTool, Hammer, Gift, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type ProcessStep = { label: string; description: string; iconUrl?: string | null }

const processIconMap: Record<string, LucideIcon> = {
  Consultation: MessageSquare,
  Sketch: Pencil,
  'Material Selection': Gem,
  Design: PenTool,
  'In-House Manufacture': Hammer,
  Presentation: Gift,
}

/**
 * "Our Process" — the step nearest the middle of the screen lights up and the
 * sticky counter follows it. One IntersectionObserver, one state value; the
 * old version re-rendered the whole homepage on every scroll event. Step
 * numbers are drawn with CSS counters, so they add no text to the page.
 */
export default function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLLIElement[]
    if (!els.length || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [steps.length])

  const pct = steps.length > 1 ? (active / (steps.length - 1)) * 100 : 100

  return (
    <section className="surface-paper relative py-20 sm:py-28" data-testid="process-section">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)]">
            <p aria-hidden="true" className="mb-5 inline-flex items-center gap-2 text-gold-deep">
              <span className="h-px w-8 bg-current opacity-40" />
              <Sparkles className="h-3.5 w-3.5" />
              <span className="h-px w-8 bg-current opacity-40" />
            </p>
            <h2 className="h-section text-umber">Our Process</h2>
            <p className="lede mt-5 max-w-md text-umber-600">From first conversation to final reveal, every step is crafted with care.</p>

            <div className="mt-12 hidden items-end gap-6 lg:flex" aria-hidden="true">
              <span
                data-step={String(active + 1).padStart(2, '0')}
                className="font-heading text-[7rem] leading-none text-gold-deep/80 before:content-[attr(data-step)]"
              />
              <span className="mb-5 h-[120px] w-px overflow-hidden rounded bg-paper-300">
                <span className="block w-full bg-gold transition-[height] duration-500 ease-jewel" style={{ height: `${pct}%` }} />
              </span>
            </div>
          </div>
        </div>

        <ol className="relative space-y-4 [counter-reset:step] lg:col-span-7 lg:space-y-5">
          {/* Mobile/tablet guide line */}
          <span aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-transparent lg:hidden" />
          {steps.map((step, i) => {
            const Icon = processIconMap[step.label]
            const on = i === active
            return (
              <li
                key={`${step.label}-${i}`}
                ref={(el) => {
                  refs.current[i] = el
                }}
                data-index={i}
                className={`group relative flex gap-5 rounded-3xl border p-5 transition-all duration-500 ease-jewel [counter-increment:step] sm:gap-6 sm:p-7 ${
                  on
                    ? 'border-gold/50 bg-paper-50 shadow-[0_30px_60px_-40px_rgba(27,24,21,0.5)]'
                    : 'border-transparent bg-transparent lg:opacity-60'
                }`}
              >
                <div
                  className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-colors duration-500 ${
                    on ? 'border-gold bg-ink text-gold-light' : 'border-paper-300 bg-paper-50 text-gold-deep'
                  }`}
                >
                  {Icon ? (
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  ) : step.iconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={step.iconUrl} alt={step.label} className="h-7 w-7 object-contain" />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <p
                    aria-hidden="true"
                    className="mb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-deep before:content-['Step_'_counter(step,decimal-leading-zero)]"
                  />
                  <h3 className="font-heading text-2xl leading-tight text-umber">{step.label}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-umber-600">{step.description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
