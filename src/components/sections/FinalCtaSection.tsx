import { IMAGES } from '../../content/images'
import { SITE } from '../../content/site'
import { EnquiryForm } from '../forms/EnquiryForm'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { RemoteImage } from '../ui/RemoteImage'
import { SectionShell } from '../ui/SectionShell'

export function FinalCtaSection() {
  return (
    <SectionShell
      id="enquiry"
      className="scroll-mt-24 border-b-0 border-t-0 bg-neutral-100 dark:bg-black"
      ariaLabelledby="enquiry-heading"
    >
      <Container className="py-16 lg:py-28">
        <div className="relative overflow-hidden border border-neutral-200 dark:border-neutral-800">
          <RemoteImage
            src={IMAGES.ctaBand}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30 dark:opacity-25"
            loading="lazy"
            decoding="async"
          />
          <div
            className="absolute inset-0 bg-white/90 dark:bg-black/88"
            aria-hidden
          />

          <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
                Join ironcore
              </p>
              <h2
                id="enquiry-heading"
                className="font-display mt-4 text-3xl font-bold uppercase leading-tight tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl"
              >
                Your journey starts here.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-600 dark:text-neutral-500">
                Send an enquiry—we read every message. Or WhatsApp / call /
                email if you want to talk first.
              </p>
              <div className="mt-8 flex flex-col gap-3 border-t border-neutral-200 pt-8 dark:border-neutral-800">
                <ButtonLink
                  href={SITE.whatsappHref}
                  variant="primary"
                  className="w-full sm:w-auto"
                  external
                  ariaLabel="Chat on WhatsApp"
                >
                  WhatsApp {SITE.phoneDisplay}
                </ButtonLink>
                <ButtonLink
                  href={SITE.phoneHref}
                  variant="inverse"
                  className="w-full sm:w-auto"
                  ariaLabel={`Call ${SITE.phoneDisplay}`}
                >
                  Call {SITE.phoneDisplay}
                </ButtonLink>
                <ButtonLink
                  href={`mailto:${SITE.email}?subject=Join%20Ironcore`}
                  variant="secondary"
                  className="w-full sm:w-auto"
                  ariaLabel={`Email ${SITE.email}`}
                >
                  Email {SITE.email}
                </ButtonLink>
              </div>
            </div>
            <div className="border-t border-neutral-200 pt-10 dark:border-neutral-800 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </Container>
    </SectionShell>
  )
}
