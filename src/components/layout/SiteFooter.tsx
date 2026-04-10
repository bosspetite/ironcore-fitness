import { NAV_LINKS, SITE } from '../../content/site'
import { Container } from '../ui/Container'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-neutral-200 bg-white py-14 text-sm text-neutral-600 dark:border-neutral-800 dark:bg-black dark:text-neutral-500">
      <Container className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-base font-semibold uppercase tracking-[0.2em] text-neutral-900 dark:text-neutral-200">
            {SITE.name}
          </p>
          <p className="mt-3 max-w-sm leading-relaxed">{SITE.tagline}</p>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
            <a
              href={SITE.whatsappHref}
              className="font-medium text-green-700 hover:text-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-green-500 dark:hover:text-green-400 dark:focus-visible:outline-white"
            >
              WhatsApp
            </a>
            <a
              href={SITE.phoneHref}
              className="font-medium text-neutral-800 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-neutral-300 dark:hover:text-white dark:focus-visible:outline-white"
            >
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="mt-1">
            <a
              href={`mailto:${SITE.email}`}
              className="hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:hover:text-white dark:focus-visible:outline-white"
            >
              {SITE.email}
            </a>
          </p>
        </div>
        <div className="flex flex-wrap gap-x-10 gap-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-neutral-600 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </Container>
      <Container className="mt-12 border-t border-neutral-200 pt-8 text-xs uppercase tracking-wider dark:border-neutral-900">
        <p>
          © {year} {SITE.name}. Lagos, Nigeria.
        </p>
      </Container>
    </footer>
  )
}
