import { skillGroups, studiedInCourse } from '../data/skills'
import type { SkillItem } from '../data/skills'
import { useLang } from '../i18n/LanguageContext'
import { ChipList } from './Chip'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Skills() {
  const { lang, t } = useLang()
  const text = (item: SkillItem) => (typeof item === 'string' ? item : item[lang])

  return (
    <Section id="skills" title={t.sections.skills}>
      <Reveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title.en}>
            <h3 className="mb-3 font-medium">{group.title[lang]}</h3>
            <ChipList items={group.items.map(text)} label={group.title[lang]} />
          </div>
        ))}
      </Reveal>

      <Reveal className="mt-12">
        <div className="rounded-lg border border-line bg-surface p-5 md:p-6">
          <h3 className="font-medium">{t.skills.studied}</h3>
          <p className="mb-4 mt-1 text-muted">{t.skills.studiedNote}</p>
          <ChipList items={studiedInCourse.map(text)} label={t.skills.studied} />
        </div>
      </Reveal>
    </Section>
  )
}
