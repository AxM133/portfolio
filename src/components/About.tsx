import { aboutParagraphs, spokenLanguages } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function About() {
  const { lang, t } = useLang()

  return (
    <Section id="about" title={t.sections.about}>
      <Reveal className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <div className="space-y-4 text-lg">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph.en}>{paragraph[lang]}</p>
          ))}
        </div>

        <div>
          <h3 className="mb-3 font-medium">{t.about.languages}</h3>
          <dl className="divide-y divide-line border-y border-line">
            {spokenLanguages.map((language) => (
              <div key={language.name.en} className="flex flex-wrap justify-between gap-x-4 py-3">
                <dt>{language.name[lang]}</dt>
                <dd className="text-muted">{language.level[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </Section>
  )
}
