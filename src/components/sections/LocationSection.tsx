import { HOURS, SITE } from '../../content/site'
import { ButtonLink } from '../ui/ButtonLink'
import { SectionShell } from '../ui/SectionShell'
import { Container } from '../ui/Container'

export function LocationSection() {
  return (
    <SectionShell
      id="location"
      className="bg-white dark:bg-neutral-950"
      ariaLabelledby="location-heading"
    >
      <Container className="py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
              Find us
            </p>
            <h2
              id="location-heading"
              className="font-display mt-4 text-3xl font-bold uppercase tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
            >
              Location &amp; hours
            </h2>
            <address className="mt-8 not-italic">
              <p className="text-lg font-semibold text-neutral-900 dark:text-white">
                {SITE.addressLine1}
              </p>
              <p className="mt-1 text-lg text-neutral-600 dark:text-neutral-400">
                {SITE.addressLine2}
              </p>
            </address>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-500">
              Street parking along Admiralty Way fills early on weekdays. If you
              are driving from Ikoyi or VI, budget ten minutes for the last
              stretch.
            </p>
            <p className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <a
                href={SITE.whatsappHref}
                className="text-lg font-semibold text-green-700 hover:text-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-green-500 dark:hover:text-green-400 dark:focus-visible:outline-white"
              >
                WhatsApp {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.phoneHref}
                className="text-lg font-semibold text-neutral-900 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-white dark:hover:text-red-500 dark:focus-visible:outline-white"
              >
                Call {SITE.phoneDisplay}
              </a>
            </p>
            <p className="mt-2">
              <a
                href={`mailto:${SITE.email}`}
                className="text-neutral-600 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white"
              >
                {SITE.email}
              </a>
            </p>
            <div className="mt-8">
              <ButtonLink href={SITE.mapSearchUrl} variant="secondary" external>
                Open in Google Maps
              </ButtonLink>
            </div>
          </div>

          <div className="flex flex-col gap-px overflow-hidden bg-neutral-300 dark:bg-neutral-800">
            <div className="relative aspect-[4/3] min-h-[240px] w-full sm:aspect-video sm:min-h-[280px]">
              <iframe
                title="Ironcore Fitness on Google Maps"
                src={SITE.mapEmbedUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="bg-neutral-50 p-6 dark:bg-black sm:p-8">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
                Opening hours
              </h3>
              <ul className="mt-6 divide-y divide-neutral-200 dark:divide-neutral-800">
                {HOURS.map((row) => (
                  <li
                    key={row.day}
                    className="flex flex-col gap-1 py-4 first:pt-0 sm:flex-row sm:justify-between sm:gap-4"
                  >
                    <span className="font-medium text-neutral-900 dark:text-neutral-200">
                      {row.day}
                    </span>
                    <span className="text-neutral-600 dark:text-neutral-500">
                      {row.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </SectionShell>
  )
}
