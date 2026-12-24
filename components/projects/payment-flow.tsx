import { Reveal } from "@/components/ui/reveal"

const SOURCES = [
  {
    title: "Stripe’s webhook",
    detail:
      "Signature checked before anything is read. This is the main route.",
  },
  {
    title: "A direct check",
    detail:
      "If the webhook is late, the success page has the server ask Stripe itself.",
  },
]

/** How SalonBook settles a payment, drawn from its Express server. */
export function PaymentFlow() {
  return (
    <div className="rounded-card border bg-surface p-5 sm:p-7">
      <h4 className="font-heading text-xl font-semibold tracking-[-0.012em]">
        Never trusting the browser with “paid”
      </h4>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
        A customer can close the tab mid-payment, and a webhook can arrive late.
        SalonBook accepts confirmation by two routes that end in one check.
      </p>

      <div className="mt-6">
        <div className="grid gap-3 sm:grid-cols-2">
          {SOURCES.map((source, index) => (
            <Reveal key={source.title} delay={index * 0.1} y={12}>
              <div className="h-full rounded-lg bg-muted px-4 py-3.5">
                <p className="font-semibold">{source.title}</p>
                <p className="mt-1 text-[0.9375rem] leading-snug text-muted-foreground">
                  {source.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <svg
          viewBox="0 0 400 44"
          preserveAspectRatio="none"
          className="h-9 w-full text-foreground/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path
            className="hidden sm:block"
            vectorEffect="non-scaling-stroke"
            d="M100 0 C100 26 200 14 200 44 M300 0 C300 26 200 14 200 44"
          />
          <path
            className="sm:hidden"
            vectorEffect="non-scaling-stroke"
            d="M200 0 V44"
          />
        </svg>
        <Reveal delay={0.25} y={12}>
          <div className="rounded-lg bg-primary px-4 py-3.5 text-primary-foreground">
            <p className="font-semibold">Does the amount match the booking?</p>
            <p className="mt-1 text-[0.9375rem] leading-snug opacity-90">
              Only then is the appointment marked paid, and a payment that is
              already on record isn’t saved again.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
