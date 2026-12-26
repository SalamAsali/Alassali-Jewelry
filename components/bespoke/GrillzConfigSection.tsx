'use client'


const teethConfigs = [
  { name: 'Single Tooth', desc: 'One tooth, usually a canine or front tooth. The most accessible entry point, starting at $500 in plain 10K gold or $1,400 with VS diamond pavé.', keywords: 'single tooth grillz Toronto' },
  { name: 'Top 6', desc: 'Six top teeth (canine to canine). Our most popular set. Plain 10K from $2,000, diamond-set VS from $4,500, VVS from $6,500.', keywords: 'top 6 grillz Toronto' },
  { name: 'Bottom 6', desc: 'Six bottom teeth. Subtle from the front but striking when you smile. Plain 10K from $2,000, diamond-set VS from $4,500.', keywords: 'bottom 6 grillz Toronto' },
  { name: 'Top 8 / Bottom 8', desc: 'Extended 8-tooth coverage for a wider smile line. Plain 10K from $2,800, diamond-set VS from $6,000.', keywords: 'top 8 grillz Toronto' },
  { name: 'Full Set', desc: 'Top + bottom = 12 teeth. The statement piece. Plain 10K from $4,500, diamond-set VS from $9,500, full VVS from $14,000+.', keywords: 'full set grillz Toronto' },
  { name: 'Fangs', desc: 'Canine teeth only (pair). Bold, iconic, and budget-friendly. Plain 10K from $800, diamond-set from $1,400.', keywords: 'fangs grillz Toronto' },
  { name: 'Open-Face', desc: 'Outline-only grillz with no metal covering the tooth surface, so the enamel shows through the centre. Plain 10K starts at $1,400 per 4 teeth.', keywords: 'open face grillz Toronto' },
  { name: 'Honeycomb / Bar', desc: 'Geometric lattice designs set with diamonds. From $1,800 for bar top 6, from $5,500 diamond-set.', keywords: 'honeycomb grillz Toronto' },
  { name: 'Diamond Dust', desc: 'A textured finish with micro-set diamonds across the surface, for subtle sparkle rather than full pavé. Add $300-$600 to any configuration.', keywords: 'diamond dust grillz Toronto' },
]

const clarityLadder = [
  { name: 'No Diamonds', range: 'Plain gold', note: 'Polished or matte finish in 10K/14K/18K. Starting tier.', modifier: 'Base price' },
  { name: 'Cubic Zirconia', range: 'We do not use', note: 'We never substitute CZ for real diamonds. Every stone is genuine.', modifier: 'Not offered' },
  { name: 'SI (Slightly Included)', range: 'Entry diamond', note: 'Eye-clean from most angles. Great for dust finishes and micro-pavé. 10-15% premium over plain.', modifier: '+10–15%' },
  { name: 'VS (Very Slightly Included)', range: 'Mid-premium', note: 'Clean face-up, strong brilliance. Our most popular clarity tier for full pavé grillz.', modifier: '+30–40% over plain' },
  { name: 'VVS (Very Very Slightly Included)', range: 'Premium tier', note: 'Inclusions invisible without 10x magnification. Maximum fire, our top-requested "VVS grillz Toronto" tier.', modifier: '+60–80% over plain' },
  { name: 'Flawless (FL/IF)', range: 'Ultra-premium', note: 'No inclusions under 10x magnification, our rarest tier, available on request.', modifier: '+120%+ over plain' },
]

export default function GrillzConfigSection() {
  return (
    <>
      {/* TEETH CONFIGURATIONS */}
      <section className="pg-sec">
        <div className="wrap pg-split">
          <h2 className="pg-h2">Teeth Configurations</h2>
          <p className="pg-text pg-split__wide">
            Every configuration we make, with real starting prices. Mix configurations (e.g. top 6 + bottom fangs) on request.
          </p>
          <div className="pg-items pg-split__wide">
            {teethConfigs.map((c) => (
              <article key={c.name}>
                <h3 className="pg-h3">{c.name}</h3>
                <p>{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DIAMOND CLARITY LADDER */}
      <section className="pg-sec pg-rule">
        <div className="wrap pg-split">
          <h2 className="pg-h2">Diamond Clarity Ladder</h2>
          <p className="pg-text pg-split__wide">
            How diamond clarity affects your grillz price and look. We never use cubic zirconia or substitute materials. Every stone is real.
          </p>
          <table className="pg-table pg-split__wide">
            <thead>
              <tr>
                <th>Clarity Tier</th>
                <th>Price Range</th>
                <th>What You Get</th>
                <th>Modifier</th>
              </tr>
            </thead>
            <tbody>
              {clarityLadder.map((c) => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  <td data-label="Price Range">{c.range}</td>
                  <td data-label="What You Get">{c.note}</td>
                  <td data-label="Modifier">{c.modifier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
