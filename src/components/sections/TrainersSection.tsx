import {
  TRAINER_PHOTOS,
  TRAINER_PHOTO_FALLBACK,
} from '../../content/images'
import { TRAINERS } from '../../content/site'
import { Container } from '../ui/Container'
import { RemoteImage } from '../ui/RemoteImage'
import { SectionShell } from '../ui/SectionShell'

export function TrainersSection() {
  return (
    <SectionShell
      id="trainers"
      className="bg-neutral-100 dark:bg-black"
      ariaLabelledby="trainers-heading"
    >
      <Container className="py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
            Meet the team
          </p>

          <h2
            id="trainers-heading"
            className="font-display mt-4 text-3xl font-bold uppercase tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl"
          >
            Our trainers
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            Coaches on the floor with you—photos updated as your roster is
            finalised.
          </p>
        </div>

        <ul className="mt-14 grid gap-px bg-neutral-300 dark:bg-neutral-800 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINERS.map((trainer) => (
            <li key={trainer.name} className="bg-white dark:bg-black">
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200 dark:bg-neutral-900">

                <RemoteImage
                  src={
                    TRAINER_PHOTOS[trainer.name] ?? TRAINER_PHOTO_FALLBACK
                  }
                  fallbackSrc={TRAINER_PHOTO_FALLBACK}
                  alt={`${trainer.name}, coach`}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />

                <div
                  className="pointer-events-none absolute inset-0 bg-neutral-900/10 dark:bg-black/20"
                  aria-hidden
                />
              </div>

              <div className="border-t border-neutral-200 p-6 dark:border-neutral-800 sm:p-8">
                <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-neutral-900 dark:text-white">
                  {trainer.name}
                </h3>

                <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-red-600">
                  {trainer.specialty}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                  {trainer.bio}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </SectionShell>
  )
}