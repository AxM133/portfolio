import { education } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Education() {
  const { lang, t } = useLang()

  return (
    <Section id="education" title={t.sections.education}>
      <div className="divide-y divide-line">
        {education.map((item) => (
          <Reveal key={item.school.en} className="grid gap-2 py-6 first:pt-0 last:pb-0 md:grid-cols-[2fr_3fr] md:gap-10">
            <div>
              <h3 className="text-xl font-semibold">{item.school[lang]}</h3>
              <p className="text-muted">{item.period[lang]}</p>
            </div>
            <div>
              <p className="font-medium">{item.degree[lang]}</p>
              <p className="mt-1 text-muted">{item.details[lang]}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
