# Portfolio — Azim Khasanov

One-page portfolio site: Junior Frontend Developer, Dushanbe. Russian and English, light and dark theme.

Stack: Vite, React 19, TypeScript, Tailwind CSS 4. No UI kits, no animation libraries, no state libraries, no i18n library, no router.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type check + production build into dist/
npm run preview   # open the built site
npm run lint      # ESLint
```

## Structure

```
public/
  Azim-CV.pdf          CV for the "Download CV" button (made from cv/cv.html)
  og.png               image for link previews (1200×630)
  favicon.svg          blue monogram "A"
  projects/<slug>/     screenshots of projects (copied from their repositories)
cv/cv.html             source of the CV: run npm install, open in Chrome, Print → Save as PDF
src/
  data/                all content: profile.ts, skills.ts, course.ts, projects.ts
  i18n/                RU and EN dictionaries (ru.ts, en.ts), language detection, context
  hooks/useTheme.ts    light/dark theme
  components/          one small component per block of the page
  index.css            colors (CSS variables), fonts, scroll animation
index.html             meta tags, Open Graph, script that sets the theme before first paint
```

How it works, in short:

- **Content is data.** Components only show what is in `src/data/`. Texts that need two languages are objects `{ ru: '…', en: '…' }`, and a component picks `item[lang]`.
- **Language.** `LanguageContext` keeps the current language. At start: saved choice from `localStorage`, otherwise `navigator.language` (starts with `ru` → RU, else EN). It also updates `<html lang>`.
- **Theme.** Colors are CSS variables in `index.css`. The `dark` class on `<html>` swaps them, so components do not need `dark:` classes. A small script in `index.html` sets the class before the first paint. The choice is saved in `localStorage` (always inside `try/catch`).
- **Motion.** Only hover/focus transitions (150 ms) and a fade-in on scroll (`Reveal` component, `IntersectionObserver`). Everything is turned off with `prefers-reduced-motion`.

## Add a project

Open `src/data/projects.ts`, copy an object from the `projects` array and change it:

```ts
{
  slug: 'my-app',                       // also the folder name in public/projects/
  title: 'My App',
  kind: 'personal',                     // personal | study | mockup | team | company
  description: { ru: '…', en: '…' },    // 1–2 sentences
  stack: ['React', 'TypeScript'],
  links: { github: 'https://github.com/AxM133/my-app', demo: 'https://…' },
  images: [{ src: '/projects/my-app/cover.jpg', width: 960, height: 600, alt: { ru: '…', en: '…' } }], // optional
}
```

- Put real screenshots in `public/projects/<slug>/`, about 960 px wide, JPEG. Do not use design mockups. A screenshot of the live demo is fine.
- Own projects go first in the array, study projects after them, team projects last.
- Big cards at the top are in the `featuredProjects` array.
- For team projects add `myPart` and say what exactly you did.
- Review notes about which repositories are included are in [PROJECTS_REVIEW.md](PROJECTS_REVIEW.md).

## Deploy to Vercel

```bash
npx vercel          # first deploy (preview). Project name: azim-portfolio
npx vercel --prod   # production
```

Vercel detects Vite by itself: build command `npm run build`, output folder `dist`. The first run asks you to log in (`vercel login`).

After the first deploy, `index.html` must contain the real site address in `og:url` and `og:image`. Replace the address there if the domain changes.

## Small decisions

- **TypeScript 6.0, not 7.** `typescript-eslint` does not support TypeScript 7 yet. Update both together later.
- **No `eslint-plugin-jsx-a11y`.** It does not support ESLint 10 yet. Accessibility was checked with Lighthouse and by hand.
- **Fonts.** Inter Variable is self-hosted with `@fontsource-variable/inter`. The browser downloads only the subsets it needs.
- **Colors.** One accent: blue. Light: white, slate-900 / slate-600. Dark: `#0b1220`, slate-100 / slate-400. Contrast was checked for AA.
- **Project labels.** The "Study project" label is used only where the repository itself says so. Other mockup-based projects get "Built from a design". Projects without a clear origin have no label.
- **Private repositories.** A link to GitHub is shown only for public repositories. The ClassPulse repositories are private, so that card links to the VS Code Marketplace and says that the code is not on GitHub.
- **CV.** `public/Azim-CV.pdf` is a simple one-page CV made only from the facts in this site (no phone number). Replace it with your own file with the same name.
- **No phone number and no contact form** on purpose. Contacts: email, Telegram, GitHub.
- **Skills and texts** use only the facts about me. Nothing was added.
- **Past, not present.** The Pixel internship is shown as a past job (August – September 2026). Nothing on the site says that I work there now.
- **Course.** Skills learned only in the Alif Academy course are in a separate calm block with the label "Studied in the course". The section "What I learned in the course" has five short blocks. The fifth block (security, tests, tools) was built from the skills list.
- **Project screenshots.** Study projects use screenshots of the live demos (1440×900, converted to 960 px JPEG). Projects without a demo were built locally just for the screenshot.
- **Skipped on purpose.** AUREA (Jawelry-site): its repository has only a placeholder home page, so it is not on the site.
