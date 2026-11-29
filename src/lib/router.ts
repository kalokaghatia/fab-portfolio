/*
 * Router minimo basato sulla History API: niente dipendenze, URL veri
 * (es. /work/pariani, /it/work/pariani) e tasto Indietro del browser funzionante.
 */

import { localizePath, splitLocale, type Locale } from '@/lib/locale'

export interface RouteState {
  /** true se la pagina è stata aperta da un click dentro il sito. */
  fromSite?: boolean
  /**
   * Quante pagine (progetti, journal) sono state aperte una sopra l'altra a partire
   * dalla homepage: Close torna indietro di tutte in un colpo solo.
   */
  depth?: number
  /** Lingua della homepage da cui sono state aperte: se nel frattempo cambia, Close non torna indietro. */
  homeLocale?: Locale
}

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

/** Percorso usato durante il pre-rendering, quando `window` non esiste. */
let serverPathname = '/'

export function setServerPathname(pathname: string) {
  serverPathname = pathname
}

/**
 * Percorso corrente. Nel browser è quello dell'indirizzo (anche durante l'idratazione,
 * così combacia con l'HTML pre-generato di quella pagina); in build è quello impostato.
 */
export function currentPathname() {
  return typeof window === 'undefined' ? serverPathname : window.location.pathname
}

export function subscribeToRoute(onChange: () => void) {
  listeners.add(onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('popstate', onChange)
  }
}

export function navigate(to: string, state: RouteState = {}) {
  if (to === window.location.pathname + window.location.hash) return
  const current = window.history.state as RouteState | null
  const { locale, path } = splitLocale(window.location.pathname)
  const fromHome = path === '/'
  const depth = state.fromSite ? (fromHome ? 1 : (current?.depth ?? 0) + 1) : 0
  const homeLocale = state.fromSite ? (fromHome ? locale : current?.homeLocale) : undefined
  window.history.pushState({ ...state, depth, homeLocale }, '', to)
  notify()
}

/**
 * Cambia lingua restando sulla stessa pagina e allo stesso punto: sostituisce l'indirizzo
 * invece di aggiungerne uno, così il tasto Indietro non passa dalla lingua precedente.
 */
export function switchLocale(locale: Locale) {
  const { path } = splitLocale(window.location.pathname)
  const to = localizePath(path, locale) + window.location.hash
  window.history.replaceState(window.history.state, '', to)
  notify()
}

/** Chiude progetti e journal e torna alla homepage nella lingua corrente. */
export function closeToHome() {
  const state = window.history.state as RouteState | null
  const { locale } = splitLocale(window.location.pathname)
  const depth = state?.fromSite ? (state.depth ?? 1) : 0
  // Aperti dal sito nella stessa lingua: si torna indietro, ritrovando la homepage dov'era.
  if (depth > 0 && (state?.homeLocale ?? locale) === locale) window.history.go(-depth)
  else navigate(localizePath('/', locale))
}

export function projectPath(slug: string) {
  return `/work/${slug}`
}

export const japanPath = '/japan'

/** Indirizzo di una tappa del Japan Journal, es. /japan#kyoto */
export function cityPath(slug: string) {
  return `${japanPath}#${slug}`
}
