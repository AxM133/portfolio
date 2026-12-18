import { en } from './en'
import { ru } from './ru'
import type { Dict } from './ru'

export type Lang = 'ru' | 'en'

/** A text that exists in both languages. Used in src/data. */
export interface Localized {
  ru: string
  en: string
}

export const dictionaries: Record<Lang, Dict> = { ru, en }

const STORAGE_KEY = 'lang'

/** Saved choice first. Otherwise: Russian browser -> RU, anything else -> EN. */
export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'ru' || saved === 'en') return saved
  } catch {
    // localStorage can be blocked. We just use the browser language.
  }
  return navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en'
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Ignore: the choice just will not be remembered.
  }
}
