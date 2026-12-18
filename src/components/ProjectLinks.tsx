import { useLang } from '../i18n/LanguageContext'
import type { Project } from '../data/projects'
import { ExternalLink } from './ExternalLink'

/** Links of one project. Only the links that exist are shown. */
export function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLang()
  const { links, title } = project

  const items = [
    { href: links.marketplace, label: t.projects.marketplace },
    { href: links.site, label: t.projects.site },
    { href: links.demo, label: t.projects.demo },
    { href: links.github, label: t.projects.github },
  ]

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {items.map(
        (item) =>
          item.href && (
            <li key={item.label}>
              <ExternalLink href={item.href}>
                {item.label}
                <span className="sr-only"> — {title}</span>
              </ExternalLink>
            </li>
          ),
      )}
      {!links.github && (
        <li className="text-muted">{t.projects.noCode}</li>
      )}
    </ul>
  )
}
