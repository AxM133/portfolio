import type { Localized } from '../i18n'

/** A skill is a plain string (names of tools) or a text in two languages. */
export type SkillItem = string | Localized

export interface SkillGroup {
  title: Localized
  items: SkillItem[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: { ru: 'Языки', en: 'Languages' },
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'PHP', 'Python (basic)'],
  },
  {
    title: { ru: 'Фреймворки и библиотеки', en: 'Frameworks and libraries' },
    items: [
      'React 19 (hooks)',
      { ru: 'React Router (declarative и data modes)', en: 'React Router (declarative and data modes)' },
      'TanStack Query',
      'Context API',
      'React Hook Form',
      'Zod',
      { ru: 'Angular (signals, services, routing, reactive forms)', en: 'Angular (signals, services, routing, reactive forms)' },
      'Tailwind CSS',
    ],
  },
  {
    title: { ru: 'Архитектура', en: 'Architecture' },
    items: ['Feature-Sliced Design (FSD)'],
  },
  {
    title: { ru: 'Данные и API', en: 'Data and APIs' },
    items: [
      'REST',
      'fetch',
      'Axios',
      'AbortController',
      { ru: 'JWT-аутентификация с httpOnly cookies', en: 'JWT authentication with httpOnly cookies' },
      'CORS',
      { ru: 'localStorage, sessionStorage и cookies', en: 'localStorage, sessionStorage and cookies' },
      'Supabase',
    ],
  },
  {
    title: { ru: 'Веб-безопасность', en: 'Web security' },
    items: ['XSS', 'CSRF', 'CSP', { ru: 'Санитизация ввода (DOMPurify)', en: 'Input sanitization (DOMPurify)' }],
  },
  {
    title: { ru: 'JavaScript и браузер', en: 'JavaScript and the browser' },
    items: [
      { ru: 'Прототипы и this', en: 'Prototypes and this' },
      { ru: 'Замыкания', en: 'Closures' },
      { ru: 'Map и Set', en: 'Map and Set' },
      { ru: 'Обработка ошибок', en: 'Error handling' },
      { ru: 'Event loop и промисы', en: 'Event loop and promises' },
      { ru: 'События DOM', en: 'DOM events' },
      { ru: 'Рендеринг (reflow, repaint)', en: 'Rendering (reflow, repaint)' },
    ],
  },
  {
    title: { ru: 'TypeScript', en: 'TypeScript' },
    items: [
      { ru: 'Interfaces и types', en: 'Interfaces and types' },
      'Generics',
      'Utility types',
    ],
  },
  {
    title: { ru: 'CMS', en: 'CMS' },
    items: [
      { ru: 'WordPress (кастомные темы)', en: 'WordPress (custom themes)' },
      'ACF',
      'Polylang',
      'Contact Form 7',
    ],
  },
  {
    title: { ru: 'Инструменты', en: 'Tools' },
    items: [
      {
        ru: 'Git и GitHub (ветки, pull requests, merge-конфликты)',
        en: 'Git and GitHub (branches, pull requests, merge conflicts)',
      },
      'ESLint',
      'Prettier',
      'VS Code',
      'Vercel',
    ],
  },
]

/** Things I studied in the Alif Academy course. Shown in a calmer block with an honest label. */
export const studiedInCourse: SkillItem[] = [
  { ru: 'Next.js (App Router, основы SSR и SSG)', en: 'Next.js (App Router, SSR and SSG basics)' },
  'Zustand',
  { ru: 'Vitest и React Testing Library', en: 'Vitest and React Testing Library' },
  'Husky',
  'lint-staged',
  'commitlint',
]
