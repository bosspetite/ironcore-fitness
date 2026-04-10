import type { ReactNode } from 'react'

type SectionShellProps = {
  id: string
  children: ReactNode
  className?: string
  as?: 'section' | 'div'
  ariaLabelledby?: string
}

export function SectionShell({
  id,
  children,
  className = '',
  as: Tag = 'section',
  ariaLabelledby,
}: SectionShellProps) {
  return (
    <Tag
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 ${className}`}
    >
      {children}
    </Tag>
  )
}
