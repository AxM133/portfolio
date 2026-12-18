import { courseBlocks } from '../data/course'
import { useLang } from '../i18n/LanguageContext'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Course() {
  const { lang, t } = useLang()

  return (
    <Section id="course" title={t.sections.course}>
      <Reveal>
        <p className="mb-8 max-w-2xl text-muted">{t.course.lead}</p>
        <ol className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {courseBlocks.map((block, index) => (
            <li key={block.title.en} className="flex gap-4">
              <span className="w-6 shrink-0 text-muted" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3 className="font-medium">{block.title[lang]}</h3>
                <p className="mt-1 text-muted">{block.text[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  )
}
