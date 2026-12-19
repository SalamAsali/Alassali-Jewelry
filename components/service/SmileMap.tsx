/**
 * Front-view diagram of the upper and lower front teeth (8 each). Covered
 * teeth are drawn in gold with the finish of the configuration. Decorative:
 * the configuration text next to it carries the meaning.
 */

export type Finish = 'solid' | 'open' | 'lattice' | 'dust'
export type Coverage = { upper: number[]; lower: number[]; finish: Finish }

export const COVERAGE: Record<string, Coverage> = {
  'Single Tooth': { upper: [6], lower: [], finish: 'solid' },
  'Top 6': { upper: [1, 2, 3, 4, 5, 6], lower: [], finish: 'solid' },
  'Bottom 6': { upper: [], lower: [1, 2, 3, 4, 5, 6], finish: 'solid' },
  'Top 8 / Bottom 8': { upper: [0, 1, 2, 3, 4, 5, 6, 7], lower: [0, 1, 2, 3, 4, 5, 6, 7], finish: 'solid' },
  'Full Set': { upper: [1, 2, 3, 4, 5, 6], lower: [1, 2, 3, 4, 5, 6], finish: 'solid' },
  Fangs: { upper: [1, 6], lower: [], finish: 'solid' },
  'Open-Face': { upper: [2, 3, 4, 5], lower: [], finish: 'open' },
  'Honeycomb / Bar': { upper: [1, 2, 3, 4, 5, 6], lower: [], finish: 'lattice' },
  'Diamond Dust': { upper: [1, 2, 3, 4, 5, 6], lower: [], finish: 'dust' },
}

// premolar, canine, lateral, central | central, lateral, canine, premolar
const UPPER = [
  { w: 30, h: 50, dy: 15, tip: 'round' },
  { w: 31, h: 62, dy: 7, tip: 'point' },
  { w: 29, h: 55, dy: 2, tip: 'round' },
  { w: 37, h: 63, dy: 0, tip: 'flat' },
  { w: 37, h: 63, dy: 0, tip: 'flat' },
  { w: 29, h: 55, dy: 2, tip: 'round' },
  { w: 31, h: 62, dy: 7, tip: 'point' },
  { w: 30, h: 50, dy: 15, tip: 'round' },
] as const
const LOWER = [
  { w: 27, h: 44, dy: 13, tip: 'round' },
  { w: 27, h: 52, dy: 6, tip: 'point' },
  { w: 24, h: 48, dy: 2, tip: 'flat' },
  { w: 23, h: 47, dy: 0, tip: 'flat' },
  { w: 23, h: 47, dy: 0, tip: 'flat' },
  { w: 24, h: 48, dy: 2, tip: 'flat' },
  { w: 27, h: 52, dy: 6, tip: 'point' },
  { w: 27, h: 44, dy: 13, tip: 'round' },
] as const

function toothPath(x: number, y: number, w: number, h: number, tip: string, down: boolean) {
  // Upper teeth hang from the gum line (y) downwards; lower teeth stand up.
  const r = Math.min(9, w / 3)
  const s = down ? 1 : -1
  const end = y + s * h
  if (tip === 'point') {
    return `M${x} ${y}H${x + w}V${end - s * r * 1.6}Q${x + w} ${end - s * r * 0.6} ${x + w / 2} ${end + s * 2}Q${x} ${end - s * r * 0.6} ${x} ${end - s * r * 1.6}Z`
  }
  if (tip === 'flat') {
    const rr = r * 0.6
    return `M${x} ${y}H${x + w}V${end - s * rr}Q${x + w} ${end} ${x + w - rr} ${end}H${x + rr}Q${x} ${end} ${x} ${end - s * rr}Z`
  }
  return `M${x} ${y}H${x + w}V${end - s * r}Q${x + w} ${end} ${x + w - r} ${end}H${x + r}Q${x} ${end} ${x} ${end - s * r}Z`
}

export default function SmileMap({ name, className = '', idSuffix = '' }: { name: string; className?: string; idSuffix?: string }) {
  const cov = COVERAGE[name] ?? COVERAGE['Top 6']
  const gap = 3
  const totalU = UPPER.reduce((a, t) => a + t.w, 0) + gap * 7
  const totalL = LOWER.reduce((a, t) => a + t.w, 0) + gap * 7
  const W = 320
  let ux = (W - totalU) / 2
  let lx = (W - totalL) / 2
  const g = `g${idSuffix}`
  const fill = (on: boolean) => {
    if (!on) return '#EFE7D8'
    if (cov.finish === 'open') return '#EFE7D8'
    if (cov.finish === 'lattice') return `url(#lat${g})`
    if (cov.finish === 'dust') return `url(#dust${g})`
    return `url(#gold${g})`
  }
  const stroke = (on: boolean) => (on ? '#F1D99A' : 'rgba(255,255,255,0.18)')
  const sw = (on: boolean) => (on && cov.finish === 'open' ? 4.5 : on ? 1.4 : 1)

  return (
    <svg viewBox="0 0 320 210" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`gold${g}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E2A6" />
          <stop offset=".45" stopColor="#D9B15E" />
          <stop offset="1" stopColor="#9C7531" />
        </linearGradient>
        <pattern id={`lat${g}`} width="10" height="9" patternUnits="userSpaceOnUse">
          <rect width="10" height="9" fill={`url(#gold${g})`} />
          <path d="M0 4.5 2.5 0h5L10 4.5 7.5 9h-5Z" fill="none" stroke="#7A5A22" strokeWidth=".8" />
        </pattern>
        <pattern id={`dust${g}`} width="7" height="7" patternUnits="userSpaceOnUse">
          <rect width="7" height="7" fill="#D9B15E" />
          <circle cx="2" cy="2" r=".9" fill="#fff" />
          <circle cx="5.5" cy="5" r=".7" fill="#fff" opacity=".8" />
        </pattern>
      </defs>
      {/* gum lines */}
      <path d="M14 34 Q160 4 306 34" fill="none" stroke="rgba(226,198,141,0.25)" strokeWidth="1" />
      <path d="M30 186 Q160 210 290 186" fill="none" stroke="rgba(226,198,141,0.25)" strokeWidth="1" />
      {UPPER.map((t, i) => {
        const on = cov.upper.includes(i)
        const d = toothPath(ux, 24 + t.dy, t.w, t.h, t.tip, true)
        ux += t.w + gap
        return <path key={`u${i}`} d={d} fill={fill(on)} stroke={stroke(on)} strokeWidth={sw(on)} className="transition-all duration-500" />
      })}
      {LOWER.map((t, i) => {
        const on = cov.lower.includes(i)
        const d = toothPath(lx, 190 - t.dy, t.w, t.h, t.tip, false)
        lx += t.w + gap
        return <path key={`l${i}`} d={d} fill={fill(on)} stroke={stroke(on)} strokeWidth={sw(on)} className="transition-all duration-500" />
      })}
    </svg>
  )
}
