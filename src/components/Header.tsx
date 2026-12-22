import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useTheme } from '../hooks/useTheme'
import { useLang } from '../i18n/LanguageContext'
import type { Lang } from '../i18n'
import { Container } from './Container'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './icons'

const sections = ['about', 'skills', 'experience', 'projects', 'education', 'course', 'contact'] as const

const iconButton =
  'inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-fg transition-colors duration-150 hover:border-accent hover:text-accent'

export function Header() {
  const { lang, setLang, t } = useLang()
  const { dark, toggle } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const links = sections.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setMenuOpen(false)}
      className="rounded-sm py-2 text-muted transition-colors duration-150 hover:text-fg lg:py-0"
    >
      {t.nav[id]}
    </a>
  ))

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="text-lg font-semibold tracking-tight">
          {profile.name}
        </a>

        <nav aria-label={t.nav.label} className="hidden items-center gap-6 lg:flex">
          {links}
        </nav>

        <div className="flex items-center gap-2">
          <div role="group" aria-label={t.controls.language} className="flex rounded-md border border-line p-0.5">
            {(['ru', 'en'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`rounded px-2.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  lang === code ? 'bg-accent text-on-accent' : 'text-muted hover:text-fg'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-label={dark ? t.controls.toLight : t.controls.toDark}
            className={iconButton}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className={`${iconButton} lg:hidden`}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav id="mobile-menu" aria-label={t.nav.label} className="border-t border-line lg:hidden">
          <Container className="flex flex-col py-2">{links}</Container>
        </nav>
      )}
    </header>
  )
}
