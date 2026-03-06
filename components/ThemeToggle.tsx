'use client'

const THEME_KEY = 'theme'

function setTheme(isDark: boolean) {
  const html = document.documentElement
  if (isDark) {
    html.classList.add('dark')
    localStorage.setItem(THEME_KEY, 'dark')
  } else {
    html.classList.remove('dark')
    localStorage.setItem(THEME_KEY, 'light')
  }
}

export function ThemeToggle() {
  const handleClick = () => {
    const isDark = document.documentElement.classList.contains('dark')
    setTheme(!isDark)
  }

  return (
    <button
      type="button"
      role="button"
      aria-label="Toggle dark mode"
      onClick={handleClick}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-foreground hover:bg-card hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
    >
      {/* Sun: visible in dark mode (click to switch to light) */}
      <span className="hidden dark:block" aria-hidden>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </span>
      {/* Moon: visible in light mode (click to switch to dark) */}
      <span className="block dark:hidden" aria-hidden>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </span>
    </button>
  )
}
