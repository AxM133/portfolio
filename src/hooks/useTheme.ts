import { useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

function hasSavedChoice(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null
  } catch {
    return false
  }
}

/**
 * Light/dark theme. The first value is set before React starts
 * (see the small script in index.html), so here we only read the <html> class.
 */
export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  // If the visitor never chose a theme, follow the system setting when it changes.
  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event: MediaQueryListEvent) => {
      if (hasSavedChoice()) return
      document.documentElement.classList.toggle('dark', event.matches)
      setDark(event.matches)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    setDark(next)
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')
    } catch {
      // Ignore: the choice just will not be remembered.
    }
  }

  return { dark, toggle }
}
