import type { Localized } from '../i18n'

// How to add a project: copy one object below, change the fields, put it in the right array.
// Details are in README.md.

/** personal: no badge. The other kinds show a small text badge. */
export type ProjectKind = 'personal' | 'study' | 'mockup' | 'team' | 'company'

export interface ProjectImage {
  src: string // path inside /public, for example /projects/<slug>/cover.jpg
  width: number
  height: number
  alt: Localized
}

export interface Project {
  slug: string
  title: string
  kind: ProjectKind
  description: Localized
  /** Longer list, used on the big cards only. */
  details?: Localized[]
  /** Team projects: what exactly I did. */
  myPart?: Localized
  stack: string[]
  links: {
    github?: string
    demo?: string
    site?: string
    marketplace?: string
  }
  images?: ProjectImage[]
}

// ---------- Big cards at the top ----------

export const featuredProjects: Project[] = [
  {
    slug: 'class-pulse',
    title: 'ClassPulse',
    kind: 'personal',
    description: {
      ru: 'Инструмент для урока программирования: студенты отмечают статус, а преподаватель видит прогресс группы в реальном времени. Использовался на реальном уроке.',
      en: 'A tool for a programming lesson. Students mark their status, and the teacher sees the progress of the group in real time. It was used in a real lesson.',
    },
    details: [
      {
        ru: 'Веб-приложение: React, TypeScript, Tailwind CSS, React Router, Supabase realtime.',
        en: 'Web app: React, TypeScript, Tailwind CSS, React Router, Supabase realtime.',
      },
      {
        ru: 'Расширение VS Code с боковой панелью: определяет активность студента по правкам файлов, есть кнопка «Готово». Не читает код студента.',
        en: 'VS Code extension with a side panel. It detects student activity by file edits and has a Done button. It does not read the student code.',
      },
      {
        ru: 'Опубликовано в VS Code Marketplace. Позже добавлен веб-кабинет администратора академии: курсы, планы тем, аналитика.',
        en: 'Published in the VS Code Marketplace. Later I added a web dashboard for academy admins: courses, topic plans, analytics.',
      },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'Supabase', 'VS Code Extension API'],
    links: {
      marketplace: 'https://marketplace.visualstudio.com/items?itemName=axm-classpulse.classpulse',
    },
    images: [
      {
        src: '/projects/class-pulse/teacher.jpg',
        width: 640,
        height: 1300,
        alt: {
          ru: 'Панель преподавателя в VS Code: код сессии и список студентов со статусами «Пишет», «Неактивен», «Готово».',
          en: 'Teacher panel in VS Code: session code and a list of students with the statuses Writing, Inactive and Done.',
        },
      },
      {
        src: '/projects/class-pulse/student.jpg',
        width: 640,
        height: 744,
        alt: {
          ru: 'Панель студента в VS Code: статус «Пишет» и кнопка «Готово».',
          en: 'Student panel in VS Code: the status Writing and a Done button.',
        },
      },
    ],
  },
  {
    slug: 'pixel-cybersec',
    title: 'cybersec.pixel.tj',
    kind: 'company',
    description: {
      ru: 'Сайт на WordPress с кастомной темой, который я сделал на стажировке в Pixel: hero, услуги, решения, проекты, контакты.',
      en: 'A WordPress site with a custom theme. I built it during my internship at Pixel: hero, services, solutions, projects, contacts.',
    },
    details: [
      {
        ru: 'Интерактив на чистом JavaScript и CSS: карточки услуг с IntersectionObserver, карусель с перетаскиванием и инерцией, сетка проектов с модальным окном, SVG-линия, которая рисуется при скролле.',
        en: 'Interactive parts in plain JavaScript and CSS: service cards with IntersectionObserver, a drag carousel with inertia, a project grid with a modal, an SVG line that draws on scroll.',
      },
      {
        ru: 'Несколько языков (Polylang), поля ACF, формы Contact Form 7 с модальным окном, кнопка WhatsApp.',
        en: 'Several languages (Polylang), ACF fields, Contact Form 7 forms with a modal, a WhatsApp button.',
      },
    ],
    stack: ['WordPress', 'JavaScript', 'CSS', 'ACF', 'Polylang', 'Contact Form 7'],
    links: { site: 'https://cybersec.pixel.tj' },
  },
]

// ---------- Grid: my own ideas first, then study projects, then team projects ----------

export const projects: Project[] = [
  {
    slug: 'guess-how-many',
    title: 'Угадай сумму / Guess the Sum',
    kind: 'personal',
    description: {
      ru: 'Сайт-конкурс для коробки пожертвований alif academy: участник называет сумму денег в коробке, побеждает самый точный ответ. Есть 3D-коробка, подтверждение номера через Telegram-бота и админ-панель.',
      en: 'A contest site for the donation box of alif academy. A visitor guesses how much money is in the box, and the closest answer wins. It has a 3D box, phone check with a Telegram bot, and an admin panel.',
    },
    stack: ['React', 'Three.js', 'Tailwind CSS', 'Express', 'PostgreSQL', 'Telegram Bot API'],
    links: {
      github: 'https://github.com/AxM133/Guess-How-Many---site',
      demo: 'https://guess-how-many-site.vercel.app',
    },
    images: [
      {
        src: '/projects/guess-how-many/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница конкурса: заголовок, обратный отсчёт и 3D-модель коробки с деньгами.',
          en: 'Home page of the contest: a title, a countdown and a 3D model of the box with money.',
        },
      },
    ],
  },
  {
    slug: 'site-todo',
    title: 'TODO App',
    kind: 'personal',
    description: {
      ru: 'Список задач: добавление, удаление, фильтры, задачи сохраняются для пользователя. Есть светлая и тёмная тема и адаптивная вёрстка.',
      en: 'A to-do list: add and delete tasks, filters. Tasks are saved for each user. It has a light and a dark theme and a responsive layout.',
    },
    stack: ['React', 'TypeScript', 'Zustand', 'Tailwind CSS', 'Vite'],
    links: {
      github: 'https://github.com/AxM133/site-todo',
      demo: 'https://site-todo-pi.vercel.app',
    },
    images: [
      {
        src: '/projects/site-todo/cover.jpg',
        width: 960,
        height: 495,
        alt: {
          ru: 'Приложение со списком задач в светлой теме: поле ввода, фильтры и две задачи.',
          en: 'The to-do app in the light theme: an input, filters and two tasks.',
        },
      },
    ],
  },
  {
    slug: 'sorting-visualizer',
    title: 'Sorting Visualizer',
    kind: 'personal',
    description: {
      ru: 'Показывает, как работают пузырьковая сортировка, быстрая сортировка и сортировка слиянием. Можно менять размер массива и скорость, рядом описание алгоритма и его сложность.',
      en: 'Shows how bubble sort, quick sort and merge sort work. You can change the array size and the speed. Next to it there is a description of the algorithm and its complexity.',
    },
    stack: ['React', 'JavaScript', 'Vite', 'CSS'],
    links: {
      github: 'https://github.com/AxM133/Sorting-Visualizer',
      demo: 'https://sorting-visualizer-beta-beryl.vercel.app',
    },
    images: [
      {
        src: '/projects/sorting-visualizer/cover.jpg',
        width: 960,
        height: 562,
        alt: {
          ru: 'Визуализатор сортировок: столбики массива, кнопки алгоритмов и панель с описанием.',
          en: 'The sorting visualizer: array bars, algorithm buttons and a panel with a description.',
        },
      },
    ],
  },
  {
    slug: 'pixel-art-maker',
    title: 'Pixel Art Maker',
    kind: 'personal',
    description: {
      ru: 'Редактор пиксель-арта: размер холста до 64×64, карандаш, ластик, пипетка, выбор цвета и скачивание рисунка в PNG.',
      en: 'A pixel art editor: canvas up to 64×64, pencil, eraser, color picker, and download of the drawing as PNG.',
    },
    stack: ['React', 'JavaScript', 'Vite', 'Canvas API', 'CSS'],
    links: {
      github: 'https://github.com/AxM133/pixel-art-maker',
      demo: 'https://pixel-art-maker-tawny.vercel.app',
    },
    images: [
      {
        src: '/projects/pixel-art-maker/cover.jpg',
        width: 960,
        height: 512,
        alt: {
          ru: 'Стартовый экран редактора: выбор размера холста.',
          en: 'Start screen of the editor: choose the canvas size.',
        },
      },
    ],
  },
  {
    slug: 'cinezone-react',
    title: 'CineZone',
    kind: 'personal',
    description: {
      ru: 'Поиск фильмов через OMDb API. Подробности открываются в модальном окне, избранное хранится в localStorage.',
      en: 'Movie search with the OMDb API. Details open in a modal, and favorites are saved in localStorage.',
    },
    stack: ['React', 'JavaScript', 'Vite', 'OMDb API', 'CSS'],
    links: {
      github: 'https://github.com/AxM133/cinezone-react',
      demo: 'https://cinezone-react.vercel.app',
    },
    images: [
      {
        src: '/projects/cinezone-react/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Результаты поиска «batman» в CineZone: сетка постеров фильмов с названиями и годами.',
          en: 'CineZone search results for “batman”: a grid of movie posters with titles and years.',
        },
      },
    ],
  },
  {
    slug: 'signy',
    title: 'Signy',
    kind: 'mockup',
    description: {
      ru: 'Многостраничный сайт сервиса электронных подписей по готовым макетам: тарифы, блог с фильтрами, FAQ, видео, формы с валидацией. Бэкенда нет, данные приходят из мока с задержкой.',
      en: 'A multi-page site for an e-signature service, built from ready designs: pricing, a blog with filters, FAQ, video, forms with validation. There is no backend. Data comes from a mock with a delay.',
    },
    stack: ['React', 'TypeScript', 'React Router', 'TanStack Query', 'React Hook Form', 'Zod', 'Tailwind CSS', 'Motion'],
    links: {
      github: 'https://github.com/AxM133/signy',
      demo: 'https://signy-ten.vercel.app',
    },
    images: [
      {
        src: '/projects/signy/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница сайта Signy: заголовок про цифровой документооборот и кнопка «Попробовать бесплатно».',
          en: 'Home page of the Signy site: a title about digital document flow and a Try for free button.',
        },
      },
    ],
  },
  {
    slug: 'inst-room',
    title: 'Inst room',
    kind: 'mockup',
    description: {
      ru: 'Интернет-магазин инструмента по макету из Figma: 18 страниц, формы входа, регистрации и оформления заказа в 3 шага. Корзина, избранное и сравнение хранятся в localStorage.',
      en: 'An online tool store built from a Figma design: 18 pages, login and sign-up forms, and a 3-step checkout. Cart, favorites and comparison are kept in localStorage.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'React Hook Form'],
    links: {
      github: 'https://github.com/AxM133/inst-room',
      demo: 'https://inst-room-ts.vercel.app/',
    },
    images: [
      {
        src: '/projects/inst-room/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница магазина инструмента: шапка с поиском, баннеры и подборки товаров.',
          en: 'Home page of the tool store: a header with search, banners and product rows.',
        },
      },
    ],
  },
  {
    slug: 'finsweet-agency',
    title: 'Finsweet Agency',
    kind: 'study',
    description: {
      ru: 'Сайт IT-агентства по готовым макетам: 10 страниц, формы с валидацией, загрузка данных с кэшем из локального mock-API, анимации с учётом prefers-reduced-motion.',
      en: 'A website for an IT agency, built from ready designs: 10 pages, forms with validation, cached data loading from a local mock API, and animations that respect prefers-reduced-motion.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Zod', 'Motion'],
    links: {
      github: 'https://github.com/AxM133/Finsweet-Agency',
      demo: 'https://finsweet-agency-one.vercel.app',
    },
    images: [
      {
        src: '/projects/finsweet-agency/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница сайта агентства: заголовок «Transform Your Idea into Reality» и кнопка.',
          en: 'Home page of the agency site: the title “Transform Your Idea into Reality” and a button.',
        },
      },
    ],
  },
  {
    slug: 'gifts-merch',
    title: 'Gifts & Merch',
    kind: 'study',
    description: {
      ru: 'Магазин подарков и мерча по макету Figma с небольшим локальным бэкендом на Express. Ответы API проверяются схемами Zod, есть тесты на Vitest.',
      en: 'A gifts and merch store built from a Figma design, with a small local backend on Express. API responses are checked with Zod schemas. There are tests with Vitest.',
    },
    stack: ['React', 'Tailwind CSS', 'React Router', 'Express', 'Zod', 'Vitest'],
    links: {
      github: 'https://github.com/AxM133/gifts-merch',
      demo: 'https://gifts-merch-dusky.vercel.app',
    },
    images: [
      {
        src: '/projects/gifts-merch/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница магазина подарков: баннер со скидкой и блок «Самое популярное».',
          en: 'Home page of the gifts store: a discount banner and a block of popular items.',
        },
      },
    ],
  },
  {
    slug: 'okey-post',
    title: 'OkeyPost',
    kind: 'study',
    description: {
      ru: 'Сайт сервиса доставки посылок из Великобритании по макету Figma. Формы (расчёт доставки, подписка), страницы с заказами и посылками, код разложен по Feature-Sliced Design.',
      en: 'A website for a parcel delivery service from the UK, built from a Figma design. Forms (delivery price, subscription), pages with orders and parcels. The code follows Feature-Sliced Design.',
    },
    stack: ['React', 'Tailwind CSS', 'React Router', 'React Hook Form', 'Zustand', 'Axios'],
    links: { github: 'https://github.com/AxM133/Okey-Post' },
    images: [
      {
        src: '/projects/okey-post/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница OkeyPost: заголовок про доставку из Великобритании и кнопка «Получить адрес в UK».',
          en: 'Home page of OkeyPost: a title about delivery from the UK and a button to get a UK address.',
        },
      },
    ],
  },
  {
    slug: 'master-build',
    title: 'Мастер Строй / Master Build',
    kind: 'study',
    description: {
      ru: 'Сайт-магазин вымышленного производителя тротуарной плитки: каталог, калькулятор, заявка и обратный звонок. Пример структуры по Feature-Sliced Design.',
      en: 'A store site for a made-up paving tile maker: catalog, calculator, request form and callback form. An example of a Feature-Sliced Design structure.',
    },
    stack: ['React', 'Tailwind CSS', 'TanStack Query', 'React Router', 'Axios'],
    links: {
      github: 'https://github.com/AxM133/Master-Build',
      demo: 'https://master-build-nine.vercel.app',
    },
    images: [
      {
        src: '/projects/master-build/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница «Мастер Строй»: заголовок про тротуарную плитку и кнопки каталога и расчёта стоимости.',
          en: 'Home page of Master Build: a title about paving tiles and buttons for the catalog and a price calculation.',
        },
      },
    ],
  },
  {
    slug: 'dust-land',
    title: 'Dust Land',
    kind: 'study',
    description: {
      ru: 'Лендинг игры Dust Land по макету. Бренд игры принадлежит его владельцам.',
      en: 'A landing page for the game Dust Land, built from a design. The game brand belongs to its owners.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: {
      github: 'https://github.com/AxM133/dust-land',
      demo: 'https://dust-land-henna.vercel.app/',
    },
    images: [
      {
        src: '/projects/dust-land/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Лендинг игры Dust Land: заголовок «Try to survive» и кнопка регистрации в бета-тесте.',
          en: 'Dust Land game landing page: the title “Try to survive” and a beta sign-up button.',
        },
      },
    ],
  },
  {
    slug: 'food-site',
    title: 'Food Site',
    kind: 'study',
    description: {
      ru: 'Сайт меню ресторана: страницы меню и блюда, форма бронирования стола с проверкой телефона.',
      en: 'A restaurant menu site: menu and dish pages, and a table booking form with phone validation.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'React Router'],
    links: {
      github: 'https://github.com/AxM133/food-site',
      demo: 'https://food-site-livid-nu.vercel.app',
    },
    images: [
      {
        src: '/projects/food-site/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница сайта ресторана: фото интерьера и заголовок.',
          en: 'Home page of the restaurant site: a photo of the interior and a title.',
        },
      },
    ],
  },
  {
    slug: 'feather',
    title: 'Feather',
    kind: 'study',
    description: {
      ru: 'Одностраничный каталог мебели: проверка ZIP-кода доставки, корзина со счётчиком в localStorage, карусель отзывов.',
      en: 'A one-page furniture catalog: a delivery ZIP code check, a cart counter saved in localStorage, and a reviews carousel.',
    },
    stack: ['React', 'Tailwind CSS', 'Vite'],
    links: { github: 'https://github.com/AxM133/feather' },
    images: [
      {
        src: '/projects/feather/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница Feather: заголовок «Curated and Convenient» и фото комнаты.',
          en: 'Home page of Feather: the title “Curated and Convenient” and a photo of a room.',
        },
      },
    ],
  },
  {
    slug: 'funiro',
    title: 'Funiro',
    kind: 'study',
    description: {
      ru: 'Главная страница магазина мебели по макету Furniro. Одна страница, данные — заглушки.',
      en: 'The home page of a furniture store, built from the Furniro design. One page only, the data is placeholder.',
    },
    stack: ['React', 'Tailwind CSS', 'Embla Carousel', 'Vite'],
    links: {
      github: 'https://github.com/AxM133/funiro',
      demo: 'https://funiro-five-gray.vercel.app',
    },
    images: [
      {
        src: '/projects/funiro/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница Funiro: слайдер с диваном и заголовок «High-Quality Furniture Just For You».',
          en: 'Home page of Funiro: a slider with a sofa and the title “High-Quality Furniture Just For You”.',
        },
      },
    ],
  },
  {
    slug: 'oneflow',
    title: 'Oneflow Landing',
    kind: 'team',
    description: {
      ru: 'Одностраничный лендинг Oneflow по макету. Учебный проект: сверстали втроём, разделив секции страницы.',
      en: 'A one-page Oneflow landing built from a design. A study project: three of us built it and split the page sections.',
    },
    myPart: {
      ru: 'Основа проекта, шапка, подвал и первые секции страницы.',
      en: 'Project setup, header, footer and the first page sections.',
    },
    stack: ['React', 'Tailwind CSS', 'Feature-Sliced Design'],
    links: {
      github: 'https://github.com/AxM133/oneflow',
      demo: 'https://oneflow-bay.vercel.app',
    },
    images: [
      {
        src: '/projects/oneflow/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница Oneflow: заголовок «Work wonders» и две кнопки.',
          en: 'Home page of Oneflow: the title “Work wonders” and two buttons.',
        },
      },
    ],
  },
  {
    slug: 'createx-site',
    title: 'Createx Online School',
    kind: 'team',
    description: {
      ru: 'Сайт онлайн-школы Createx. Страницы поделили между участниками команды.',
      en: 'A website for the online school Createx. We split the pages between the team members.',
    },
    myPart: {
      ru: 'Основа проекта, роутинг, шапка, подвал, главная страница и страница курсов.',
      en: 'Project setup, routing, header, footer, the home page and the courses page.',
    },
    stack: ['React', 'Tailwind CSS', 'React Router'],
    links: {
      github: 'https://github.com/AxM133/Createx_site',
      demo: 'https://createx-theta.vercel.app',
    },
    images: [
      {
        src: '/projects/createx-site/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница Createx: заголовок «Enjoy studying with Createx Online Courses».',
          en: 'Home page of Createx: the title “Enjoy studying with Createx Online Courses”.',
        },
      },
    ],
  },
  {
    slug: 'worktab',
    title: 'WorkTab',
    kind: 'team',
    description: {
      ru: 'Вёрстка фриланс-биржи командой: каталог работ, заказы, профили, личный кабинет.',
      en: 'A freelance marketplace layout built by a team: works, orders, profiles, personal account.',
    },
    myPart: {
      ru: 'Главная страница, вход и регистрация, личный кабинет.',
      en: 'The home page, login and sign-up, and the personal account.',
    },
    stack: ['React', 'Tailwind CSS', 'React Router'],
    links: {
      github: 'https://github.com/AxM133/WorkTab',
      demo: 'https://work-tab.vercel.app',
    },
    images: [
      {
        src: '/projects/worktab/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница WorkTab: заголовок про услуги фрилансеров и строка поиска.',
          en: 'Home page of WorkTab: a title about freelance services and a search field.',
        },
      },
    ],
  },
  {
    slug: 'shoppe',
    title: 'Shoppe',
    kind: 'team',
    description: {
      ru: 'Интернет-магазин украшений, сделан командой. Бэкенда нет: корзина, отзывы и комментарии хранятся в браузере.',
      en: 'An online jewelry store built by a team. There is no backend: the cart, reviews and comments are saved in the browser.',
    },
    myPart: {
      ru: 'Главная страница, каталог с поиском, фильтрами и сортировкой, страница товара с отзывами, корзина, оформление заказа и блог с комментариями.',
      en: 'The home page, the catalog with search, filters and sorting, the product page with reviews, the cart, the checkout, and the blog with comments.',
    },
    stack: ['React', 'React Router', 'Tailwind CSS', 'Framer Motion'],
    links: {
      github: 'https://github.com/Shukrull101/shoppe',
      demo: 'https://shoppe-lesson.vercel.app',
    },
    images: [
      {
        src: '/projects/shoppe/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Главная страница магазина Shoppe: слайдер с серьгами и кнопка «View product».',
          en: 'Home page of the Shoppe store: a slider with earrings and a View product button.',
        },
      },
    ],
  },
  {
    slug: 'golobe',
    title: 'Golobe',
    kind: 'team',
    description: {
      ru: 'Сайт о путешествиях (перелёты и отели), сделан командой. Бэкенда нет: аккаунты хранятся в браузере, бронирования в кабинете демонстрационные.',
      en: 'A travel website (flights and stays) built by a team. There is no backend: accounts are saved in the browser, and the bookings in the account are demo data.',
    },
    myPart: {
      ru: 'Логика регистрации, входа и восстановления пароля, личный кабинет (профиль, история бронирований, карты, скачивание билета в PNG), доработки шапки и подвала.',
      en: 'Sign-up, login and password recovery logic, the personal account (profile, booking history, cards, ticket download as PNG), and changes to the header and footer.',
    },
    stack: ['React', 'React Router', 'Context API', 'CSS Modules'],
    links: {
      github: 'https://github.com/Shukrull101/golobe',
      demo: 'https://golobe-flight.vercel.app',
    },
    images: [
      {
        src: '/projects/golobe/cover.jpg',
        width: 960,
        height: 600,
        alt: {
          ru: 'Личный кабинет Golobe: обложка профиля, имя пользователя и вкладки аккаунта.',
          en: 'The Golobe personal account: a profile cover, the user name and account tabs.',
        },
      },
    ],
  },
]
