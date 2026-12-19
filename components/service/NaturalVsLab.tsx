import { Leaf, FlaskConical, Check } from 'lucide-react'

type Row = { attribute: string; natural: string; lab: string; naturalWin?: boolean; labWin?: boolean }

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

/**
 * Natural vs Lab-Grown Diamonds — same copy and table. Rendered as a real
 * <table> (good for screen readers and AI answers) that fits a phone without
 * sideways scrolling: three narrow columns, the attribute column pinned.
 */
export default function NaturalVsLab({ id }: { id?: string }) {
  return (
    <section id={id} className="surface-ink grain relative scroll-mt-[136px] overflow-hidden py-20 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="h-section">Natural vs Lab-Grown Diamonds</h2>
          <p className="lede mt-5 text-mist-300">
            Natural and lab-grown diamonds share the same carbon structure, brilliance, and hardness. The difference comes down to origin, price, and what matters most to you, and here&rsquo;s a side-by-side comparison.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-2">
          <div className="card-ink relative overflow-hidden p-7">
            <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-400/10 blur-2xl" />
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15">
                <Leaf className="h-5 w-5 text-emerald-300" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-2xl text-[#F7F2E8]">Natural Diamond</h3>
            </div>
            <p className="text-[0.95rem] leading-relaxed text-mist-300">
              Mined from the earth and formed over billions of years. Holds long-term resale value, ideal for heirloom engagement rings, and carries the sentiment of rarity.
            </p>
          </div>
          <div className="card-ink relative overflow-hidden p-7">
            <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-400/10 blur-2xl" />
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-400/40 bg-sky-500/15">
                <FlaskConical className="h-5 w-5 text-sky-300" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-2xl text-[#F7F2E8]">Lab-Grown Diamond</h3>
            </div>
            <p className="text-[0.95rem] leading-relaxed text-mist-300">
              Grown under high pressure and temperature in weeks. Chemically identical to natural, with zero mining impact. Ideal when you want bigger carat size for the same budget.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-5xl overflow-hidden rounded-3xl border border-white/10">
          <table className="w-full table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[30%] sm:w-[28%]" />
              <col />
              <col />
            </colgroup>
            <thead className="bg-white/[0.04]">
              <tr>
                <th scope="col" className="p-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-mist-400 sm:p-4">Attribute</th>
                <th scope="col" className="p-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300/90 sm:p-4">Natural</th>
                <th scope="col" className="p-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300/90 sm:p-4">Lab-Grown</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {rows.map((row) => (
                <tr key={row.attribute} className="align-top transition-colors hover:bg-white/[0.03]">
                  <th scope="row" className="p-3 text-[13px] font-medium leading-snug text-[#F7F2E8] sm:p-4 sm:text-sm">{row.attribute}</th>
                  <td className={`p-3 text-[13px] leading-snug sm:p-4 sm:text-sm ${row.naturalWin ? 'text-emerald-200' : 'text-mist-300'}`}>
                    {row.naturalWin ? <Check className="mr-1 inline h-3.5 w-3.5 -translate-y-px text-emerald-300" aria-hidden="true" /> : null}
                    {row.natural}
                  </td>
                  <td className={`p-3 text-[13px] leading-snug sm:p-4 sm:text-sm ${row.labWin ? 'text-sky-200' : 'text-mist-300'}`}>
                    {row.labWin ? <Check className="mr-1 inline h-3.5 w-3.5 -translate-y-px text-sky-300" aria-hidden="true" /> : null}
                    {row.lab}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
