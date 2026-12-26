'use client'


type Row = {
  attribute: string
  natural: string
  lab: string
  naturalWin?: boolean
  labWin?: boolean
}

const rows: Row[] = [
  { attribute: 'Physical properties', natural: 'Identical (same carbon lattice)', lab: 'Identical (same carbon lattice)' },
  { attribute: 'Brilliance / fire', natural: 'Identical', lab: 'Identical' },
  { attribute: 'Hardness (Mohs 10)', natural: 'Identical', lab: 'Identical' },
  { attribute: 'Certification', natural: 'GIA (standard)', lab: 'IGI or GCAL (standard)' },
  { attribute: 'Price per carat', natural: 'Higher (~2.5–3× lab)', lab: 'Lower (40–60% of natural)', labWin: true },
  { attribute: 'Resale / long-term value', natural: 'Holds value better over decades', lab: 'Limited secondary market', naturalWin: true },
  { attribute: 'Ethical sourcing', natural: 'Conflict-free (Kimberley + SCS)', lab: 'Zero mining impact', labWin: true },
  { attribute: 'Carat size per budget', natural: 'Smaller for the same $', lab: 'Up to 2× larger for the same $', labWin: true },
  { attribute: 'Inclusions / character', natural: 'Often unique (some love it)', lab: 'Typically very clean', naturalWin: true },
  { attribute: 'Heirloom / sentiment', natural: 'Formed over billions of years', lab: 'Grown in weeks under pressure', naturalWin: true },
  { attribute: 'Best for', natural: 'Engagement rings, heirloom pieces', lab: 'Larger carat sizes, tennis, studs, anniversary pieces' },
]

export default function NaturalVsLabSection() {
  return (
    <section className="pg-sec pg-rule">
      <div className="wrap pg-split">
        <h2 className="pg-h2">Natural vs Lab-Grown Diamonds</h2>
        <p className="pg-text pg-split__wide">
          Natural and lab-grown diamonds share the same carbon structure, brilliance, and hardness. The difference comes down to origin, price, and what matters most to you, and here&rsquo;s a side-by-side comparison.
        </p>
        <div className="pg-items pg-items--2 pg-split__wide">
          <div>
            <h3 className="pg-h3">Natural Diamond</h3>
            <p>
              Mined from the earth and formed over billions of years. Holds long-term resale value, ideal for heirloom engagement rings, and carries the sentiment of rarity.
            </p>
          </div>
          <div>
            <h3 className="pg-h3">Lab-Grown Diamond</h3>
            <p>
              Grown under high pressure and temperature in weeks. Chemically identical to natural, with zero mining impact. Ideal when you want bigger carat size for the same budget.
            </p>
          </div>
        </div>
        <table className="pg-table pg-split__wide">
          <thead>
            <tr>
              <th>Attribute</th>
              <th>Natural</th>
              <th>Lab-Grown</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.attribute}>
                <td>{row.attribute}</td>
                <td data-label="Natural" data-win={row.naturalWin ? 'true' : undefined}>
                  {row.natural}
                </td>
                <td data-label="Lab-Grown" data-win={row.labWin ? 'true' : undefined}>
                  {row.lab}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
