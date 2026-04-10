import { useId, useState } from 'react'
import { NAV_LINKS, SITE } from '../../content/site'
import { ButtonLink } from '../ui/ButtonLink'
import { Container } from '../ui/Container'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <Container className="flex h-14 items-center justify-between gap-3 sm:h-16">
        <a
          href="#top"
          className="font-display text-base font-semibold uppercase tracking-[0.18em] text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-white dark:focus-visible:outline-white sm:text-lg"
        >
          {SITE.name}
        </a>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-600 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <ButtonLink href="#enquiry" variant="primary" className="py-2.5">
            Join now
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex items-center justify-center border border-neutral-300 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-800 dark:border-neutral-600 dark:text-neutral-100"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </Container>

      {open ? (
        <div
          id={menuId}
          className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2.5 text-base font-medium text-neutral-800 dark:text-neutral-200"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <ButtonLink
              href="#enquiry"
              variant="primary"
              className="mt-4 w-full"
              onClick={() => setOpen(false)}
            >
              Join now
            </ButtonLink>
          </Container>
        </div>
      ) : null}
    </header>
  )
}
