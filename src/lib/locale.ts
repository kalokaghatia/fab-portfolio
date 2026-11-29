import { createContext, useContext } from 'react'

/*
 * Lingue del sito. L'inglese è la lingua principale e sta alla radice (/work/pariani);
 * l'italiano ha gli stessi indirizzi con il prefisso /it (/it/work/pariani).
 */

export const locales = ['en', 'it'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

/** Nome di ogni lingua scritto in quella lingua, per il selettore EN / IT. */
export const localeNames: Record<Locale, string> = { en: 'English', it: 'Italiano' }

/** "/it/work/pariani" → { locale: "it", path: "/work/pariani" }; "/it" → path "/". */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const match = /^\/(it)(?=\/|$)/.exec(pathname)
  if (!match) return { locale: defaultLocale, path: pathname || '/' }
  return { locale: 'it', path: pathname.slice(match[0].length) || '/' }
}

/** Indirizzo di una pagina in una lingua: ("/japan#kyoto", "it") → "/it/japan#kyoto". */
export function localizePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path
  if (path === '/') return `/${locale}`
  if (path.startsWith('/#')) return `/${locale}${path.slice(1)}`
  return `/${locale}${path}`
}

export const LocaleContext = createContext<Locale>(defaultLocale)

/** Lingua della pagina corrente. */
export function useLocale(): Locale {
  return useContext(LocaleContext)
}
