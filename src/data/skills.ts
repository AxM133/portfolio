import type { Localized } from '../i18n'

export interface SkillGroup {
  title: Localized
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: { ru: 'Языки', en: 'Languages' },
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'PHP', 'Python (basic)'],
  },
  {
    title: { ru: 'Фронтенд', en: 'Frontend' },
    items: ['React', 'React Router', 'React Hook Form', 'Zod', 'Angular', 'Tailwind CSS'],
  },
  {
    title: { ru: 'Данные и API', en: 'Data and API' },
    items: ['REST', 'fetch', 'Axios', 'React Query', 'Supabase'],
  },
  {
    title: { ru: 'WordPress', en: 'WordPress' },
    items: ['Custom themes', 'ACF', 'Polylang', 'Contact Form 7'],
  },
  {
    title: { ru: 'Инструменты', en: 'Tools' },
    items: ['VS Code', 'Vercel'],
  },
]
