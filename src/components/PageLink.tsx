import type { MouseEvent, ReactNode } from 'react'
import { localizePath, useLocale } from '@/lib/locale'
import { navigate } from '@/lib/router'

interface PageLinkProps {
  /** Percorso della pagina senza lingua (es. "/work/pariani"): il link segue la lingua corrente. */
  to: string
  className?: string
  'aria-label'?: string
  children: ReactNode
}

/**
 * Link interno a una pagina del sito. Il click normale apre la pagina senza ricaricare;
 * Cmd/Ctrl+click o il tasto centrale aprono comunque una nuova scheda.
 */
export function PageLink({ to, className, children, ...rest }: PageLinkProps) {
  const href = localizePath(to, useLocale())

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    navigate(href, { fromSite: true })
  }

  return (
    <a href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  )
}
