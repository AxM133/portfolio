import { featuredProjects, projects } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { FeaturedProject } from './FeaturedProject'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Projects() {
  const { t } = useLang()

  return (
    <Section id="projects" title={t.sections.projects}>
      <Reveal>
        <h3 className="sr-only">{t.projects.featured}</h3>
      </Reveal>
      <div className="space-y-6">
        {featuredProjects.map((project) => (
          <FeaturedProject key={project.slug} project={project} />
        ))}
      </div>

      <Reveal>
        <h3 className="mb-6 mt-16 text-xl font-semibold">{t.projects.other}</h3>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  )
}
