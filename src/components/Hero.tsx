import { heroText, profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { ButtonLink } from './ButtonLink'
import { Container } from './Container'
import { Reveal } from './Reveal'

export function Hero() {
  const { lang, t } = useLang()

  return (
    <section id="top" aria-labelledby="hero-title" className="py-16 md:py-28">
      <Container>
        <Reveal>
          <p className="mb-3 text-muted">{profile.location[lang]}</p>
          <h1 id="hero-title" className="text-5xl font-semibold tracking-tight md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl font-medium text-accent md:text-2xl">{profile.role}</p>
          <p className="mt-6 max-w-2xl text-lg text-muted">{heroText[lang]}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={profile.cvUrl} variant="primary" download>
              {t.hero.downloadCv}
            </ButtonLink>
            <ButtonLink href={profile.github} external>
              {t.hero.github}
            </ButtonLink>
            <ButtonLink href="#contact">{t.hero.contact}</ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
