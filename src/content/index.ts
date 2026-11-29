import {
  contact,
  foodColumn,
  frames,
  heroPhotos,
  intro,
  japanJournal,
  navigation,
  portrait,
  profile,
  projectCategories,
  projects,
  site,
} from '@/content/site'
import { italian } from '@/content/it'
import { useLocale, type Locale } from '@/lib/locale'
import type { Media } from '@/types/content'

/*
 * Contenuti nella lingua della pagina. L'inglese (src/content/site.ts) è la base;
 * l'italiano (src/content/it.ts) sostituisce solo i testi da leggere: paragrafi,
 * descrizioni dei progetti, didascalie e testi alternativi delle immagini.
 * Titoli di sezione, etichette e pulsanti restano in inglese: fanno parte del design.
 */

/** Testi d'interfaccia che non si vedono ma si leggono (lettori di schermo, motori di ricerca). */
export interface Ui {
  /** Chi è FAB., nel titolo principale della homepage. */
  tagline: string
  mainNav: string
  language: string
  filterByCategory: string
  projectsList: string
  previousProjects: string
  nextProjects: string
  openJournal: string
  aboutProject: string
  journey: string
  /** "Remote" accanto alla città, nella scheda della sezione About. */
  remote: string
  /** Congiunzione per gli elenchi brevi ("Freelance projects & collaborations"). */
  and: string
  followOnInstagram: (handle: string) => string
  nextProject: (title: string) => string
}

const uiEn: Ui = {
  tagline: 'Fabiana Ruotolo, Content Creator & Graphic Designer in Turin',
  mainNav: 'Main',
  language: 'Language',
  filterByCategory: 'Filter by category',
  projectsList: 'Projects',
  previousProjects: 'Previous projects',
  nextProjects: 'Next projects',
  openJournal: 'Open the Japan Journal',
  aboutProject: 'About the project',
  journey: 'Journey',
  remote: 'Remote',
  and: ' & ',
  followOnInstagram: (handle) => `Follow ${handle} on Instagram`,
  nextProject: (title) => `Next project: ${title}`,
}

const english = {
  site,
  navigation,
  contact,
  intro,
  profile,
  heroPhotos,
  portrait,
  projectCategories,
  projects,
  frames,
  japanJournal,
  foodColumn,
  ui: uiEn,
}

export type Content = typeof english

/** Sostituisce il testo alternativo di ogni immagine, nell'ordine; dove manca resta l'inglese. */
function withAlts<T extends Media>(media: T[], alts: string[] | undefined): T[] {
  return media.map((item, i) => ({ ...item, alt: alts?.[i] ?? item.alt }))
}

function toItalian(en: Content): Content {
  const t = italian
  return {
    ...en,
    intro: { ...en.intro, ...t.intro },
    profile: { ...en.profile, ...t.profile },
    heroPhotos: withAlts(en.heroPhotos, t.heroAlts),
    portrait: { ...en.portrait, alt: t.portraitAlt },
    projects: en.projects.map((project) => {
      const p = t.projects[project.slug]
      if (!p) return project
      return {
        ...project,
        subtitle: p.subtitle ?? project.subtitle,
        description: p.description,
        context: p.context ?? project.context,
        deliverables: p.deliverables ?? project.deliverables,
        credits: p.credits ?? project.credits,
        link: project.link && { ...project.link, label: p.linkLabel ?? project.link.label },
        cover: { ...project.cover, alt: p.coverAlt },
        gallery: project.gallery && withAlts(project.gallery, p.galleryAlts),
      }
    }),
    frames: en.frames.map((frame, i) => {
      const f = t.frames[i]
      return f ? { caption: f.caption, photo: { ...frame.photo, alt: f.alt } } : frame
    }),
    japanJournal: {
      ...en.japanJournal,
      intro: t.japan.intro,
      cover: { ...en.japanJournal.cover, alt: t.japan.coverAlt },
      cities: en.japanJournal.cities.map((city) => {
        const c = t.japan.cities[city.slug]
        return c ? { ...city, note: c.note, photos: withAlts(city.photos, c.alts) } : city
      }),
      food: { ...en.japanJournal.food, text: t.japan.foodText },
      stayTuned: t.japan.stayTuned,
      diary: en.japanJournal.diary.map((entry, i) => ({
        ...entry,
        photo: { ...entry.photo, alt: t.japan.diaryAlts[i] ?? entry.photo.alt },
      })),
    },
    foodColumn: {
      ...en.foodColumn,
      intro: t.food.intro,
      statement: t.food.statement,
      aside: t.food.aside,
      photos: withAlts(en.foodColumn.photos, t.food.alts),
    },
    ui: t.ui,
  }
}

const content: Record<Locale, Content> = { en: english, it: toItalian(english) }

/** Contenuti in una lingua, fuori dai componenti (es. per i metadati delle pagine). */
export function getContent(locale: Locale): Content {
  return content[locale]
}

/** Contenuti nella lingua della pagina corrente. */
export function useContent(): Content {
  return getContent(useLocale())
}
