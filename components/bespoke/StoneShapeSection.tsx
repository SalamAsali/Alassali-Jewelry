'use client'


type Shape = {
  name: string
  blurb: string
  keywords: string
}

const shapes: Shape[] = [
  { name: 'Round Brilliant', blurb: 'The most popular shape. 58 facets deliver maximum fire and sparkle, the benchmark for engagement rings and diamond studs.', keywords: 'round brilliant diamond Toronto' },
  { name: 'Princess', blurb: 'A modern square cut with sharp corners and brilliant facets. Second most popular for engagement rings.', keywords: 'princess cut diamond Toronto' },
  { name: 'Oval', blurb: 'Elongates the finger and looks larger per carat than a round. A top-trending shape for engagement rings.', keywords: 'oval diamond engagement ring Toronto' },
  { name: 'Emerald', blurb: 'A rectangular step-cut with clean lines: understated, elegant, and distinctly vintage Art Deco.', keywords: 'emerald cut diamond Toronto' },
  { name: 'Cushion', blurb: 'A square or rectangular cut with rounded corners. Warm, vintage, and timeless, often paired with halos.', keywords: 'cushion cut diamond Toronto' },
  { name: 'Pear', blurb: 'A teardrop shape that blends round brilliance with oval elongation. Flattering and distinctive.', keywords: 'pear shaped diamond Toronto' },
  { name: 'Marquise', blurb: 'A football-shaped cut with pointed ends. Makes fingers appear longer and stones look larger per carat.', keywords: 'marquise diamond Toronto' },
  { name: 'Radiant', blurb: 'A rectangular cut with cropped corners and brilliant faceting. Combines the shape of emerald with the fire of round.', keywords: 'radiant cut diamond Toronto' },
  { name: 'Asscher', blurb: 'A square step-cut with cropped corners. Deeper than emerald, with a hall-of-mirrors visual effect.', keywords: 'asscher cut diamond Toronto' },
  { name: 'Heart', blurb: 'The ultimate romantic shape. Best in 1.0ct+ sizes where the silhouette reads clearly.', keywords: 'heart shaped diamond Toronto' },
  { name: 'Trillion', blurb: 'A bold triangular cut, often used as side stones in three-stone rings or as striking solitaires.', keywords: 'trillion cut diamond Toronto' },
  { name: 'Baguette', blurb: 'A slim rectangular step-cut. Classic as side stones in three-stone and channel-set engagement rings.', keywords: 'baguette diamond Toronto' },
  { name: 'Other', blurb: 'Old mine, rose cut, hexagon, kite, shield, or fully custom shapes: bring us anything and we\'ll source or cut it.', keywords: 'custom diamond shape Toronto' },
]

/**
 * The outline of each cut, seen from above. Drawn in code to explain the
 * shape: these are diagrams, not pictures of stones.
 */
const outlines: Record<string, string[]> = {
  'Round Brilliant': ['M20 4a16 16 0 1 0 0 32a16 16 0 1 0 0-32Z', 'M20 11l6.4 2.6L29 20l-2.6 6.4L20 29l-6.4-2.6L11 20l2.6-6.4Z'],
  Princess: ['M5 5h30v30H5Z', 'M5 5l30 30M35 5L5 35', 'M13 13h14v14H13Z'],
  Oval: ['M20 3c7 0 11.5 7.6 11.5 17S27 37 20 37S8.5 29.400 8.500 20S13 3 20 3Z', 'M20 10c3.600 0 6 4.500 6 10s-2.400 10-6 10s-6-4.500-6-10s2.400-10 6-10Z'],
  Emerald: ['M12 3h16l5 5v24l-5 5H12l-5-5V8Z', 'M14 8h12l3 3v18l-3 3H14l-3-3V11Z', 'M16 13h8v14h-8Z'],
  Cushion: ['M12 4h16a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8V12a8 8 0 0 1 8-8Z', 'M14 12h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V14a2 2 0 0 1 2-2Z'],
  Pear: ['M20 3c6 7 11 14 11 21a11 11 0 0 1-22 0c0-7 5-14 11-21Z', 'M20 12c3 4 5.500 8 5.500 12a5.500 5.500 0 0 1-11 0c0-4 2.500-8 5.500-12Z'],
  Marquise: ['M20 2c8 8 10 13 10 18s-2 10-10 18c-8-8-10-13-10-18s2-10 10-18Z', 'M20 10c4 4 5 7 5 10s-1 6-5 10c-4-4-5-7-5-10s1-6 5-10Z'],
  Radiant: ['M12 4h16l5 5v22l-5 5H12l-5-5V9Z', 'M7 9l26 22M33 9L7 31', 'M15 12h10v16H15Z'],
  Asscher: ['M11 4h18l7 7v18l-7 7H11l-7-7V11Z', 'M13 9h14l4 4v14l-4 4H13l-4-4V13Z', 'M15 14h10l1 1v10l-1 1H15l-1-1V15Z'],
  Heart: ['M20 36C7 26 4 18 4 13a8 8 0 0 1 16-2a8 8 0 0 1 16 2c0 5-3 13-16 23Z', 'M20 28c-6-5-8-9-8-12M20 28c6-5 8-9 8-12'],
  Trillion: ['M20 4c5 8 11 18 16 28c-10 1.500-22 1.500-32 0C9 22 15 12 20 4Z', 'M20 13l8 14H12Z'],
  Baguette: ['M13 3h14v34H13Z', 'M16 7h8v26h-8Z'],
}

function ShapeMark({ name }: { name: string }) {
  const paths = outlines[name]
  return (
    <svg viewBox="0 0 40 40" width={40} height={40} fill="none" stroke="currentColor" strokeLinejoin="round" aria-hidden="true" className="pg-mark">
      {paths ? (
        paths.map((d, i) => <path key={d} d={d} strokeWidth={i === 0 ? 1.5 : 0.9} opacity={i === 0 ? 1 : 0.55} />)
      ) : (
        <path d="M20 4l14 8v16l-14 8l-14-8V12Z" strokeWidth={1.5} strokeDasharray="3 3" />
      )}
    </svg>
  )
}

export default function StoneShapeSection({
  heading = 'Diamond & Stone Shapes',
  blurbs,
}: {
  heading?: string
  /**
   * Per-page overrides keyed by shape name. Each bespoke page describes the same
   * shapes in terms of how they actually behave in that piece, so the section
   * doesn't read identically across every service page.
   */
  blurbs?: Record<string, string>
}) {
  return (
    <section className="pg-sec">
      <div className="wrap pg-split">
        <h2 className="pg-h2">{heading}</h2>
        <p className="pg-text pg-split__wide">
          Every diamond and gemstone shape we source and set. Each one has its own visual character, price per carat, and styling strengths.
        </p>
        <div className="pg-items pg-items--marked pg-split__wide">
          {shapes.map((shape) => (
            <article key={shape.name}>
              <ShapeMark name={shape.name} />
              <h3 className="pg-h3">{shape.name}</h3>
              <p>{blurbs?.[shape.name] ?? shape.blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
