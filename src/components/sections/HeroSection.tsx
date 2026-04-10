import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { IMAGES } from '../../content/images'
import { SITE } from '../../content/site'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { RemoteImage } from '../ui/RemoteImage'

const HEADLINE = [
  { text: 'Built', muted: false },
  { text: 'through', muted: false },
  { text: 'discipline', muted: true },
] as const

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let ctx: gsap.Context | undefined
    let alive = true

    const frame = requestAnimationFrame(() => {
      if (!alive || !rootRef.current) return

      ctx = gsap.context(() => {
        const root = rootRef.current!
        const lines = root.querySelectorAll<HTMLElement>('.hero-line-inner')
        const fades = root.querySelectorAll<HTMLElement>('.hero-fade')
        const bar = root.querySelector<HTMLElement>('.hero-accent-bar')
        const bg = root.querySelector<HTMLElement>('.hero-bg')
        const scrim = root.querySelector<HTMLElement>('.hero-scrim')

        gsap.set(lines, { yPercent: 100 })
        gsap.set(fades, { y: 36 })
        gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' })
        if (bg) gsap.set(bg, { scale: 1.12 })
        if (scrim) gsap.set(scrim, { opacity: 0 })

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

        if (scrim) tl.to(scrim, { opacity: 1, duration: 0.45 })
        if (bg) {
          tl.to(
            bg,
            { scale: 1, duration: 1.55, ease: 'power2.out' },
            scrim ? '<0.05' : 0,
          )
        }
        if (bar) {
          tl.to(bar, { scaleX: 1, duration: 0.7, ease: 'power3.out' }, '-=1.25')
        }
        tl.to(
          lines,
          {
            yPercent: 0,
            duration: 0.85,
            stagger: 0.06,
            ease: 'power4.out',
          },
          '-=1',
        )
        tl.to(
          fades,
          {
            y: 0,
            duration: 0.65,
            stagger: 0.04,
            ease: 'power3.out',
          },
          '-=0.45',
        )
      }, rootRef)
    })

    return () => {
      alive = false
      cancelAnimationFrame(frame)
      ctx?.revert()
    }
  }, [])

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative flex min-h-dvh flex-col overflow-hidden border-b border-neutral-200 dark:border-neutral-800"
      aria-labelledby="hero-heading"
    >
      <RemoteImage
        className="hero-bg absolute inset-0 h-full w-full object-cover"
        src={IMAGES.hero}
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div
        className="hero-scrim pointer-events-none absolute inset-0 bg-white/90 dark:bg-black/75"
        aria-hidden
      />

      <Container className="relative z-10 flex flex-1 flex-col justify-center py-20 lg:py-28">
        <p className="hero-fade font-display text-[11px] font-semibold uppercase tracking-[0.35em] text-red-600 sm:text-xs">
          {SITE.name} · Lagos&apos; coached training floor
        </p>

        <div
          className="hero-accent-bar mt-8 h-1 w-16 bg-red-600 sm:w-24"
          aria-hidden
        />

        <h1
          id="hero-heading"
          className="font-display mt-8 max-w-5xl text-[clamp(3rem,11vw,7rem)] font-bold uppercase leading-[0.9] tracking-tight"
        >
          {HEADLINE.map((line) => (
            <span key={line.text} className="hero-line block overflow-hidden pb-[0.06em]">
              <span
                className={`hero-line-inner inline-block ${
                  line.muted
                    ? 'text-red-600 dark:text-red-500'
                    : 'text-neutral-900 dark:text-white'
                }`}
              >
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-fade mt-8 max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-xl">
          Strength · Fat loss · Personal coaching on Admiralty Way, Lekki
          Phase 1. Barbells, racks, and coaches who stay on the floor with
          you—not behind a glass wall.
        </p>

        <div className="hero-fade mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <ButtonLink href="#enquiry">Join now</ButtonLink>
          <ButtonLink href="#programs" variant="secondary">
            View programs
          </ButtonLink>
        </div>

        <p className="hero-fade mt-12 max-w-lg border-l-2 border-red-600 pl-5 text-sm font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          Walk-ins by appointment · Desk opens 6:00 weekdays
        </p>
      </Container>
    </section>
  )
}
