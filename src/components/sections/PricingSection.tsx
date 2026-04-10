import { PRICING } from '../../content/site'
import { ButtonLink } from '../ui/ButtonLink'
import { SectionShell } from '../ui/SectionShell'
import { Container } from '../ui/Container'

export function PricingSection() {
  return (
    <SectionShell
      id="pricing"
      className="bg-neutral-100 dark:bg-black"
      ariaLabelledby="pricing-heading"
    >
      <Container className="py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
            Membership
          </p>
          <h2
            id="pricing-heading"
            className="font-display mt-4 text-3xl font-bold uppercase tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl"
          >
            Pricing
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            No hidden fees. Cancel on the terms we print at the desk.
          </p>
        </div>

        <ul className="mt-14 grid gap-px bg-neutral-300 dark:bg-neutral-800 lg:grid-cols-3">
          {PRICING.map((tier) => (
            <li
              key={tier.name}
              className={`flex flex-col bg-white p-8 dark:bg-black sm:p-10 ${
                tier.highlighted ? 'ring-1 ring-inset ring-red-600 dark:ring-red-700' : ''
              }`}
            >
              {tier.highlighted ? (
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.25em] text-red-600">
                  Most popular
                </p>
              ) : (
                <span className="block min-h-[14px]" aria-hidden />
              )}
              <h3 className="font-display mt-4 text-2xl font-bold uppercase tracking-wide text-neutral-900 dark:text-white">
                {tier.name}
              </h3>
              <p className="mt-6 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-4xl font-bold text-neutral-900 dark:text-white sm:text-5xl">
                  {tier.price}
                </span>
                <span className="text-sm text-neutral-500 dark:text-neutral-500">
                  {tier.period}
                </span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-500">
                {tier.description}
              </p>
              <ul className="mt-8 flex-1 space-y-3 border-t border-neutral-200 pt-8 text-sm text-neutral-700 dark:border-neutral-800 dark:text-neutral-300">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="font-mono text-red-600" aria-hidden>
                      +
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink
                href="#enquiry"
                variant={tier.highlighted ? 'primary' : 'secondary'}
                className="mt-10 w-full"
              >
                {tier.cta}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Container>
    </SectionShell>
  )
}
