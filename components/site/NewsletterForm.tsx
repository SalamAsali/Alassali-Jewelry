'use client'

/**
 * Footer sign-up form. Behaviour is unchanged from the previous footer: there
 * is no mailing-list backend behind it yet, so submitting only shows a thank-you
 * message. Flagged in the redesign report for a decision.
 */
export default function NewsletterForm() {
  return (
    <form
      className="flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row"
      onSubmit={(e) => {
        e.preventDefault()
        alert('Thank you for subscribing!')
      }}
    >
      <label htmlFor="footer-email" className="sr-only">Email address</label>
      <input
        id="footer-email"
        type="email"
        placeholder="Your email address"
        required
        className="min-h-[48px] w-full rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm text-mist placeholder:text-mist-400 outline-none transition-colors focus:border-gold"
      />
      <button type="submit" className="btn-gold shrink-0 !min-h-[48px]">
        SUBSCRIBE
      </button>
    </form>
  )
}
