import type { Localized } from '../i18n'

// What I learned in the Alif Academy course (Frontend Pro). Short blocks, only real topics.

export interface CourseBlock {
  title: Localized
  text: Localized
}

export const courseBlocks: CourseBlock[] = [
  {
    title: { ru: 'JavaScript в глубину', en: 'JavaScript in depth' },
    text: {
      ru: 'Прототипы, this, классы, коллекции, обработка ошибок, event loop и промисы.',
      en: 'Prototypes, this, classes, collections, error handling, event loop and promises.',
    },
  },
  {
    title: { ru: 'React', en: 'React' },
    text: {
      ru: 'Hooks, роутинг, context, Zustand, формы с React Hook Form и Zod. Основы Next.js.',
      en: 'Hooks, routing, context, Zustand, forms with React Hook Form and Zod. Next.js basics.',
    },
  },
  {
    title: { ru: 'Работа с API', en: 'Working with APIs' },
    text: {
      ru: 'fetch, Axios, TanStack Query, JWT, cookies и хранилища браузера.',
      en: 'fetch, Axios, TanStack Query, JWT, cookies and browser storage.',
    },
  },
  {
    title: { ru: 'TypeScript', en: 'TypeScript' },
    text: {
      ru: 'Types, interfaces, generics, utility types.',
      en: 'Types, interfaces, generics, utility types.',
    },
  },
  {
    title: { ru: 'Безопасность, тесты и инструменты', en: 'Security, tests and tools' },
    text: {
      ru: 'XSS, CSRF, CSP, DOMPurify. Vitest и React Testing Library. Husky, lint-staged, commitlint.',
      en: 'XSS, CSRF, CSP, DOMPurify. Vitest and React Testing Library. Husky, lint-staged, commitlint.',
    },
  },
]
