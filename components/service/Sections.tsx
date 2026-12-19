import Link from 'next/link'
import {
  Diamond, DollarSign, Ruler, Video, Truck, Calendar, ArrowRight, MapPin, Star,
  Scroll, Type, Camera, HeartCrack, Sparkles, Pen, Paintbrush,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { budgetOptions, timelineOptions } from '@/lib/bespoke/config'
import SanityPicture from '@/components/kit/SanityPicture'
import type { WorkPhoto } from '@/lib/work'
import type { City } from '@/lib/locations'

/* ------------------------------------------------------------------ */
/* Diamond Clarity Ladder (grillz)                                     */
/* ------------------------------------------------------------------ */

const clarityLadder = [
  { name: 'No Diamonds', range: 'Plain gold', note: 'Polished or matte finish in 10K/14K/18K. Starting tier.', modifier: 'Base price', level: 0 },
  { name: 'Cubic Zirconia', range: 'We do not use', note: 'We never substitute CZ for real diamonds. Every stone is genuine.', modifier: 'Not offered', level: -1 },
  { name: 'SI (Slightly Included)', range: 'Entry diamond', note: 'Eye-clean from most angles. Great for dust finishes and micro-pavé. 10-15% premium over plain.', modifier: '+10–15%', level: 2 },
  { name: 'VS (Very Slightly Included)', range: 'Mid-premium', note: 'Clean face-up, strong brilliance. Our most popular clarity tier for full pavé grillz.', modifier: '+30–40% over plain', level: 3 },
  { name: 'VVS (Very Very Slightly Included)', range: 'Premium tier', note: 'Inclusions invisible without 10x magnification. Maximum fire, our top-requested "VVS grillz Toronto" tier.', modifier: '+60–80% over plain', level: 4 },
  { name: 'Flawless (FL/IF)', range: 'Ultra-premium', note: 'No inclusions under 10x magnification, our rarest tier, available on request.', modifier: '+120%+ over plain', level: 5 },
]

export function ClarityLadder() {
  return (
    <section className="surface-paper py-20 sm:py-28">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <h2 className="h-section text-umber lg:col-span-6">Diamond Clarity Ladder</h2>
          <p className="lede text-umber-600 lg:col-span-6">
            How diamond clarity affects your grillz price and look. We never use cubic zirconia or substitute materials. Every stone is real.
          </p>
        </div>
        <div className="mt-12 overflow-hidden rounded-3xl border border-paper-300 bg-paper-50">
          <table className="w-full border-collapse text-left">
            <thead className="hidden bg-paper-200 md:table-header-group">
              <tr>
                {['Clarity Tier', 'Price Range', 'What You Get', 'Modifier'].map((h) => (
                  <th key={h} scope="col" className="p-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-paper-300">
              {clarityLadder.map((c) => (
                <tr key={c.name} className={`grid grid-cols-2 gap-x-4 gap-y-1 p-5 md:table-row md:p-0 ${c.level < 0 ? 'bg-paper-200/60' : ''}`}>
                  <th scope="row" className="col-span-2 font-medium text-umber md:p-4 md:align-top">
                    <span className="flex items-center gap-2.5">
                      <span className="flex gap-0.5" aria-hidden="true">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Diamond
                            key={i}
                            className={`h-3 w-3 ${c.level < 0 ? 'text-umber-500/30' : i < c.level ? 'fill-gold/60 text-gold-deep' : 'text-paper-400'}`}
                          />
                        ))}
                      </span>
                      <span className={c.level < 0 ? 'line-through decoration-umber-500/50' : ''}>{c.name}</span>
                    </span>
                  </th>
                  <td className="text-sm text-umber-600 md:p-4 md:align-top">{c.range}</td>
                  <td className="text-right text-sm font-semibold text-gold-ink md:hidden">{c.modifier}</td>
                  <td className="col-span-2 text-[13px] leading-relaxed text-umber-600 md:p-4 md:align-top">{c.note}</td>
                  <td className="hidden whitespace-nowrap text-sm font-semibold text-gold-ink md:table-cell md:p-4 md:align-top">{c.modifier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Pendants: every style                                               */
/* ------------------------------------------------------------------ */

const subTypes: { name: string; icon: LucideIcon; desc: string; examples: string[] }[] = [
  { name: 'Arabic Calligraphy Pendants', icon: Scroll, desc: 'Custom Arabic name pendants, phrases, and verses hand-crafted in Thuluth, Naskh, Diwani, or modern calligraphic fonts, with every piece carefully proofread before CAD rendering. Our master jeweler specializes in translating Arabic calligraphy into flowing gold and platinum pieces.', examples: ['Arabic name pendants', 'Mashallah pendants', 'Inshallah pendants', 'Custom Arabic quotes', 'Bismillah pendants'] },
  { name: 'Islamic Religious Pendants', icon: Star, desc: 'Handcrafted Allah pendants, Ayat al-Kursi pendants, and Bismillah pendants, available in traditional calligraphy or contemporary interpretations. Diamond-set and plain gold options in 10K, 14K, and 18K.', examples: ['Allah pendants', 'Ayat al-Kursi pendants', 'Bismillah pendants', '99 Names of Allah', 'Kaaba pendants', 'Arabic prayer pendants'] },
  { name: 'Bubble Letter Pendants', icon: Type, desc: 'Our signature bubble-letter name pendants, made with any font, size, or word you want. Available plain polished or fully iced out with diamond pavé. Up to 6 letters standard, with longer names on request.', examples: ['Name bubble letters', 'Script bubble letters', 'Old English letters', 'Gothic letters', 'Diamond-set bubble letters'] },
  { name: 'Photo Pendants', icon: Camera, desc: 'Custom photo pendants in two styles: laser-engraved portraits on solid gold, or dome-set photos behind crystal with optional diamond halos. Perfect for memorial pieces, loved ones, and commemorative portraits.', examples: ['Laser-engraved photo pendants', 'Crystal dome photo pendants', 'Diamond halo photo pendants', 'Memorial photo pendants', 'Family portrait pendants'] },
  { name: 'Memorial & Cremation Pendants', icon: HeartCrack, desc: 'Thoughtfully crafted memorial pendants incorporating fingerprints, handwriting, silhouettes, or small keepsakes. Cremation-ash memorial pendants can be arranged with advance consultation.', examples: ['Fingerprint pendants', 'Handwriting pendants', 'Silhouette pendants', 'Cremation ash pendants', 'Keepsake pendants'] },
  { name: 'Religious Symbol Pendants', icon: Sparkles, desc: 'Custom religious symbol pendants across traditions, from crosses and hamsas to Stars of David, Om symbols, ankhs, and zodiacs, each crafted in your preferred style, size, and stone configuration.', examples: ['Cross pendants', 'Hamsa pendants', 'Star of David pendants', 'Om pendants', 'Ankh pendants', 'Zodiac pendants', 'Evil eye pendants'] },
  { name: 'Initial & Monogram Pendants', icon: Pen, desc: 'Single letter, double letter, and full monogram pendants in script, block, cursive, Old English, or custom fonts. Plain gold or fully diamond-set.', examples: ['Single letter pendants', 'Cursive initial pendants', 'Diamond initial pendants', 'Monogram pendants', 'Old English initials'] },
  { name: 'Logo & Brand Pendants', icon: Paintbrush, desc: 'From a logo file to a finished 3D pendant. We translate brand logos, team crests, company marks, and custom artwork into solid gold, platinum, or silver pendants. Full CAD approval before crafting.', examples: ['Custom logo pendants', 'Team crest pendants', 'Company pendants', 'Brand pendants', 'Organization pendants'] },
]

/** Geometric eight-point star border: an abstract nod to Islamic pattern, no lettering. */
function StarPattern({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth=".8">
      <path d="M60 6 75 45 114 60 75 75 60 114 45 75 6 60 45 45Z" />
      <path d="M60 6 75 45 114 60 75 75 60 114 45 75 6 60 45 45Z" transform="rotate(45 60 60)" />
      <circle cx="60" cy="60" r="18" />
    </svg>
  )
}

export function PendantStyles({ city, id }: { city: City; id?: string }) {
  return (
    <section id={id} className="surface-paper-2 scroll-mt-[36px] py-20 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="h-section text-umber">Every Pendant Style We Craft</h2>
          <p className="lede mt-5 text-umber-600">
            {city === 'oakville'
              ? 'From Arabic calligraphy and religious symbols to bubble letters, photo pendants, and custom logos, here’s every style of pendant we craft for our Oakville clients.'
              : 'From Arabic calligraphy and religious symbols to bubble letters, photo pendants, and custom logos, here’s every style of pendant we’ve perfected at our Toronto studio.'}
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {subTypes.map((sub, i) => {
            const Icon = sub.icon
            const featured = i === 0
            return (
              <article
                key={sub.name}
                className={`reveal relative overflow-hidden rounded-3xl border p-7 transition-all duration-500 ease-jewel hover:-translate-y-0.5 ${
                  featured ? 'border-gold/40 bg-ink text-mist md:col-span-2 md:p-10' : 'border-paper-300 bg-paper-50 hover:border-gold/40'
                }`}
              >
                {featured && <StarPattern className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-gold/20" />}
                <div className="relative mb-4 flex items-center gap-3">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-full ${featured ? 'bg-gold/15 text-gold-light ring-1 ring-gold/40' : 'bg-ink text-gold-light'}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className={`font-heading text-2xl ${featured ? 'text-[#F7F2E8] md:text-3xl' : 'text-umber'}`}>{sub.name}</h3>
                </div>
                <p className={`relative text-[0.95rem] leading-relaxed ${featured ? 'max-w-3xl text-mist-300' : 'text-umber-600'}`}>{sub.desc}</p>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {sub.examples.map((ex) => (
                    <li
                      key={ex}
                      className={`rounded-full border px-3 py-1 text-xs ${featured ? 'border-gold/30 text-gold-light' : 'border-paper-300 bg-paper text-umber-700'}`}
                    >
                      {ex}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="reveal relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-[32px] border border-gold/30 bg-ink p-8 text-center sm:p-12">
          <StarPattern className="pointer-events-none absolute -left-12 -bottom-12 h-56 w-56 text-gold/15" />
          <Scroll className="relative mx-auto mb-5 h-10 w-10 text-gold-light" aria-hidden="true" />
          <h3 className="relative font-heading text-3xl text-[#F7F2E8] sm:text-4xl">Arabic Calligraphy Is Our Specialty</h3>
          <p className="relative mx-auto mt-5 max-w-2xl leading-relaxed text-mist-300">
            Al-Asali Jewelry is one of the few custom jewelers in Toronto with deep expertise in Arabic calligraphy pendants. Master jeweler Mohammad Al-Asali personally reviews and hand-shapes every Arabic piece, down to the letter forms and proportions, to make sure sacred text is rendered faithfully. Whether you want your name in script, an Ayat al-Kursi pendant, or a full verse for a loved one, we craft it with the care the language deserves.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Investment Guide (budget tiers)                                     */
/* ------------------------------------------------------------------ */

export function PriceGuide({ budgetGuide, id }: { budgetGuide: string; id?: string }) {
  return (
    <section id={id} className="surface-paper scroll-mt-[36px] py-20 sm:py-28">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="h-section text-umber">Investment Guide</h2>
            <p className="lede mt-6 text-umber-600">{budgetGuide}</p>
          </div>
          <ol className="lg:col-span-7">
            {budgetOptions.map(({ label, tier }, i) => (
              <li key={label} className="reveal group flex items-center gap-5 border-b border-paper-300 py-4 first:border-t">
                <span className="w-24 shrink-0 sm:w-28" aria-hidden="true">
                  <span className="flex gap-0.5">
                    {Array.from({ length: tier }).map((_, j) => (
                      <DollarSign key={j} className="h-4 w-4 text-gold-deep" />
                    ))}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block h-2 overflow-hidden rounded-full bg-paper-200">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-gold-pale via-gold to-gold-deep transition-all duration-700 group-hover:brightness-110"
                      style={{ width: `${20 + i * 20}%` }}
                    />
                  </span>
                </span>
                <span className="w-36 shrink-0 text-right font-heading text-xl text-umber sm:w-44 sm:text-2xl">{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Timeline & Process                                                  */
/* ------------------------------------------------------------------ */

export function TimelineSection({ processNote, differentiator, id }: { processNote: string; differentiator?: string; id?: string }) {
  return (
    <section id={id} className="surface-ink grain relative scroll-mt-[36px] overflow-hidden py-20 sm:py-28">
      <div className="wrap">
        <h2 className="h-section text-center">Timeline &amp; Process</h2>
        <ol className="relative mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-[38px] hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
          {timelineOptions.map(({ label, icon: TIcon, desc }) => (
            <li key={label} className="relative flex flex-col items-center rounded-3xl border border-white/10 bg-ink-800/80 px-3 pb-5 pt-6 text-center">
              <span className="relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-ink text-gold-light">
                <TIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-[#F7F2E8]">{label}</span>
              <span className="mt-1 text-xs text-mist-400">{desc}</span>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-12 max-w-3xl space-y-6 text-center">
          <p className="lede text-mist-300">{processNote}</p>
          {differentiator && (
            <p className="border-l-0 font-accent text-[1.35rem] italic leading-snug text-gold-light sm:text-2xl">{differentiator}</p>
          )}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Sizing                                                              */
/* ------------------------------------------------------------------ */

export function SizingNote({ label }: { label: string }) {
  return (
    <section className="surface-ink pb-20 sm:pb-24">
      <div className="wrap">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-3xl border border-gold/30 bg-gradient-to-br from-ink-700 to-ink-800 p-7 text-center sm:flex-row sm:text-left">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold-light">
            <Ruler className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-heading text-2xl text-[#F7F2E8]">{label}</h3>
            <p className="mt-1 text-sm leading-relaxed text-mist-300">
              Not sure of your {label.toLowerCase().replace(' *', '').replace(' (optional)', '')}? We&apos;ll help determine the perfect fit during your free consultation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* How We Work Together (location cards)                               */
/* ------------------------------------------------------------------ */

const COPY: Record<City, { intro: string; delivery: string; apptHeading: string; appt: string }> = {
  toronto: {
    intro: 'A Toronto-based custom studio serving clients across the GTA by appointment. Most of the process happens virtually, with secure insured delivery when your piece is ready, plus in-person meetings in Toronto whenever you’d like one.',
    delivery: 'Finished pieces are delivered fully insured to your door anywhere in Toronto and the Greater Toronto area. No pickup required.',
    apptHeading: 'By appointment in Toronto',
    appt: 'Prefer to meet face-to-face? We arrange private in-person appointments in Toronto at a time and location that works for you.',
  },
  oakville: {
    intro: 'A custom studio working with Oakville clients by appointment or entirely online. Most of the process happens virtually, with secure insured delivery once your piece is ready. If you’d rather meet in person, we’re happy to set that up at our Oakville studio too.',
    delivery: 'Finished pieces are delivered fully insured to your door anywhere in Oakville and the rest of the Greater Toronto Area. No pickup required.',
    apptHeading: 'By appointment in Oakville',
    appt: 'Prefer to meet face-to-face? We arrange private in-person appointments in Oakville at a time and location that works for you.',
  },
}

// The approved copy docs write this intro fresh for every page.
const INTRO_BY_TYPE: Record<string, Partial<Record<City, string>>> = {
  'engagement-rings': {
    toronto: 'A Toronto-based custom studio serving clients across the GTA by appointment. Most of the process happens virtually, with secure insured delivery when your piece is ready, plus in-person meetings in Toronto whenever you’d like one.',
    oakville: 'A custom studio serving Oakville clients by appointment. Most of the process happens virtually, with secure insured delivery when your piece is ready, plus in-person meetings in Oakville whenever you’d like one.',
  },
  rings: {
    toronto: 'A Toronto-based custom studio serving clients across the GTA by appointment. Most rings are designed virtually from start to finish, with insured delivery once your piece is ready. If you’d rather have an in-person meeting in Toronto, we’d be happy to arrange that too.',
    oakville: 'A custom studio working with Oakville clients by appointment or entirely online. Most rings are designed virtually from start to finish, with insured delivery once your piece is ready. If you’d rather meet in person, we’re happy to set that up at our Oakville studio too.',
  },
  'wedding-bands': {
    toronto: 'A Toronto-based custom studio working with clients across the GTA by appointment. Most bands are designed entirely virtually, with your finished piece delivered fully insured, or you’re welcome to book an in-person visit in Toronto instead.',
    oakville: 'A custom studio working with Oakville clients by appointment or entirely online. Most bands are designed entirely virtually, with your finished piece delivered fully insured, or you’re welcome to book a private consultation at our Oakville studio instead.',
  },
  pendants: {
    toronto: 'A Toronto-based custom studio working with clients across the GTA by appointment. Most pendants are designed and approved entirely online, with your finished piece delivered fully insured. In-person meetings in Toronto are available anytime you’d prefer one.',
    oakville: 'A custom studio working with Oakville clients by appointment or entirely online. Most pendants are designed and approved entirely online, with your finished piece delivered fully insured. In-person meetings in Oakville are available anytime you’d prefer one.',
  },
  chains: {
    toronto: 'A Toronto-based custom studio serving clients across the GTA. Meet virtually or by appointment in Toronto, whichever you prefer, with secure insured delivery once your piece is ready. Most chain orders start the same way: a quick text with a photo of the style and length you’re picturing.',
    oakville: 'A custom studio serving clients in Oakville. Meet virtually or by appointment in Oakville, whichever you prefer, with secure insured delivery once your piece is ready. Most chain orders start the same way: a quick text with a photo of the style and length you’re picturing.',
  },
  earrings: {
    toronto: 'A Toronto-based custom studio working with clients across the GTA by appointment. Most earring designs are finalized entirely online, with your finished piece delivered fully insured. In-person meetings in Toronto are available whenever you prefer.',
    oakville: 'A custom studio working with Oakville clients by appointment or entirely online. Most earring designs are finalized entirely online, with your finished piece delivered fully insured. In-person meetings in Oakville are available whenever you prefer.',
  },
  bracelets: {
    toronto: 'A Toronto-based custom studio working with clients across the GTA by appointment. Most bracelets are designed and approved entirely online, with your finished piece delivered fully insured. Want to go over the design in person? We’ll set up an appointment in Toronto.',
    oakville: 'A custom studio working with Oakville clients by appointment. Most bracelets are designed and approved entirely online, with your finished piece delivered fully insured. Want to go over the design in person? We’ll set up an appointment in Oakville.',
  },
  grillz: {
    // Mold sessions genuinely happen at the Toronto studio, which the Oakville
    // copy states plainly rather than relocating.
    toronto: 'A Toronto-based custom studio working with clients across the GTA. Most grillz start with a virtual consultation to plan your metal, configuration, and stone setting, followed by an in-person mold appointment in Toronto. Your finished grillz are delivered fully insured once they’re ready.',
    oakville: 'A custom studio working with clients in Oakville. Most grillz start with a virtual consultation to plan your metal, configuration, and stone setting, followed by an in-person mold appointment in Toronto. Your finished grillz are delivered fully insured once they’re ready.',
  },
}

export function LocationCards({ city, type }: { city: City; type: string }) {
  const base = COPY[city] ?? COPY.toronto
  const intro = INTRO_BY_TYPE[type]?.[city] || base.intro
  const cards: { icon: LucideIcon; eyebrow: string; title: string; text: string }[] = [
    { icon: Video, eyebrow: 'Virtual Consultation', title: 'Zoom, phone, or message', text: 'Share references, review CAD renderings, and approve stones without leaving home. Most of our clients complete their project entirely virtually.' },
    { icon: Truck, eyebrow: 'Secure Insured Delivery', title: 'Complimentary across the GTA', text: base.delivery },
    { icon: Calendar, eyebrow: 'In-Person by Request', title: base.apptHeading, text: base.appt },
  ]
  return (
    <section className="surface-ink grain relative overflow-hidden py-20 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="h-section">How We Work Together</h2>
          <p className="lede mt-5 text-mist-300">{intro}</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {cards.map(({ icon: Icon, eyebrow, title, text }, i) => (
            <div key={eyebrow} className="card-ink reveal relative overflow-hidden p-8">
              <span aria-hidden="true" className="absolute right-6 top-5 font-heading text-6xl text-white/[0.05] before:content-[attr(data-n)]" data-n={`0${i + 1}`} />
              <Icon className="mb-6 h-7 w-7 text-gold" aria-hidden="true" />
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{eyebrow}</div>
              <h3 className="font-heading text-2xl text-[#F7F2E8]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist-300">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Recent work strip                                                   */
/* ------------------------------------------------------------------ */

export function WorkRail({ photos, href }: { photos: WorkPhoto[]; href: string }) {
  if (photos.length < 2) return null
  return (
    <section className="surface-paper pb-6 pt-2" aria-label="Recent work">
      {/* scroll-padding = side padding: the first photo keeps its left margin and nothing snaps on load */}
      <div className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-5 px-5 pb-4 sm:gap-4 sm:scroll-pl-8 sm:px-8 lg:scroll-pl-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))] lg:px-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))]">
        {photos.map((p) => (
          <Link
            key={p.id}
            href={href}
            className="group relative w-[62vw] shrink-0 snap-start overflow-hidden rounded-3xl bg-paper-200 sm:w-[300px]"
          >
            <SanityPicture
              src={p.src}
              alt={p.name}
              sizes="(min-width: 640px) 300px, 62vw"
              className="aspect-[4/5] h-full w-full object-cover transition-transform duration-700 ease-jewel group-hover:scale-105"
            />
          </Link>
        ))}
        <Link
          href={href}
          className="flex w-[48vw] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-3xl border border-paper-300 bg-paper-50 text-center sm:w-[220px]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-gold-light">
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-umber">View Our Work</span>
        </Link>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Local trust line                                                    */
/* ------------------------------------------------------------------ */

export function LocalTrust() {
  return (
    <section className="surface-ink border-t border-white/[0.06] py-10">
      <div className="wrap flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-8">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="text-sm text-mist-300">Proudly crafted in Toronto, serving the Greater Toronto Area</span>
        </div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-[#E8B84A] text-[#E8B84A]" aria-hidden="true" />
          ))}
          <span className="ml-2 text-sm text-mist-300">5.0 on Google Reviews</span>
        </div>
      </div>
    </section>
  )
}
