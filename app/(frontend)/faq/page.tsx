import type { FaqAccordionCategory } from '@/components/faq/FaqAccordion'
import FaqExplorer from '@/components/faq/FaqExplorer'
import { Ornament } from '@/components/kit/SectionHeader'
import { getFaq } from '@/lib/getFaq'
import JsonLd from '@/components/seo/JsonLd'
import { buildFaqSchema, buildBreadcrumbSchema } from '@/lib/seo/schema'
import { SITE_CONFIG } from '@/lib/seo/siteConfig'

// Built ahead of time and refreshed hourly (or on CMS publish) instead of
// rendered on every request.
export const revalidate = 3600

const FALLBACK_HEADING = 'Frequently Asked Questions'
const FALLBACK_INTRO = 'Everything you need to know about our jewelry, services, and policies'

const FALLBACK_DATA: FaqAccordionCategory[] = [
  {
    category: 'Payment',
    questions: [
      { id: 'payment-1', question: 'What form of payments are accepted?', answer: 'We accept all major credit cards (Visa, Mastercard, American Express), wire transfers, and cryptocurrencies (Bitcoin, USDC).' },
      { id: 'payment-2', question: 'Am I able to split up payments?', answer: 'For custom orders, a deposit is required to begin production, with the balance due before shipping. Contact us to discuss payment arrangements that work for you.' },
      { id: 'payment-3', question: 'What is the minimum deposit for a custom?', answer: 'The minimum deposit for custom jewelry is $500 CAD. This deposit is applied toward your final price and secures your spot in our production queue. The deposit is non-refundable once production begins.' },
      { id: 'payment-4', question: 'Are deposits refundable?', answer: 'Deposits are refundable before production begins. Once we start creating your custom piece, the deposit becomes non-refundable as materials have been sourced and labor committed.' },
    ],
  },
  {
    category: 'Shipping',
    questions: [
      { id: 'shipping-1', question: 'Can I track my shipments?', answer: 'Yes! Once your order ships, you will receive a tracking number via email. All shipments are fully insured and require an adult signature (21+) upon delivery.' },
      { id: 'shipping-2', question: 'How long does shipping take?', answer: 'Standard shipping within Canada takes 3-5 business days. International shipping varies by destination. Express shipping options are available for an additional fee.' },
      { id: 'shipping-3', question: 'Is shipping insured?', answer: 'Yes, all shipments are fully insured. We take every precaution to ensure your jewelry arrives safely and securely.' },
    ],
  },
  {
    category: 'Custom Orders',
    questions: [
      { id: 'custom-1', question: 'How long does a custom piece take?', answer: 'Custom jewelry typically takes 4-8 weeks from design approval to completion. Complex pieces may take longer. We will provide a detailed timeline during your consultation.' },
      { id: 'custom-2', question: 'Can I see the design before production?', answer: 'Absolutely! We provide CAD renderings and detailed sketches before production begins. You can request revisions until you are completely satisfied with the design.' },
      { id: 'custom-3', question: 'What is your return policy for custom pieces?', answer: 'Custom pieces are made to your specifications and are non-returnable. However, we offer complimentary resizing and adjustments within 30 days of delivery.' },
    ],
  },
  {
    category: 'Care & Maintenance',
    questions: [
      { id: 'care-1', question: 'How do I care for my jewelry?', answer: 'We provide detailed care instructions with every purchase. Generally, store jewelry in a soft pouch, avoid harsh chemicals, and clean with a soft cloth. Professional cleaning is recommended annually.' },
      { id: 'care-2', question: 'Do you offer resizing?', answer: 'Yes! We offer complimentary resizing within 30 days of purchase. After that, resizing is available for a small fee.' },
      { id: 'care-3', question: 'What is your warranty?', answer: 'All jewelry comes with a lifetime warranty against manufacturing defects. Normal wear and tear is not covered, but we offer repair services at reasonable rates.' },
    ],
  },
]

function groupFaq(
  categories: { id: string; name: string }[],
  items: { id: string; question: string; answer: string; category?: { id: string; name: string } | null }[],
): FaqAccordionCategory[] {
  if (categories.length === 0 || items.length === 0) return []
  return categories
    .map((cat) => ({
      category: cat.name,
      questions: items
        .filter((it) => it.category?.id === cat.id)
        .map((it) => ({ id: it.id, question: it.question, answer: it.answer })),
    }))
    .filter((cat) => cat.questions.length > 0)
}

export default async function FAQPage() {
  const cms = await getFaq()

  const heading = cms?.page?.heading?.trim() || FALLBACK_HEADING
  const intro = cms?.page?.intro?.trim() || FALLBACK_INTRO

  const cmsGrouped = cms ? groupFaq(cms.categories, cms.items) : []
  const data = cmsGrouped.length > 0 ? cmsGrouped : FALLBACK_DATA

  // Flatten the rendered Q&As into FAQPage structured data so this page —
  // the natural landing spot for "alasali jewelry faq" searches — is finally
  // eligible for FAQ rich results and AI-answer citations.
  const faqSchema = buildFaqSchema(
    data.flatMap((cat) => cat.questions.map((q) => ({ q: q.question, a: q.answer }))),
  )

  return (
    <>
      <JsonLd id="faq-schema" data={[
        faqSchema,
        buildBreadcrumbSchema([
          { name: 'Home', url: SITE_CONFIG.url },
          { name: 'FAQ', url: `${SITE_CONFIG.url}/faq` },
        ]),
      ]} />
      <section className="surface-ink grain relative overflow-hidden">
        <div className="wrap py-20 text-center sm:py-28">
          <Ornament className="mb-6 text-gold" />
          <h1 className="display-metal mx-auto max-w-4xl font-heading text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{heading}</h1>
          <p className="mx-auto mt-6 max-w-3xl whitespace-pre-line text-lg text-mist-300">{intro}</p>
        </div>
      </section>
      <section className="surface-paper py-16 sm:py-24">
        <div className="wrap">
          <FaqExplorer data={data} />
        </div>
      </section>
    </>
  )
}
