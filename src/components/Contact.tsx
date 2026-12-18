import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Contact() {
  const { t } = useLang()

  return (
    <Section id="contact" title={t.sections.contact}>
      <Reveal>
        <p className="max-w-2xl text-lg">{t.contact.lead}</p>
        <dl className="mt-8 max-w-xl divide-y divide-line border-y border-line">
          <div className="flex flex-wrap justify-between gap-x-6 py-3">
            <dt className="text-muted">{t.contact.email}</dt>
            <dd>
              <a
                href={`mailto:${profile.email}`}
                className="text-accent underline-offset-4 transition-colors duration-150 hover:text-accent-hover hover:underline"
              >
                {profile.email}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-6 py-3">
            <dt className="text-muted">{t.contact.telegram}</dt>
            <dd>
              <ExternalLink href={profile.telegram.url}>{profile.telegram.handle}</ExternalLink>
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-6 py-3">
            <dt className="text-muted">{t.contact.github}</dt>
            <dd>
              <ExternalLink href={profile.github}>github.com/AxM133</ExternalLink>
            </dd>
          </div>
        </dl>
      </Reveal>
    </Section>
  )
}
