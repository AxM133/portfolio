import { useLang } from '../i18n/LanguageContext'
import type { Project } from '../data/projects'
import { ChipList } from './Chip'
import { ProjectLinks } from './ProjectLinks'
import { Reveal } from './Reveal'

/** A normal card for the project grid. The screenshot is optional. */
export function ProjectCard({ project }: { project: Project }) {
  const { lang, t } = useLang()
  const image = project.images?.[0]
  const kindLabel = t.projects.kind[project.kind]

  return (
    <Reveal className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line">
        {image && (
          <img
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt[lang]}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full border-b border-line object-cover object-top"
          />
        )}
        <div className="flex flex-1 flex-col gap-4 p-5">
          <div>
            {kindLabel && <p className="mb-1 text-sm text-muted">{kindLabel}</p>}
            <h4 className="text-lg font-semibold leading-snug">{project.title}</h4>
          </div>
          <p className="text-muted">{project.description[lang]}</p>
          {project.myPart && (
            <p>
              <span className="font-medium">{t.projects.myPart}: </span>
              <span className="text-muted">{project.myPart[lang]}</span>
            </p>
          )}
          <div className="mt-auto flex flex-col gap-4 pt-2">
            <ChipList items={project.stack} label={project.title} />
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}
