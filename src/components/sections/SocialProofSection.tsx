import { IMAGES } from '../../content/images'
import { SOCIAL_STATS, TESTIMONIALS } from '../../content/site'
import { Container } from '../ui/Container'
import { RemoteImage } from '../ui/RemoteImage'
import { SectionShell } from '../ui/SectionShell'

export function SocialProofSection() {
  return (
    <SectionShell
      id="social-proof"
      className="bg-neutral-100 dark:bg-black"
      ariaLabelledby="social-proof-heading"
    >
      <Container className="py-16 lg:py-24">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2
            id="social-proof-heading"
            className="font-display max-w-xl text-3xl font-bold uppercase leading-tight tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-5xl"
          >
            Lagos trains here.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-500 lg:text-right">
            Numbers we can explain if you ask at the desk—members coached, years
            on Admiralty Way, coaches on the floor every shift.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-px bg-neutral-300 dark:bg-neutral-800 lg:grid-cols-4">
          {SOCIAL_STATS.map((item) => (
            <li
              key={item.label}
              className="bg-white px-6 py-10 dark:bg-black sm:px-8 lg:py-12"
            >
              <p className="font-display text-4xl font-bold text-neutral-900 dark:text-white sm:text-5xl">
                {item.value}
              </p>
              <p className="mt-3 max-w-[12rem] text-xs font-medium uppercase tracking-[0.15em] text-neutral-500 dark:text-neutral-500">
                {item.label}
              </p>
            </li>
          ))}
        </ul>

        <div className="relative mt-12 h-56 w-full overflow-hidden sm:h-72 lg:h-80">
          <RemoteImage
            src={IMAGES.socialStrip}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div
            className="absolute inset-0 bg-neutral-900/25 dark:bg-black/40"
            aria-hidden
          />
          <p className="absolute bottom-6 left-6 max-w-xs border border-white/40 bg-black/50 px-3 py-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">
            Ironcore floor · racks · conditioning
          </p>
        </div>

        <div className="mt-16 border-t border-neutral-200 pt-16 dark:border-neutral-800">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
            What members say
          </p>
          <ul className="mt-10 grid gap-12 lg:grid-cols-3 lg:gap-8">
            {TESTIMONIALS.map((t) => (
              <li
                key={t.name}
                className="border-t border-neutral-200 pt-8 dark:border-neutral-800"
              >
                <blockquote className="text-base leading-relaxed text-neutral-800 dark:text-neutral-200 sm:text-lg">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-neutral-500 dark:text-neutral-500">
                  <span className="font-semibold text-neutral-900 dark:text-neutral-300">
                    {t.name}
                  </span>
                  <span className="mx-2 text-neutral-400 dark:text-neutral-600">
                    ·
                  </span>
                  {t.detail}
                </figcaption>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </SectionShell>
  )
}
