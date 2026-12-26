'use client'

import type { City } from '@/lib/locations'

const subTypes = [
  {
    name: 'Arabic Calligraphy Pendants',
    keyword: 'Arabic calligraphy pendant Toronto',
    desc: 'Custom Arabic name pendants, phrases, and verses hand-crafted in Thuluth, Naskh, Diwani, or modern calligraphic fonts, with every piece carefully proofread before CAD rendering. Our master jeweler specializes in translating Arabic calligraphy into flowing gold and platinum pieces.',
    examples: ['Arabic name pendants', 'Mashallah pendants', 'Inshallah pendants', 'Custom Arabic quotes', 'Bismillah pendants'],
  },
  {
    name: 'Islamic Religious Pendants',
    keyword: 'Allah pendant Toronto',
    desc: 'Handcrafted Allah pendants, Ayat al-Kursi pendants, and Bismillah pendants, available in traditional calligraphy or contemporary interpretations. Diamond-set and plain gold options in 10K, 14K, and 18K.',
    examples: ['Allah pendants', 'Ayat al-Kursi pendants', 'Bismillah pendants', '99 Names of Allah', 'Kaaba pendants', 'Arabic prayer pendants'],
  },
  {
    name: 'Bubble Letter Pendants',
    keyword: 'bubble letter pendant Toronto',
    desc: 'Our signature bubble-letter name pendants, made with any font, size, or word you want. Available plain polished or fully iced out with diamond pavé. Up to 6 letters standard, with longer names on request.',
    examples: ['Name bubble letters', 'Script bubble letters', 'Old English letters', 'Gothic letters', 'Diamond-set bubble letters'],
  },
  {
    name: 'Photo Pendants',
    keyword: 'photo pendant Toronto',
    desc: 'Custom photo pendants in two styles: laser-engraved portraits on solid gold, or dome-set photos behind crystal with optional diamond halos. Perfect for memorial pieces, loved ones, and commemorative portraits.',
    examples: ['Laser-engraved photo pendants', 'Crystal dome photo pendants', 'Diamond halo photo pendants', 'Memorial photo pendants', 'Family portrait pendants'],
  },
  {
    name: 'Memorial & Cremation Pendants',
    keyword: 'memorial pendant Toronto',
    desc: 'Thoughtfully crafted memorial pendants incorporating fingerprints, handwriting, silhouettes, or small keepsakes. Cremation-ash memorial pendants can be arranged with advance consultation.',
    examples: ['Fingerprint pendants', 'Handwriting pendants', 'Silhouette pendants', 'Cremation ash pendants', 'Keepsake pendants'],
  },
  {
    name: 'Religious Symbol Pendants',
    keyword: 'religious pendant Toronto',
    desc: 'Custom religious symbol pendants across traditions, from crosses and hamsas to Stars of David, Om symbols, ankhs, and zodiacs, each crafted in your preferred style, size, and stone configuration.',
    examples: ['Cross pendants', 'Hamsa pendants', 'Star of David pendants', 'Om pendants', 'Ankh pendants', 'Zodiac pendants', 'Evil eye pendants'],
  },
  {
    name: 'Initial & Monogram Pendants',
    keyword: 'initial pendant Toronto',
    desc: 'Single letter, double letter, and full monogram pendants in script, block, cursive, Old English, or custom fonts. Plain gold or fully diamond-set.',
    examples: ['Single letter pendants', 'Cursive initial pendants', 'Diamond initial pendants', 'Monogram pendants', 'Old English initials'],
  },
  {
    name: 'Logo & Brand Pendants',
    keyword: 'custom logo pendant Toronto',
    desc: 'From a logo file to a finished 3D pendant. We translate brand logos, team crests, company marks, and custom artwork into solid gold, platinum, or silver pendants. Full CAD approval before crafting.',
    examples: ['Custom logo pendants', 'Team crest pendants', 'Company pendants', 'Brand pendants', 'Organization pendants'],
  },
]

export default function PendantsHeritageSection({ city = 'toronto' }: { city?: City }) {
  return (
    <section className="pg-sec pg-rule">
      <div className="wrap pg-split">
        <h2 className="pg-h2">Every Pendant Style We Craft</h2>
        <p className="pg-text pg-split__wide">
          {city === 'oakville'
            ? 'From Arabic calligraphy and religious symbols to bubble letters, photo pendants, and custom logos, here’s every style of pendant we craft for our Oakville clients.'
            : 'From Arabic calligraphy and religious symbols to bubble letters, photo pendants, and custom logos, here’s every style of pendant we’ve perfected at our Toronto studio.'}
        </p>
        <div className="pg-items pg-split__wide">
          {subTypes.map((sub) => (
            <article key={sub.name}>
              <h3 className="pg-h3">{sub.name}</h3>
              <p>{sub.desc}</p>
              <div className="pg-tags">
                {sub.examples.map((ex) => (
                  <span key={ex}>{ex}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <h3 className="pg-h2 pg-split__wide pg-split__gap">Arabic Calligraphy Is Our Specialty</h3>
        <p className="pg-text pg-split__wide">
          Al-Asali Jewelry is one of the few custom jewelers in Toronto with deep expertise in Arabic calligraphy pendants. Master jeweler Mohammad Al-Asali personally reviews and hand-shapes every Arabic piece, down to the letter forms and proportions, to make sure sacred text is rendered faithfully. Whether you want your name in script, an Ayat al-Kursi pendant, or a full verse for a loved one, we craft it with the care the language deserves.
        </p>
      </div>
    </section>
  )
}
