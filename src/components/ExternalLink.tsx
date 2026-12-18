import type { ReactNode } from 'react'

interface ExternalLinkProps {
  href: string
  children: ReactNode
  className?: string
}

/** A blue text link that opens in a new tab. */
export function ExternalLink({ href, children, className = '' }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`text-accent underline-offset-4 transition-colors duration-150 hover:text-accent-hover hover:underline ${className}`}
    >
      {children}
    </a>
  )
}
