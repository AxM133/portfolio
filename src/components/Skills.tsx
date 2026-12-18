import { skillGroups } from '../data/skills'
import { useLang } from '../i18n/LanguageContext'
import { ChipList } from './Chip'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Skills() {
  const { lang, t } = useLang()

  return (
    <Section id="skills" title={t.sections.skills}>
      <Reveal className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title.en}>
            <h3 className="mb-3 font-medium">{group.title[lang]}</h3>
            <ChipList items={group.items} label={group.title[lang]} />
          </div>
        ))}
      </Reveal>
    </Section>
  )
}
