import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, MapPin, ShieldCheck, Diamond, Star, Hammer, Phone, Mail, Calendar } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import FaqList from '@/components/kit/FaqList'
import { Ornament } from '@/components/kit/SectionHeader'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'
import signetRing from '@/public/images/portfolio/rings-sa-signet.jpg'

// SEO trust pillars — the four reasons clients pick a custom jeweler in Toronto
const whyAlAssali: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: MapPin, title: 'Made in Toronto', body: 'Designed, cast, set, and finished entirely in-house in our Toronto studio. Nothing gets outsourced.' },
  { icon: ShieldCheck, title: 'Lifetime Guarantee', body: 'Free polishing, rhodium re-plating, and resizing for life on every piece we craft.' },
  { icon: Diamond, title: 'GIA-Graded Diamonds', body: 'Conflict-free natural and lab-grown diamonds, graded to GIA standards.' },
  { icon: Star, title: '5.0 on Google', body: '5-star rated by clients across the Greater Toronto Area.' },
]

export function WhySection() {
  return (
    <section className="surface-ink grain relative overflow-hidden py-20 sm:py-28" data-testid="why-section">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Ornament className="mb-5 text-gold" />
          <h2 className="h-section">Why <span className="whitespace-nowrap">Al-Asali</span> Jewelry</h2>
          <p className="mt-7 border-l border-gold/40 pl-6 font-accent text-[1.45rem] italic leading-snug text-mist-200 sm:text-[1.6rem]">
            We are a small, focused Toronto workshop. Every piece is crafted by a master jeweler, not a factory, and backed by a lifetime craftsmanship guarantee. Mohammad checks every stone under the loupe himself before it&rsquo;s set, slower than sending it out, but the only way he&rsquo;ll put his name on a piece.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {whyAlAssali.map(({ icon: Icon, title, body }) => (
            <li key={title} className="card-ink group reveal p-7 transition-colors duration-500 hover:border-gold/40">
              <div className="mb-6 flex items-center justify-between">
                <span className="relative flex h-14 w-14 items-center justify-center">
                  <svg viewBox="0 0 56 56" className="absolute inset-0 text-gold/40 transition-colors duration-500 group-hover:text-gold" aria-hidden="true">
                    <path d="M28 2 54 28 28 54 2 28Z" fill="none" stroke="currentColor" />
                  </svg>
                  <Icon className="h-6 w-6 text-gold-light" aria-hidden="true" />
                </span>
                {title === '5.0 on Google' && (
                  <span className="flex gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#E8B84A] text-[#E8B84A]" />
                    ))}
                  </span>
                )}
              </div>
              <h3 className="font-heading text-2xl text-[#F7F2E8]">{title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-mist-300">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function MasterJeweler() {
  return (
    <section className="surface-paper py-20 sm:py-28" data-testid="master-jeweler-section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative mx-auto w-full max-w-md lg:col-span-5">
          <div className="absolute -inset-4 rounded-[36px] border border-gold/25" aria-hidden="true" />
          <div className="overflow-hidden rounded-[28px] bg-ink-800 p-1.5">
            <Image
              src={signetRing}
              alt='Sterling Silver "SA" Monogram Signet Ring'
              sizes="(min-width: 1024px) 420px, 90vw"
              placeholder="blur"
              className="aspect-[4/5] h-auto w-full rounded-[22px] object-cover"
            />
          </div>
          <span className="absolute -bottom-6 -right-4 flex h-20 w-20 items-center justify-center rounded-full bg-ink text-gold-light shadow-xl ring-1 ring-gold/40 sm:-right-6" aria-hidden="true">
            <Hammer className="h-7 w-7" />
          </span>
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow mb-5 text-gold-deep">Master Jeweler &amp; Founder</p>
          <h2 className="h-section text-umber">Mohammad Al-Asali</h2>
          <p className="lede mt-6 text-umber-600">
            Mohammad is the founder and master jeweler behind Al-Asali Jewelry Studio. A George Brown College Jewelry Arts Program graduate practicing since 2017, he has designed and handcrafted hundreds of bespoke engagement rings, gold chains, diamond pendants, and custom grillz for clients across the Greater Toronto Area. Every piece that leaves our Toronto studio has been personally inspected and finished by Mohammad.
          </p>
          <Link href="/about/master-jeweler/mohammad-al-asali" className="link-arrow mt-8 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-ink hover:text-umber">
            Read Mohammad’s story <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function HowWeWork() {
  const tile = 'flex min-h-[72px] items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 transition-colors sm:gap-4 sm:px-5'
  return (
    <section className="surface-ink grain relative overflow-hidden py-20 sm:py-28" data-testid="location-section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Ornament className="mb-5 text-gold" />
          <h2 className="h-section">How We Work Together</h2>
          <p className="lede mt-6 max-w-2xl text-mist-300">
            Al-Asali Jewelry Studio is a Toronto-based custom jeweler, serving clients across the GTA by appointment. We offer free virtual consultations by Zoom, phone, or message, complimentary insured delivery of your finished piece, and in-person meetings in Toronto whenever you prefer.
          </p>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-mist-400">
            Serving Toronto, Mississauga, Etobicoke, North York, Scarborough, Vaughan, Markham, Oakville, Burlington, Brampton, Milton, Richmond Hill, and the wider Greater Toronto Area.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-5">
          <a href={`tel:${SITE_CONFIG.phone}`} className={`${tile} group hover:border-gold/40`}>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light"><Phone className="h-[18px] w-[18px]" aria-hidden="true" /></span>
            <span className="text-mist group-hover:text-gold-light">{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <a href={`mailto:${SITE_CONFIG.email}`} className={`${tile} group hover:border-gold/40`}>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light"><Mail className="h-[18px] w-[18px]" aria-hidden="true" /></span>
            <span className="min-w-0 text-[0.9rem] text-mist [overflow-wrap:anywhere] group-hover:text-gold-light sm:text-base">{SITE_CONFIG.email}</span>
          </a>
          <span className={tile}>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light"><Calendar className="h-[18px] w-[18px]" aria-hidden="true" /></span>
            <span className="text-mist">By appointment only</span>
          </span>
        </div>
      </div>
    </section>
  )
}

export function HomeFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="surface-paper py-20 sm:py-28" data-testid="faq-section">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)]">
            <Ornament className="mb-5 text-gold-deep" />
            <h2 className="h-section text-umber">Custom Jewelry in Toronto FAQs</h2>
            <p className="lede mt-5 text-umber-600">
              From pricing and timelines to lab-grown diamonds and heirloom resets, here&rsquo;s everything you need to know about working with a Toronto custom jeweler.
            </p>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={items} tone="paper" questionAs="h3" />
        </div>
      </div>
    </section>
  )
}
