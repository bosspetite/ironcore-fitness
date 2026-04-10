import { useTheme } from '../../context/ThemeContext'

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  )
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className="relative inline-flex h-9 w-14 shrink-0 items-center rounded-full border-2 border-neutral-400 bg-neutral-200 p-0.5 transition-colors dark:border-neutral-600 dark:bg-neutral-800"
    >
      <span
        className={`absolute left-0.5 top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-amber-500 shadow-sm transition-transform duration-200 ease-out dark:bg-neutral-900 dark:text-amber-200 ${
          dark ? 'translate-x-[1.5rem]' : 'translate-x-0'
        }`}
      >
        {dark ? <MoonIcon /> : <SunIcon />}
      </span>
      <span className="sr-only">{dark ? 'Dark mode on' : 'Light mode on'}</span>
    </button>
  )
}
