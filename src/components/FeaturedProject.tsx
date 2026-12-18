import { useLang } from '../i18n/LanguageContext'
import type { Project } from '../data/projects'
import { ChipList } from './Chip'
import { ProjectLinks } from './ProjectLinks'
import { Reveal } from './Reveal'

/** A big card at the top of the projects section. */
export function FeaturedProject({ project }: { project: Project }) {
  const { lang, t } = useLang()
  const kindLabel = t.projects.kind[project.kind]
  const images = project.images ?? []

  return (
    <Reveal>
      <article className="grid gap-8 rounded-lg border border-line p-6 md:p-8 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <div>
            {kindLabel && <p className="mb-1 text-sm text-muted">{kindLabel}</p>}
            <h4 className="text-2xl font-semibold tracking-tight">{project.title}</h4>
          </div>
          <p className="text-lg">{project.description[lang]}</p>
          {project.details && (
            <ul className="list-disc space-y-2 pl-5 text-muted marker:text-muted">
              {project.details.map((item) => (
                <li key={item.en}>{item[lang]}</li>
              ))}
            </ul>
          )}
          <div className="mt-auto flex flex-col gap-4 pt-2">
            <ChipList items={project.stack} label={project.title} />
            <ProjectLinks project={project} />
          </div>
        </div>

        {images.length > 0 && (
          <div className="flex items-start gap-3 self-start rounded-md border border-line bg-surface p-3">
            {images.map((image) => (
              <img
                key={image.src}
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt[lang]}
                loading="lazy"
                decoding="async"
                // Equal heights: the wider the picture, the more space it gets.
                style={{ flex: `${image.width / image.height} 1 0%` }}
                className="h-auto min-w-0 rounded border border-line"
              />
            ))}
          </div>
        )}
      </article>
    </Reveal>
  )
}
