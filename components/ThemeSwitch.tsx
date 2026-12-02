'use client'

import { useTheme } from 'next-themes'

/**
 * Both labels render on the server; CSS picks one from the `dark` class next-themes puts on
 * <html>, so there is no hydration mismatch and no "mounted" state.
 */
export default function ThemeSwitch() {
  const { setTheme, resolvedTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="rounded-sm px-1.5 py-1 font-mono text-xs text-muted transition-colors hover:text-ink"
    >
      <span className="dark:hidden">[dark]</span>
      <span className="hidden dark:inline">[light]</span>
    </button>
  )
}
