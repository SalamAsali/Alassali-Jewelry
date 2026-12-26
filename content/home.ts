// Home page words and facts, in one place.
// The wording is carried over from the live page unchanged. A design change must
// never edit this file's sentences; a wording change must not need a design change.

export type Category = { name: string; path: string; icon: string; blurb: string }
export type ServiceCategory = { name: string; path: string; icon: 'wrench' | 'gem'; blurb: string }
export type ProcessStep = { label: string; description: string; icon?: string | null }

export const hero = {
  big: 'TORONTO',
  sub: 'Custom Jewelry',
  line: 'ONLY THE FINEST',
  primary: { label: 'INQUIRE NOW', href: '/custom-form' },
  secondary: { label: 'VIEW MY WORK', href: '/portfolio' },
}

export const servicesIntro = {
  label: 'Toronto’s Custom Jewelry Studio',
  heading: 'Custom Jewelry, Made in Toronto',
}

export const bespokeCategories: Category[] = [
  { name: 'Engagement Rings', path: '/custom-engagement-rings-toronto', icon: '/images/icons/engagement-rings.svg', blurb: 'Whether you’re drawn to a classic solitaire, a halo setting, something vintage-inspired, or a three-stone design, every ring is built around the two of you.' },
  { name: 'Wedding Bands', path: '/custom-wedding-bands-toronto', icon: '/images/icons/bridal-bands.svg', blurb: 'Matching bridal sets, eternity bands, men’s bands, or a fully engraved piece, each one designed to sit right alongside your ring.' },
  { name: 'Rings', path: '/custom-rings-toronto', icon: '/images/icons/rings.svg', blurb: 'From a signet ring to a statement piece, a stackable set, or something for everyday wear, if you can picture it in gold, platinum, or silver, we can cast it.' },
  { name: 'Pendants', path: '/custom-pendants-toronto', icon: '/images/icons/pendants.svg', blurb: 'From a name pendant to a photo piece, a religious symbol, or Arabic calligraphy, every pendant carries something personal.' },
  { name: 'Chains', path: '/custom-chains-toronto', icon: '/images/icons/chains.svg', blurb: 'Whether it’s a Miami Cuban, a rope chain, a franco, or figaro, everything we make is solid gold, never hollow.' },
  { name: 'Earrings', path: '/custom-earrings-toronto', icon: '/images/icons/earrings.svg', blurb: 'Studs for every day, hoops and drops for more movement, or chandeliers for a big night out, all made in diamond and gold.' },
  { name: 'Bracelets', path: '/custom-bracelets-toronto', icon: '/images/icons/bracelets.svg', blurb: 'Tennis bracelets, bangles, cuffs, or an engraved ID bracelet for him, built to fit exactly how you’ll wear it.' },
  { name: 'Grillz', path: '/custom-grillz-toronto', icon: '/images/icons/grillz.svg', blurb: 'From a single tooth to a full set, we work in real gold and VVS diamonds, never CZ.' },
]

// Two service pages under the 8 categories.
export const serviceCategories: ServiceCategory[] = [
  { name: 'Jewelry Repairs & Cleaning', path: '/jewelry-repair-toronto', icon: 'wrench', blurb: 'Resizing, stone tightening, chain repair, cleaning and polishing.' },
  { name: 'Diamond Setting', path: '/diamond-setting-toronto', icon: 'gem', blurb: 'Natural and lab-grown diamonds and gemstones, set by hand.' },
]

export const madeInToronto = {
  // Six different pieces, each seen whole: the photos the studio approved for
  // this row on 26 Dec 2026, in the order given. Three alt texts are the live
  // page's own, on pieces they truly describe; the other three name the piece.
  pictures: [
    { src: '/images/home/mit-twist-pave-ring-1600x2000.webp', alt: 'Custom diamond engagement ring', width: 1600, height: 2000, focus: '50% 50%' },
    { src: '/images/home/mit-lion-tiger-signet-1500x1875.webp', alt: 'Embossed Lion and Tiger Signet Ring with Embedded Band Design', width: 1500, height: 1875, focus: '50% 55%' },
    { src: '/images/home/mit-heavy-cuban-chain-1600x2000.webp', alt: 'Silver Cuban chain crafted in Toronto', width: 1600, height: 2000, focus: '50% 50%' },
    { src: '/images/home/mit-quran-verse-pendant-1600x2000.webp', alt: '18K Gold Quran Verse Pendant', width: 1600, height: 2000, focus: '50% 50%' },
    { src: '/images/home/mit-gold-cuban-bracelet-1600x2000.webp', alt: 'Custom gold chain - Toronto artistry', width: 1600, height: 2000, focus: '50% 50%' },
    // cropped to the piece on its mold: the garden behind it is not shown
    { src: '/images/home/mit-round-stone-grillz-2356x1600.webp', alt: 'Top 3 Round Stone Pave Set Custom Grillz', width: 2356, height: 1600, focus: '64% 60%' },
  ],
}

export const processIntro = {
  heading: 'Our Process',
  line: 'From first conversation to final reveal, every step is crafted with care.',
}

export const FALLBACK_PROCESS: ProcessStep[] = [
  { label: 'Consultation', description: 'We start with a personal conversation to understand your vision, style preferences, and the story behind your piece.' },
  { label: 'Sketch', description: 'Our designers create detailed sketches and CAD renderings, refining until every detail matches your dream.' },
  { label: 'Material Selection', description: 'Hand-pick from the finest metals and ethically sourced gemstones, including diamonds, sapphires, rubies, and more.' },
  { label: 'Design', description: 'Your approved design is finalized with precise CAD models, ready for our master craftspeople.' },
  { label: 'In-House Manufacture', description: 'Every piece is crafted entirely in-house in Toronto using traditional techniques and modern precision.' },
  { label: 'Presentation', description: 'Your finished piece is presented in luxury packaging, making the reveal as special as the jewelry itself.' },
]

export const why = {
  heading: 'Why Al-Asali Jewelry',
  body: 'We are a small, focused Toronto workshop. Every piece is crafted by a master jeweler, not a factory, and backed by a lifetime craftsmanship guarantee. Mohammad checks every stone under the loupe himself before it’s set, slower than sending it out, but the only way he’ll put his name on a piece.',
  // SEO trust pillars: the four reasons clients pick a custom jeweler in Toronto
  pillars: [
    { title: 'Made in Toronto', body: 'Designed, cast, set, and finished entirely in-house in our Toronto studio. Nothing gets outsourced.' },
    { title: 'Lifetime Guarantee', body: 'One free cleaning in the first year on every piece we craft.' },
    { title: 'GIA-Graded Diamonds', body: 'Conflict-free natural and lab-grown diamonds, graded to GIA standards.' },
    { title: '5.0 on Google', body: '5-star rated by clients across the Greater Toronto Area.' },
  ],
}

export const maker = {
  label: 'Master Jeweler & Founder',
  heading: 'Mohammad Al-Asali',
  body: 'Mohammad is the founder and master jeweler behind Al-Asali Jewelry Studio. A George Brown College Jewelry Arts Program graduate practicing since 2017, he has designed and handcrafted hundreds of bespoke engagement rings, gold chains, diamond pendants, and custom grillz for clients across the Greater Toronto Area. Every piece that leaves our Toronto studio has been personally inspected and finished by Mohammad.',
  link: { label: 'Read Mohammad’s story', href: '/about/master-jeweler/mohammad-al-asali' },
}

export const reviewsHeading = 'What Our Toronto Clients Say'

export const howWeWork = {
  heading: 'How We Work Together',
  body: 'Al-Asali Jewelry Studio is a Toronto-based custom jeweler, serving clients across the GTA by appointment. We offer free virtual consultations by Zoom, phone, or message, complimentary insured delivery of your finished piece, and in-person meetings in Toronto whenever you prefer.',
  appointment: 'By appointment only',
  areas: 'Serving Toronto, Mississauga, Etobicoke, North York, Scarborough, Vaughan, Markham, Oakville, Burlington, Brampton, Milton, Richmond Hill, and the wider Greater Toronto Area.',
}

export const faqIntro = {
  heading: 'Custom Jewelry in Toronto FAQs',
  body: 'From pricing and timelines to lab-grown diamonds and heirloom resets, here’s everything you need to know about working with a Toronto custom jeweler.',
}

// FAQ: answers the top "custom jewelry toronto" search queries
export const homepageFaq = [
  { q: 'Where is Al-Asali Jewelry based?', a: 'Al-Asali Jewelry Studio is a Toronto-based custom jewelry studio at 624 Vaughan Rd. We work by appointment only and offer virtual consultations via Zoom, phone, or message, and complimentary insured delivery across the Greater Toronto Area, with optional in-person meetings in Toronto when preferred.' },
  { q: 'What does custom jewelry cost in Toronto?', a: 'Most of our custom pieces start between $500 (single-tooth grillz) and $1,000 (custom rings, pendants, earrings, bracelets, chains), scaling with metal weight, stones, and design complexity. Custom engagement rings typically start at $2,500. Every project is quoted up front with no hidden fees.' },
  { q: 'How long does custom jewelry take?', a: 'Most pieces take 2–6 weeks: grillz 1–2 weeks, pendants 2–4 weeks, chains and earrings 2–4 weeks, rings and bracelets 3–5 weeks, engagement rings 4–6 weeks. Rush orders are available for an additional fee.' },
  { q: 'How do I start a custom jewelry project?', a: 'Book a free virtual consultation via Zoom, phone, or message, or an in-person consultation in Toronto by appointment. We discuss your vision, budget, and timeline, then produce CAD renderings for your approval before any crafting begins.' },
  { q: 'Do you offer lab-grown diamonds?', a: 'Yes, we offer both natural and lab-grown diamonds. Lab-grown stones are chemically and visually identical to natural diamonds and offer significant savings on carat-for-carat value, both fully GIA-graded.' },
  { q: 'Can you reset family diamonds into a new design?', a: 'Absolutely. Heirloom resets are some of our most meaningful projects. We carefully remove the stones from your existing piece and set them into your new custom design while preserving every detail you want to keep.' },
  { q: 'Do you offer Arabic calligraphy jewelry?', a: 'Yes, Arabic calligraphy pendants and engravings are something we do often, from Allah and Ayat al-Kursi pendants to Bismillah pendants and engraved Arabic wedding bands.' },
  { q: 'What areas around Toronto do you serve?', a: 'Our studio is in Toronto, and we regularly work with clients from across the Greater Toronto Area including Mississauga, Etobicoke, North York, Scarborough, Vaughan, Markham, Oakville, Burlington, Brampton, Milton, and Richmond Hill.' },
  { q: 'Do I need an appointment to visit the studio?', a: 'Yes, we work by appointment only. Book a free consultation by phone, email, or through our custom inquiry form and we’ll confirm a time that works.' },
  { q: 'Do you ship outside of Toronto?', a: 'We ship securely across the GTA and anywhere in Canada, with every finished piece fully insured in transit.' },
]

export const closing = {
  headingTop: 'Start Your Custom Jewelry Design',
  headingBottom: 'in Toronto',
  body: 'Free consultation. No obligation. Tell us what you have in mind and we’ll send back a sketch, a quote, and a timeline.',
  button: { label: 'START YOUR JOURNEY TODAY', href: '/custom-form' },
}

// ---------------------------------------------------------------------------
// Pictures. Every one is a real commission from the studio's own portfolio
// (Sanity, 26 Dec 2026). Names are the portfolio's own names.
// Files are made by scripts/home-images.sh.
// ---------------------------------------------------------------------------

export type Frame = {
  src: string
  /** Real pixel size of the photo. The page never draws it larger than this. */
  width: number
  height: number
  /** What this view shows, for the alt text. */
  view: string
  /** Where the piece sits in the picture, 0 to 1 from the left and from the top. */
  fx: number
  fy: number
  /** How tall the piece is in the picture, as a share of the picture's width. Keeps a tall piece whole on a short screen. */
  tall: number
}

export type HeroPiece = {
  id: string
  name: string
  category: string
  /** How large the photo is drawn on its side of the block, as a multiple of the side's width. A sharper original can take more. */
  zoom: number
  /** The wall behind this piece, top and bottom color, when its photos have a ground of their own. */
  wall?: [string, string]
  frames: Frame[]
}

// The opening piece and its four photos are the studio's choice (26 Dec 2026).
// Its photos are 6000 x 4000 camera originals, kept here at 3840 wide, the
// largest size the site's image service delivers. The other two pieces follow
// in the order the studio set in its portfolio; theirs are 3024 x 4032 originals.
// To swap in a better photo, change src, width, height and the focus point
// (fx, fy) and height (tall). The layout takes any size and never draws a
// photo past its real size.
export const heroPieces: HeroPiece[] = [
  {
    id: 'curb-link-band-ring',
    name: 'Al-Asali Curb Link Band Ring',
    category: 'Rings',
    zoom: 2.6,
    // the tone of the surface in these photos, so the page's wall continues it
    wall: ['#C9B3A5', '#DDC9BE'],
    frames: [
      { src: '/images/home/hero-curb-link-band-ring-1-3840x2560.webp', width: 3840, height: 2560, view: 'half under a fold of cloth', fx: 0.482, fy: 0.525, tall: 0.15 },
      { src: '/images/home/hero-curb-link-band-ring-2-3840x2560.webp', width: 3840, height: 2560, view: 'on a white surface', fx: 0.495, fy: 0.49, tall: 0.18 },
      { src: '/images/home/hero-curb-link-band-ring-3-3840x2560.webp', width: 3840, height: 2560, view: 'beside a fold of cloth', fx: 0.468, fy: 0.5, tall: 0.14 },
      { src: '/images/home/hero-curb-link-band-ring-4-3840x2560.webp', width: 3840, height: 2560, view: 'on marble', fx: 0.536, fy: 0.558, tall: 0.2 },
    ],
  },
  {
    id: 'oval-halo',
    name: 'Oval Diamond Hidden Halo Engagement Ring Two Tone',
    category: 'Engagement Rings',
    // a phone photo: drawn smaller than the lead, so it stays crisp on a wide monitor
    zoom: 1.6,
    frames: [
      { src: '/images/home/hero-oval-halo-1-front-3024.webp', width: 3024, height: 4032, view: 'front', fx: 0.52, fy: 0.49, tall: 0.2 },
      { src: '/images/home/hero-oval-halo-2-side-3024.webp', width: 3024, height: 4032, view: 'side view', fx: 0.535, fy: 0.465, tall: 0.22 },
      { src: '/images/home/hero-oval-halo-3-through-the-band-3024.webp', width: 3024, height: 4032, view: 'seen through the band', fx: 0.5, fy: 0.485, tall: 0.31 },
    ],
  },
  {
    id: 'wazir-khan-band',
    name: 'The Wazir Khan Band: Hand Engraved Wood Grain Wedding Band',
    category: 'Wedding Bands',
    zoom: 1.6,
    frames: [
      { src: '/images/home/hero-wazir-khan-band-1-3024.webp', width: 3024, height: 4032, view: 'inside and outside', fx: 0.51, fy: 0.4, tall: 0.33 },
      { src: '/images/home/hero-wazir-khan-band-2-3024.webp', width: 3024, height: 4032, view: 'side view', fx: 0.49, fy: 0.42, tall: 0.29 },
      { src: '/images/home/hero-wazir-khan-band-3-3024.webp', width: 3024, height: 4032, view: 'front', fx: 0.52, fy: 0.38, tall: 0.28 },
    ],
  },
]

export type IndexPhoto = { src: string; width: number; height: number; alt: string; focus: string; /** Show the photo whole instead of filling the frame: for a tall piece a wide frame would cut. */ whole?: boolean }

/**
 * One real piece per category, keyed by the category's page address: the
 * photos the studio approved for these slots on 26 Dec 2026. Earrings keeps
 * its earlier portfolio photo and repairs has none, until approved photos exist.
 */
export const indexPhotos: Record<string, IndexPhoto> = {
  '/custom-engagement-rings-toronto': { src: '/images/home/index-engagement-triple-round-stone-1800x2400.webp', width: 1800, height: 2400, alt: 'Triple Round Stone Engagement Ring with Pave Band', focus: '46% 40%' },
  // the studio's own crop of this photo
  '/custom-wedding-bands-toronto': { src: '/images/home/index-wedding-wazir-khan-band-2580x1935.webp', width: 2580, height: 1935, alt: 'The Wazir Khan Band: Hand Engraved Wood Grain Wedding Band', focus: '50% 56%' },
  '/custom-rings-toronto': { src: '/images/home/index-rings-butterfly-wrap-2400x1600.webp', width: 2400, height: 1600, alt: 'Gold Butterfly Wrap Ring', focus: '50% 50%' },
  '/custom-pendants-toronto': { src: '/images/home/index-pendants-m-initial-1864x1881.webp', width: 1864, height: 1881, alt: 'Custom "M" Initial Pendant', focus: '52% 48%', whole: true },
  '/custom-chains-toronto': { src: '/images/home/index-chains-curb-link-1800x2400.webp', width: 1800, height: 2400, alt: 'Silver curb link chain on a display bust', focus: '50% 45%' },
  '/custom-earrings-toronto': { src: '/images/home/index-earrings-cross-1400.webp', width: 1400, height: 1978, alt: 'Custom Cross Silver Medieval Inspired Earrings', focus: '62% 60%' },
  '/custom-bracelets-toronto': { src: '/images/home/index-bracelets-gold-cuban-2000x1500.webp', width: 2000, height: 1500, alt: 'Custom Al-Asali Gold Cuban Link Bracelet with Pave Diamond Clasp', focus: '50% 50%' },
  '/custom-grillz-toronto': { src: '/images/home/index-grillz-faceted-bottom-2400x1600.webp', width: 2400, height: 1600, alt: 'Custom Yellow Gold Faceted Bottom Grillz', focus: '45% 42%' },
  // Front of the ring only. The studio asked for the sides to be cropped out,
  // as they may show a client's name. Never replace this with the uncropped photo.
  '/diamond-setting-toronto': { src: '/images/home/index-setting-j-signet-front-460x760.webp', width: 460, height: 760, alt: 'Custom Two-Tone Rose and White Gold Iced-Out Pave "J" Signet Ring, front', focus: '50% 44%' },
  // Repairs and cleaning: no approved photo on file yet, so no picture.
}

export const makerPhoto: IndexPhoto = {
  src: '/images/home/maker-pave-dome-rings-1600.webp',
  width: 1600,
  height: 1984,
  alt: 'Full Pave Diamond Dome Pinky Ring Duo, held in white gloves',
  focus: '50% 50%',
}
