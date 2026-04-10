import { IMAGES } from '../../content/images'
import { PROGRAMS } from '../../content/site'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { RemoteImage } from '../ui/RemoteImage'
import { SectionShell } from '../ui/SectionShell'

export function ProgramsSection() {
  return (
    <SectionShell
      id="programs"
      className="bg-white dark:bg-neutral-950"
      ariaLabelledby="programs-heading"
    >
      <Container className="py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div className="flex flex-col gap-4 lg:sticky lg:top-24">
            <div className="relative min-h-[260px] overflow-hidden sm:min-h-[320px] lg:min-h-[360px]">
              <RemoteImage
                src={IMAGES.programs}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div
                className="absolute inset-0 bg-neutral-900/15 dark:bg-black/30"
                aria-hidden
              />
            </div>
            <div className="relative min-h-[220px] overflow-hidden sm:min-h-[260px]">
              <RemoteImage
                src={IMAGES.programsSecondary}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div
                className="absolute inset-0 bg-neutral-900/15 dark:bg-black/30"
                aria-hidden
              />
            </div>
          </div>

          <div>
            <div className="border-b border-neutral-200 pb-10 dark:border-neutral-800">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
                Our programs
              </p>
              <h2
                id="programs-heading"
                className="font-display mt-4 text-3xl font-bold uppercase tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl"
              >
                What we offer
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
                Three tracks. One standard of coaching. Pick the goal—we build
                the week.
              </p>
            </div>

            <ol className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {PROGRAMS.map((program) => (
                <li
                  key={program.code}
                  className="grid gap-6 py-10 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-8 sm:py-12"
                >
                  <span
                    className="font-display text-4xl font-bold leading-none text-neutral-300 dark:text-neutral-700 sm:text-5xl"
                    aria-hidden
                  >
                    {program.code}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-neutral-900 dark:text-white sm:text-2xl">
                        {program.title}
                      </h3>
                      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                        {program.level}
                      </span>
                    </div>
                    <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
                      {program.description}
                    </p>
                    <div className="mt-6">
                      <ButtonLink
                        href="#enquiry"
                        variant="secondary"
                        className="w-full sm:w-auto"
                      >
                        Get started
                      </ButtonLink>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </SectionShell>
  )
}
