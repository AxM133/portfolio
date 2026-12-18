import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { Container } from './Container'

export function Footer() {
  const { lang, t } = useLang()

  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <Container className="flex flex-wrap justify-between gap-2">
        <p>
          © {new Date().getFullYear()} {t.footer.rights}
        </p>
        <p>{profile.location[lang]}</p>
      </Container>
    </footer>
  )
}
