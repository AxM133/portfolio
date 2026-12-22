import type { Localized } from '../i18n'

// Everything about me. Edit the text here, not in the components.

export const profile = {
  name: 'Azim Khasanov',
  role: 'Junior Frontend Developer',
  location: { ru: 'Душанбе, Таджикистан', en: 'Dushanbe, Tajikistan' } satisfies Localized,
  email: 'azim90900@gmail.com',
  telegram: { handle: '@axm7311', url: 'https://t.me/axm7311' },
  github: 'https://github.com/AxM133',
  cvUrl: '/Azim-CV.pdf',
}

export const heroText: Localized = {
  ru: 'Делаю сайты и веб-приложения на React и TypeScript. Ищу позицию junior frontend.',
  en: 'I build websites and web apps with React and TypeScript. I am looking for a junior frontend job.',
}

export const aboutParagraphs: Localized[] = [
  {
    ru: 'Меня зовут Азим Хасанов, я живу в Душанбе. Учился на информационных системах и технологиях в РТУ МИРЭА, потом окончил курс Frontend Pro в Alif Academy.',
    en: 'My name is Azim Khasanov. I live in Dushanbe. I studied Information Systems and Technologies at RTU MIREA. Then I finished the Frontend Pro course at Alif Academy.',
  },
  {
    ru: 'В августе – сентябре 2026 я проходил стажировку в Pixel. Там я сделал сайт на WordPress с кастомной темой, а интерактивные части написал на чистом JavaScript и CSS.',
    en: 'In August and September 2026 I did an internship at Pixel. There I built a WordPress site with a custom theme. I wrote the interactive parts in plain JavaScript and CSS.',
  },
  {
    ru: 'Мой главный проект — ClassPulse. Студенты отмечают статус, а преподаватель видит прогресс группы. Его использовали на реальном уроке.',
    en: 'My main project is ClassPulse. Students mark their status, and the teacher sees the progress of the group. It was used in a real lesson.',
  },
  {
    ru: 'Ищу позицию junior frontend-разработчика. Офис в Душанбе или удалённо.',
    en: 'I am looking for a junior frontend position. Office in Dushanbe or remote.',
  },
]

export const spokenLanguages: { name: Localized; level: Localized }[] = [
  {
    name: { ru: 'Русский', en: 'Russian' },
    level: { ru: 'свободно, C2', en: 'fluent, C2' },
  },
  {
    name: { ru: 'Таджикский', en: 'Tajik' },
    level: { ru: 'A2', en: 'A2' },
  },
  {
    name: { ru: 'Английский', en: 'English' },
    level: { ru: 'A2, читаю техническую документацию', en: 'A2, I read technical documentation' },
  },
]

export const experience = [
  {
    company: 'Pixel',
    url: 'https://pixel.tj',
    role: { ru: 'Frontend Developer Intern', en: 'Frontend Developer Intern' } satisfies Localized,
    period: { ru: 'август – сентябрь 2026', en: 'August – September 2026' } satisfies Localized,
    about: {
      ru: 'IT-компания в Душанбе: системная интеграция, разработка ПО, кибербезопасность.',
      en: 'IT company in Dushanbe: system integration, software development, cybersecurity.',
    } satisfies Localized,
    points: [
      {
        ru: 'Сделал сайт cybersec.pixel.tj на WordPress с кастомной темой: hero, услуги, решения, проекты, контакты.',
        en: 'Built the cybersec.pixel.tj website on WordPress with a custom theme: hero, services, solutions, projects, contacts.',
      },
      {
        ru: 'Написал интерактив на чистом JavaScript и CSS: карточки услуг с IntersectionObserver, карусель с перетаскиванием и инерцией, сетку проектов в стиле bento с модальным окном, SVG-линию, которая рисуется при скролле.',
        en: 'Wrote the interactive parts in plain JavaScript and CSS: service cards with IntersectionObserver, a drag carousel with inertia, a bento grid of projects with a modal, an SVG line that draws on scroll.',
      },
      {
        ru: 'Подключил несколько языков (Polylang), поля ACF, формы Contact Form 7 с модальным окном и кнопку WhatsApp.',
        en: 'Set up several languages (Polylang), ACF fields, Contact Form 7 forms with a modal, and a WhatsApp button.',
      },
      {
        ru: 'Исправлял ошибки CSS-специфичности и ошибки модального окна Contact Form 7.',
        en: 'Fixed CSS specificity bugs and bugs in the Contact Form 7 modal.',
      },
      {
        ru: 'Подготовил для руководства предложение по редизайну pixel.tj (8 слайдов).',
        en: 'Prepared a redesign proposal for pixel.tj for the management (8 slides).',
      },
    ] satisfies Localized[],
  },
]

export const education = [
  {
    school: { ru: 'Alif Academy, Душанбе', en: 'Alif Academy, Dushanbe' } satisfies Localized,
    degree: { ru: 'Курс Frontend Pro', en: 'Frontend Pro course' } satisfies Localized,
    period: { ru: 'С 13 сентября 2026, окончил в декабре 2026', en: 'From 13 September 2026, finished in December 2026' } satisfies Localized,
    details: {
      ru: 'JavaScript, React, hooks, роутинг, context, формы, REST, авторизация, TypeScript, основы веб-безопасности.',
      en: 'JavaScript, React, hooks, routing, context, forms, REST, authorization, TypeScript, web security basics.',
    } satisfies Localized,
  },
  {
    school: { ru: 'РТУ МИРЭА', en: 'RTU MIREA' } satisfies Localized,
    degree: {
      ru: 'Бакалавриат, Информационные системы и технологии',
      en: "Bachelor's degree, Information Systems and Technologies",
    } satisfies Localized,
    period: { ru: 'Сентябрь 2021 – июль 2025', en: 'September 2021 – July 2025' } satisfies Localized,
    details: {
      ru: 'Диплом: приложение с распознаванием лиц (PyTorch, OpenCV).',
      en: 'Diploma project: an app with face recognition (PyTorch, OpenCV).',
    } satisfies Localized,
  },
]
