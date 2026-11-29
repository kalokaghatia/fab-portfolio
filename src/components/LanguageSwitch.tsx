import { Fragment, type MouseEvent } from 'react'
import { useContent } from '@/content'
import { usePathname } from '@/hooks/usePathname'
import {
  localeNames,
  locales,
  localizePath,
  splitLocale,
  useLocale,
  type Locale,
} from '@/lib/locale'
import { switchLocale } from '@/lib/router'
import { cn } from '@/utils/cn'

/**
 * Selettore di lingua "EN / IT": porta alla stessa pagina nell'altra lingua, senza
 * ricaricare e senza perdere il punto in cui si era. Sono link veri, così anche i motori
 * di ricerca trovano le due versioni.
 */
export function LanguageSwitch({ className }: { className?: string }) {
  const current = useLocale()
  const { ui } = useContent()
  const { path } = splitLocale(usePathname())

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, locale: Locale) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    if (locale !== current) switchLocale(locale)
  }

  return (
    <div
      role="group"
      aria-label={ui.language}
      className={cn('flex items-center gap-1.5 label', className)}
    >
      {locales.map((locale, i) => (
        <Fragment key={locale}>
          {i > 0 && <span aria-hidden>/</span>}
          <a
            href={localizePath(path, locale)}
            hrefLang={locale}
            lang={locale}
            title={localeNames[locale]}
            aria-current={locale === current ? 'true' : undefined}
            onClick={(event) => handleClick(event, locale)}
            className={cn(
              'transition-opacity duration-300',
              locale === current ? 'opacity-100' : 'opacity-45 hover:opacity-100',
            )}
          >
            {locale.toUpperCase()}
          </a>
        </Fragment>
      ))}
    </div>
  )
}
