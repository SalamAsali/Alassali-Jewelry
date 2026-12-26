export type FaqAccordionCategory = {
  category: string
  questions: { id: string; question: string; answer: string }[]
}

type Props = {
  data: FaqAccordionCategory[]
}

/**
 * The questions, grouped by topic: the topic on the left, its questions on
 * the right. Each question opens on tap with no script, and every answer is
 * in the server HTML.
 */
export default function FaqAccordion({ data }: Props) {
  return (
    <div>
      {data.map((category) => (
        <div key={category.category} className="pg-spec">
          <div className="pg-spec__head">
            <h2 className="pg-h2">{category.category}</h2>
          </div>
          <div className="pg-faq">
            {category.questions.map((faq) => (
              <details key={faq.id}>
                <summary>
                  <span className="pg-faq__q">{faq.question}</span>
                  <span className="pg-faq__plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pg-faq__a">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
