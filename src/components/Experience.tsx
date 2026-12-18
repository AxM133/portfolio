import { experience } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Experience() {
  const { lang, t } = useLang()

  return (
    <Section id="experience" title={t.sections.experience}>
      {experience.map((job) => (
        <Reveal key={job.company} className="grid gap-6 md:grid-cols-[2fr_3fr] md:gap-10">
          <div>
            <h3 className="text-xl font-semibold">
              <ExternalLink href={job.url}>{job.company}</ExternalLink>
            </h3>
            <p className="mt-1">{job.role[lang]}</p>
            <p className="text-muted">{job.period[lang]}</p>
            <p className="mt-3 text-muted">{job.about[lang]}</p>
          </div>
          <ul className="list-disc space-y-3 pl-5 marker:text-muted">
            {job.points.map((point) => (
              <li key={point.en}>{point[lang]}</li>
            ))}
          </ul>
        </Reveal>
      ))}
    </Section>
  )
}
