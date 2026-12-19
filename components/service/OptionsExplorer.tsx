'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Check, HelpCircle, ArrowRight, X } from 'lucide-react'
import { typeConfig, styleIcons, stoneOptions, metalSwatches, goldColorOptions } from '@/lib/bespoke/config'

/**
 * Styles, metals, gold colours and stones — the same lists and copy as before,
 * now selectable. Picks collect into a "design brief" that opens the inquiry
 * form with those choices already filled in. The brief panel only renders in
 * the browser, so the page's server HTML (its content) is unchanged.
 */
export default function OptionsExplorer({
  type,
  stoneNote,
}: {
  type: string
  stoneNote: string
}) {
  const config = typeConfig[type]
  const icons = styleIcons[type] || {}
  const showStones = type !== 'grillz'
  const styles = config.styles.filter((s) => s !== 'Not Sure')
  const metals = config.metals
  const hasGold = metals.some((m) => m.includes('Gold'))

  const [style, setStyle] = useState('')
  const [metal, setMetal] = useState('')
  const [goldColor, setGoldColor] = useState('')
  const [stones, setStones] = useState<string[]>([])
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const count = (style ? 1 : 0) + (metal ? 1 : 0) + (goldColor ? 1 : 0) + stones.length
  const href = useMemo(() => {
    const p = new URLSearchParams({ type })
    if (style) p.set('style', style)
    if (metal) p.set('metal', metal)
    if (goldColor) p.set('goldColor', goldColor)
    if (stones.length) p.set('stones', stones.join(','))
    return `/custom-form?${p.toString()}`
  }, [type, style, metal, goldColor, stones])

  const clear = () => {
    setStyle('')
    setMetal('')
    setGoldColor('')
    setStones([])
  }

  const tile = (on: boolean) =>
    `group relative flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border px-3 py-5 text-center transition-all duration-300 ease-jewel ${
      on
        ? 'border-gold bg-gold/[0.12] shadow-[0_0_0_1px_rgba(201,164,94,0.6),0_20px_40px_-25px_rgba(201,164,94,0.7)]'
        : 'border-white/10 bg-white/[0.03] hover:-translate-y-0.5 hover:border-gold/40 hover:bg-white/[0.06]'
    }`
  const badge = (on: boolean) =>
    `absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full transition-all duration-300 ${
      on ? 'scale-100 bg-gold text-ink opacity-100' : 'scale-50 opacity-0'
    }`

  return (
    <section className="surface-ink grain relative overflow-hidden py-20 sm:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-20 lg:col-span-8 lg:space-y-24">
          {/* STYLES */}
          {styles.length > 0 && (
            <div id="styles" className="scroll-mt-[136px]">
              <div className="mb-10 max-w-2xl">
                <h2 className="h-section">{config.seoNoun ? `${config.seoNoun} Styles` : 'Available Styles'}</h2>
                <p className="mt-4 text-mist-300">Select the style that speaks to you during your consultation</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {styles.map((s) => {
                  const Icon = icons[s] || HelpCircle
                  const on = style === s
                  return (
                    <button key={s} type="button" aria-pressed={on} onClick={() => setStyle(on ? '' : s)} className={tile(on)}>
                      <span className={badge(on)} aria-hidden="true"><Check className="h-3 w-3" /></span>
                      <Icon className={`h-9 w-9 transition-colors ${on ? 'text-gold-light' : 'text-gold/80 group-hover:text-gold-light'}`} aria-hidden="true" />
                      <span className="text-sm font-medium text-[#F7F2E8]">{s}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* METALS */}
          <div id="metals" className="scroll-mt-[136px]">
            <div className="mb-10 max-w-2xl">
              <h2 className="h-section">Premium Metals</h2>
              <p className="mt-4 text-mist-300">Crafted with the finest materials. Choose your metal during consultation.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {metals.map((m) => {
                const on = metal === m
                return (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setMetal(on ? '' : m)
                      if (!on && !m.includes('Gold') && m !== 'Other') setGoldColor('')
                    }}
                    className={tile(on)}
                  >
                    <span className={badge(on)} aria-hidden="true"><Check className="h-3 w-3" /></span>
                    <span
                      aria-hidden="true"
                      className="h-12 w-12 rounded-full border border-white/25 shadow-[inset_0_-6px_12px_rgba(0,0,0,0.25),inset_0_4px_8px_rgba(255,255,255,0.35)] transition-transform duration-500 group-hover:rotate-12"
                      style={{ background: metalSwatches[m] || metalSwatches['Silver'] }}
                    />
                    <span className="text-sm font-medium text-[#F7F2E8]">{m}</span>
                  </button>
                )
              })}
            </div>

            {hasGold && (
              <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
                <h3 className="font-heading text-2xl text-[#F7F2E8]">Gold Colour Options</h3>
                <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-lg">
                  {goldColorOptions.map(({ label, gradient, shadow }) => {
                    const on = goldColor === label
                    return (
                      <button
                        key={label}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setGoldColor(on ? '' : label)}
                        className={tile(on) + ' !min-h-[120px]'}
                      >
                        <span className={badge(on)} aria-hidden="true"><Check className="h-3 w-3" /></span>
                        <span
                          aria-hidden="true"
                          className="h-14 w-14 rounded-full border-2 border-white/20"
                          style={{ background: gradient, boxShadow: `0 6px 18px ${shadow}` }}
                        />
                        <span className="text-sm font-medium text-[#F7F2E8]">{label}</span>
                      </button>
                    )
                  })}
                </div>
                <p className="mt-6 text-sm text-mist-300">All gold options available in yellow, white, and rose gold</p>
              </div>
            )}
          </div>

          {/* STONES */}
          <div id="stones" className="scroll-mt-[136px]">
            <div className="mb-10 max-w-2xl">
              <h2 className="h-section">{showStones ? 'Stone Options' : 'Diamond & Stone Options'}</h2>
            </div>
            {showStones && (
              <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                {stoneOptions
                  .filter((s) => s.name !== 'None')
                  .map((s) => {
                    const Icon = s.icon
                    const on = stones.includes(s.name)
                    return (
                      <button
                        key={s.name}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setStones((prev) => (on ? prev.filter((x) => x !== s.name) : [...prev, s.name]))}
                        className={tile(on)}
                      >
                        <span className={badge(on)} aria-hidden="true"><Check className="h-3 w-3" /></span>
                        <Icon className={`h-9 w-9 ${s.color} drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]`} aria-hidden="true" />
                        <span className="text-sm font-medium text-[#F7F2E8]">{s.name}</span>
                      </button>
                    )
                  })}
              </div>
            )}
            <p className="max-w-3xl leading-relaxed text-mist-300">{stoneNote}</p>
          </div>
        </div>

        {/* DESIGN BRIEF (desktop) — browser only */}
        <aside className="hidden lg:col-span-4 lg:block" aria-label="Design brief">
          <div className="sticky top-[calc(var(--header-h)+80px)] min-h-[320px] rounded-3xl border border-gold/25 bg-ink-800/80 p-7 backdrop-blur">
            {mounted && (
              <BriefBody
                type={type}
                style={style}
                metal={metal}
                goldColor={goldColor}
                stones={stones}
                count={count}
                href={href}
                clear={clear}
              />
            )}
          </div>
        </aside>
      </div>

      {/* DESIGN BRIEF (mobile) — slim bar once something is picked */}
      {mounted && count > 0 && (
        <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
          <div className="flex items-center gap-3 rounded-full border border-gold/40 bg-ink/95 py-2 pl-5 pr-2 shadow-2xl backdrop-blur-xl">
            <span className="min-w-0 flex-1 truncate text-sm text-mist">
              {[style, metal, goldColor, ...stones].filter(Boolean).join(' · ')}
            </span>
            <button type="button" onClick={clear} aria-label="Clear choices" className="flex h-10 w-10 items-center justify-center rounded-full text-mist-400">
              <X className="h-4 w-4" />
            </button>
            <Link href={href} className="btn-gold !min-h-[44px] !px-5 !text-[12px]">
              Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}

function BriefBody({
  type,
  style,
  metal,
  goldColor,
  stones,
  count,
  href,
  clear,
}: {
  type: string
  style: string
  metal: string
  goldColor: string
  stones: string[]
  count: number
  href: string
  clear: () => void
}) {
  const noun = (typeConfig[type]?.title || 'Custom Piece').replace('Custom ', '')
  const rows: [string, string][] = [
    ['Piece', noun],
    ['Style', style],
    ['Metal', metal],
    ['Gold colour', goldColor],
    ['Stones', stones.join(', ')],
  ]
  return (
    <div>
      <p className="eyebrow text-gold">Your design brief</p>
      <p className="mt-3 text-sm leading-relaxed text-mist-300">
        {count === 0 ? 'Tap any style, metal or stone to start a brief. It carries straight into the inquiry form.' : 'Saved for your inquiry. You can change anything in the form.'}
      </p>
      <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="text-xs uppercase tracking-[0.16em] text-mist-400">{k}</dt>
            <dd className={`text-right text-sm ${v ? 'text-[#F7F2E8]' : 'text-mist-400/60'}`}>{v || '—'}</dd>
          </div>
        ))}
      </dl>
      <Link href={href} className="btn-gold mt-7 w-full">
        Continue with these choices <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      {count > 0 && (
        <button type="button" onClick={clear} className="mt-3 w-full text-center text-xs uppercase tracking-[0.16em] text-mist-400 hover:text-gold-light">
          Clear choices
        </button>
      )}
    </div>
  )
}
