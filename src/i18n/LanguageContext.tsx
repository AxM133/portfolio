import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { detectLang, dictionaries, saveLang } from './index'
import type { Lang } from './index'
import type { Dict } from './ru'

interface LanguageValue {
  lang: Lang
  t: Dict
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang)

  // Keep <html lang> in sync, so screen readers and search engines get the right language.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (next: Lang) => {
    setLangState(next)
    saveLang(next)
  }

  return <LanguageContext value={{ lang, t: dictionaries[lang], setLang }}>{children}</LanguageContext>
}

export function useLang(): LanguageValue {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLang must be used inside LanguageProvider')
  return value
}
