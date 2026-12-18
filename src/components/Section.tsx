import type { ReactNode } from 'react'
import { Container } from './Container'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

/** One block of the page: an anchor id, a heading and content. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 md:py-24">
      <Container>
        <Reveal>
          <h2 id={`${id}-title`} className="mb-10 text-2xl font-semibold tracking-tight md:text-3xl">
            {title}
          </h2>
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
