import type { MouseEventHandler, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'inverse'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border border-red-700 bg-red-700 text-white hover:bg-red-600 hover:border-red-600',
  secondary:
    'border border-neutral-800 bg-transparent text-neutral-900 hover:border-neutral-950 hover:bg-neutral-100 dark:border-neutral-500 dark:text-neutral-100 dark:hover:border-white dark:hover:bg-neutral-950',
  inverse:
    'border border-neutral-950 bg-neutral-950 text-white hover:bg-neutral-800 hover:border-neutral-800 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:hover:border-neutral-200',
}

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  className?: string
  ariaLabel?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
  external?: boolean
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
  ariaLabel,
  onClick,
  external,
}: ButtonLinkProps) {
  const target = external ? '_blank' : undefined
  const rel = external ? 'noopener noreferrer' : undefined

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      target={target}
      rel={rel}
      className={`inline-flex items-center justify-center rounded-none px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white ${variantClasses[variant]} ${className}`}
    >
      {children}
    </a>
  )
}
