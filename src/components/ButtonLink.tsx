import type { ReactNode } from 'react'

interface ButtonLinkProps {
  href: string
  variant?: 'primary' | 'secondary'
  external?: boolean
  download?: boolean
  children: ReactNode
}

const base =
  'inline-flex items-center justify-center rounded-md px-5 py-2.5 font-medium transition-colors duration-150'

const variants = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'border border-line text-fg hover:border-accent hover:text-accent',
}

/** A link that looks like a button. */
export function ButtonLink({ href, variant = 'secondary', external, download, children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]}`}
      download={download || undefined}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
    >
      {children}
    </a>
  )
}
