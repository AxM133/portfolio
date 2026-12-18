import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const supportsObserver = typeof IntersectionObserver !== 'undefined'

/** Fades its children in once, when they scroll into view. */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  // Without IntersectionObserver we just show everything.
  const [visible, setVisible] = useState(!supportsObserver)

  useEffect(() => {
    const element = ref.current
    if (!element || !supportsObserver) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  )
}
