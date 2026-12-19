import type React from 'react'
/**
 * Diamond & Stone Shapes — same shapes, headings and copy as before, each
 * drawn as a top-down line diagram of the cut instead of a generic icon.
 * Pure SVG, rendered on the server.
 */

type Shape = { name: string; blurb: string }

const shapes: Shape[] = [
  { name: 'Round Brilliant', blurb: 'The most popular shape. 58 facets deliver maximum fire and sparkle, the benchmark for engagement rings and diamond studs.' },
  { name: 'Princess', blurb: 'A modern square cut with sharp corners and brilliant facets. Second most popular for engagement rings.' },
  { name: 'Oval', blurb: 'Elongates the finger and looks larger per carat than a round. A top-trending shape for engagement rings.' },
  { name: 'Emerald', blurb: 'A rectangular step-cut with clean lines: understated, elegant, and distinctly vintage Art Deco.' },
  { name: 'Cushion', blurb: 'A square or rectangular cut with rounded corners. Warm, vintage, and timeless, often paired with halos.' },
  { name: 'Pear', blurb: 'A teardrop shape that blends round brilliance with oval elongation. Flattering and distinctive.' },
  { name: 'Marquise', blurb: 'A football-shaped cut with pointed ends. Makes fingers appear longer and stones look larger per carat.' },
  { name: 'Radiant', blurb: 'A rectangular cut with cropped corners and brilliant faceting. Combines the shape of emerald with the fire of round.' },
  { name: 'Asscher', blurb: 'A square step-cut with cropped corners. Deeper than emerald, with a hall-of-mirrors visual effect.' },
  { name: 'Heart', blurb: 'The ultimate romantic shape. Best in 1.0ct+ sizes where the silhouette reads clearly.' },
  { name: 'Trillion', blurb: 'A bold triangular cut, often used as side stones in three-stone rings or as striking solitaires.' },
  { name: 'Baguette', blurb: 'A slim rectangular step-cut. Classic as side stones in three-stone and channel-set engagement rings.' },
  { name: 'Other', blurb: 'Old mine, rose cut, hexagon, kite, shield, or fully custom shapes: bring us anything and we\'ll source or cut it.' },
]

const pt = (r: number, deg: number, cx = 50, cy = 50) => {
  const a = (deg * Math.PI) / 180
  return [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)] as const
}
const poly = (pts: readonly (readonly [number, number])[]) => pts.map((p) => p.join(',')).join(' ')

function Round() {
  const table = Array.from({ length: 8 }, (_, i) => pt(17, 22.5 + i * 45))
  const girdle = Array.from({ length: 16 }, (_, i) => pt(38, i * 22.5))
  return (
    <>
      <circle cx="50" cy="50" r="38" />
      <polygon points={poly(table)} />
      {table.map((t, i) => (
        <g key={i}>
          <line x1={t[0]} y1={t[1]} x2={girdle[(i * 2 + 1) % 16][0]} y2={girdle[(i * 2 + 1) % 16][1]} />
          <line x1={t[0]} y1={t[1]} x2={girdle[(i * 2 + 2) % 16][0]} y2={girdle[(i * 2 + 2) % 16][1]} opacity=".5" />
        </g>
      ))}
    </>
  )
}
function Princess() {
  return (
    <>
      <rect x="17" y="17" width="66" height="66" />
      <rect x="33" y="33" width="34" height="34" />
      <path d="M17 17 33 33M83 17 67 33M83 83 67 67M17 83 33 67M50 17v16M83 50H67M50 83V67M17 50h16" />
      <path d="M33 33 67 67M67 33 33 67" opacity=".45" />
    </>
  )
}
function Oval() {
  const inner = Array.from({ length: 8 }, (_, i) => pt(1, i * 45))
  return (
    <>
      <ellipse cx="50" cy="50" rx="27" ry="39" />
      <ellipse cx="50" cy="50" rx="12" ry="19" />
      {inner.map((p, i) => {
        const a = (i * 45 * Math.PI) / 180
        return (
          <line key={i} x1={50 + 12 * Math.cos(a)} y1={50 + 19 * Math.sin(a)} x2={50 + 27 * Math.cos(a)} y2={50 + 39 * Math.sin(a)} />
        )
      })}
    </>
  )
}
const stepRect = (x: number, y: number, w: number, h: number, c: number) =>
  `M${x + c} ${y}H${x + w - c}L${x + w} ${y + c}V${y + h - c}L${x + w - c} ${y + h}H${x + c}L${x} ${y + h - c}V${y + c}Z`
function Emerald() {
  return (
    <>
      <path d={stepRect(25, 12, 50, 76, 10)} />
      <path d={stepRect(32, 21, 36, 58, 7)} opacity=".75" />
      <path d={stepRect(39, 30, 22, 40, 4)} opacity=".55" />
      <path d="M25 22 39 34M75 22 61 34M75 78 61 66M25 78 39 66" opacity=".55" />
    </>
  )
}
function Cushion() {
  return (
    <>
      <rect x="17" y="17" width="66" height="66" rx="18" />
      <rect x="33" y="33" width="34" height="34" rx="8" />
      <path d="M24 24 36 36M76 24 64 36M76 76 64 64M24 76 36 64M50 17v16M83 50H67M50 83V67M17 50h16" opacity=".7" />
    </>
  )
}
function Pear() {
  return (
    <>
      <path d="M50 11C63 28 79 47 78 64c-1 16-13 26-28 26S23 80 22 64C21 47 37 28 50 11Z" />
      <path d="M50 33c6 9 13 19 13 29 0 9-6 15-13 15s-13-6-13-15c0-10 7-20 13-29Z" opacity=".7" />
      <path d="M50 11v22M50 77v13M22 64h15M63 64h15M30 38l11 12M70 38 59 50" opacity=".55" />
    </>
  )
}
function Marquise() {
  return (
    <>
      <path d="M50 9c19 17 25 33 25 41s-6 24-25 41C31 74 25 58 25 50S31 26 50 9Z" />
      <path d="M50 30c8 8 11 15 11 20s-3 12-11 20c-8-8-11-15-11-20s3-12 11-20Z" opacity=".7" />
      <path d="M50 9v21M50 70v21M25 50h14M61 50h14" opacity=".55" />
    </>
  )
}
function Radiant() {
  return (
    <>
      <path d={stepRect(23, 14, 54, 72, 9)} />
      <path d={stepRect(36, 30, 28, 40, 5)} opacity=".7" />
      <path d="M23 23 41 35M77 23 59 35M77 77 59 65M23 77 41 65M50 14v16M50 86V70M23 50h13M77 50H64M36 30 64 70M64 30 36 70" opacity=".5" />
    </>
  )
}
function Asscher() {
  return (
    <>
      <path d={stepRect(17, 17, 66, 66, 15)} />
      <path d={stepRect(26, 26, 48, 48, 11)} opacity=".75" />
      <path d={stepRect(36, 36, 28, 28, 6)} opacity=".55" />
      <path d="M17 32 36 42M32 17l10 19M68 17 58 36M83 32 64 42M83 68 64 58M68 83 58 64M32 83l10-19M17 68l19-10" opacity=".45" />
    </>
  )
}
function Heart() {
  return (
    <>
      <path d="M50 85C22 66 13 47 20 32c7-15 24-16 30-3 6-13 23-12 30 3 7 15-2 34-30 53Z" />
      <path d="M50 70C36 60 31 50 34 42c3-8 12-8 16-1 4-7 13-7 16 1 3 8-2 18-16 28Z" opacity=".7" />
      <path d="M50 29v12M50 70v15M20 32l14 10M80 32 66 42" opacity=".5" />
    </>
  )
}
function Trillion() {
  return (
    <>
      <path d="M50 12Q68 44 86 80Q50 73 14 80Q32 44 50 12Z" />
      <path d="M50 36Q58 52 66 67Q50 64 34 67Q42 52 50 36Z" opacity=".7" />
      <path d="M50 12v24M86 80 66 67M14 80l20-13" opacity=".55" />
    </>
  )
}
function Baguette() {
  return (
    <>
      <rect x="35" y="11" width="30" height="78" />
      <rect x="42" y="22" width="16" height="56" opacity=".7" />
      <path d="M35 11 42 22M65 11 58 22M65 89 58 78M35 89 42 78" opacity=".55" />
    </>
  )
}
function Other() {
  const hex = Array.from({ length: 6 }, (_, i) => pt(37, 30 + i * 60))
  const inner = Array.from({ length: 6 }, (_, i) => pt(18, 30 + i * 60))
  return (
    <>
      <polygon points={poly(hex)} />
      <polygon points={poly(inner)} opacity=".7" />
      {hex.map((h, i) => (
        <line key={i} x1={h[0]} y1={h[1]} x2={inner[i][0]} y2={inner[i][1]} opacity=".5" />
      ))}
      <circle cx="50" cy="50" r="3" fill="currentColor" stroke="none" opacity=".55" />
    </>
  )
}

const drawings: Record<string, () => React.JSX.Element> = {
  'Round Brilliant': Round,
  Princess,
  Oval,
  Emerald,
  Cushion,
  Pear,
  Marquise,
  Radiant,
  Asscher,
  Heart,
  Trillion,
  Baguette,
  Other,
}

export function ShapeDrawing({ name, className = '' }: { name: string; className?: string }) {
  const D = drawings[name] ?? Other
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" aria-hidden="true" className={className}>
      <D />
    </svg>
  )
}

export default function ShapeGallery({
  heading = 'Diamond & Stone Shapes',
  blurbs,
  id,
}: {
  heading?: string
  blurbs?: Record<string, string>
  id?: string
}) {
  return (
    <section id={id} className="surface-paper scroll-mt-[136px] py-20 sm:py-28">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <h2 className="h-section text-umber lg:col-span-6">{heading}</h2>
          <p className="lede text-umber-600 lg:col-span-6">
            Every diamond and gemstone shape we source and set. Each one has its own visual character, price per carat, and styling strengths.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shapes.map((shape) => (
            <article
              key={shape.name}
              className="reveal group flex gap-5 rounded-3xl border border-paper-300 bg-paper-50 p-5 transition-all duration-500 ease-jewel hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-[0_24px_50px_-35px_rgba(27,24,21,0.45)] sm:p-6"
            >
              <span className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl bg-ink text-gold-light">
                <span aria-hidden="true" className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_25%,rgba(226,198,141,0.35),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <ShapeDrawing name={shape.name} className="relative h-12 w-12 transition-transform duration-700 ease-jewel group-hover:rotate-[8deg] group-hover:scale-110" />
              </span>
              <div className="min-w-0">
                <h3 className="font-heading text-xl leading-tight text-umber">{shape.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-umber-600">{blurbs?.[shape.name] ?? shape.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
