import { getContent, type Content } from '@/content'
import { locales, localizePath, type Locale } from '@/lib/locale'
import { japanPath, projectPath } from '@/lib/router'
import type { Project } from '@/types/content'

/*
 * Tutto ciò che serve a motori di ricerca e assistenti AI, ricavato dai contenuti del sito:
 * metadati di ogni pagina nelle due lingue, dati strutturati (JSON-LD), sitemap.xml,
 * robots.txt e llms.txt. In build `scripts/prerender.mjs` li scrive nell'HTML delle pagine
 * e in dist/. `base` è l'indirizzo pubblico del sito (es. "https://www.artoffab.it"), o ""
 * se non è noto.
 */

/** Metadati di una pagina: titolo, descrizione, immagine di anteprima. */
export interface PageMeta {
  /** Percorso della pagina nella sua lingua, es. "/it/work/pariani". */
  path: string
  locale: Locale
  /** La stessa pagina in ogni lingua, per i link hreflang. */
  alternates: Record<Locale, string>
  title: string
  description: string
  /** "article" per i singoli progetti, "website" per il resto. */
  type: 'website' | 'article'
  image: { src: string; width?: number; height?: number; alt: string }
}

/** Testi dei metadati che cambiano con la lingua. */
const words = {
  en: {
    homeTitle: 'Fabiana Ruotolo (FAB.) — Graphic Designer & Content Creator, Turin',
    homeDescription:
      'Fabiana Ruotolo (FAB.), Turin-based content creator and graphic designer: brand identity, packaging, editorial design and social content.',
    japanTitle: 'Japan Journal — Travel photography by Fabiana Ruotolo',
    japanDescription: (cities: string) => `A travel journal by Fabiana Ruotolo across ${cities}.`,
    by: 'by',
  },
  it: {
    homeTitle: 'Fabiana Ruotolo (FAB.) — Graphic Designer e Content Creator a Torino',
    homeDescription:
      'Fabiana Ruotolo (FAB.), graphic designer e content creator a Torino: brand identity, packaging, grafica editoriale e contenuti social.',
    japanTitle: 'Japan Journal — Fotografie di viaggio di Fabiana Ruotolo',
    japanDescription: (cities: string) => `Un diario di viaggio di Fabiana Ruotolo tra ${cities}.`,
    by: 'di',
  },
} satisfies Record<Locale, unknown>

/** Taglia un testo a ~160 caratteri (quanto mostrano i risultati di ricerca), senza spezzare parole. */
function excerpt(text: string, max = 160) {
  if (text.length <= max) return text
  return `${text.slice(0, text.lastIndexOf(' ', max - 1))}…`
}

/** Indirizzo completo di un percorso del sito (o resta relativo se `base` è vuoto). */
const absolute = (base: string, path: string) => (/^https?:/.test(path) ? path : `${base}${path}`)

const alternatesOf = (path: string) =>
  Object.fromEntries(locales.map((locale) => [locale, localizePath(path, locale)])) as Record<
    Locale,
    string
  >

/* Titoli: dicono chi, cosa e (per la homepage) dove. "FAB." da solo nessuno lo cerca. */
export const homeTitle = (locale: Locale) => words[locale].homeTitle
export const japanTitle = (locale: Locale) => words[locale].japanTitle
export const projectTitle = (project: Project, locale: Locale) =>
  `${project.title} — ${project.discipline} | ${getContent(locale).site.person}`

/** Tutte le pagine del sito in tutte le lingue, nell'ordine in cui vanno generate. */
export function pageMetas(): PageMeta[] {
  return locales.flatMap((locale) => pagesIn(locale))
}

function pagesIn(locale: Locale): PageMeta[] {
  const { japanJournal, projects } = getContent(locale)
  const w = words[locale]
  const page = (path: string) => ({
    path: localizePath(path, locale),
    locale,
    alternates: alternatesOf(path),
  })

  const home: PageMeta = {
    ...page('/'),
    title: w.homeTitle,
    description: w.homeDescription,
    type: 'website',
    image: { src: '/og-image.jpg', width: 1200, height: 630, alt: w.homeTitle },
  }

  const cities = japanJournal.cities.map((city) => city.name).join(', ')
  const japan: PageMeta = {
    ...page(japanPath),
    title: w.japanTitle,
    description: excerpt(`${japanJournal.intro} ${w.japanDescription(cities)}`),
    type: 'website',
    image: {
      src: japanJournal.cover.src,
      width: japanJournal.cover.width,
      height: japanJournal.cover.height,
      alt: japanJournal.cover.alt,
    },
  }

  const work = projects.map((project): PageMeta => ({
    ...page(projectPath(project.slug)),
    title: projectTitle(project, locale),
    description: excerpt(
      `${project.discipline} ${w.by} Fabiana Ruotolo. ${project.description[0] ?? project.subtitle}`,
    ),
    type: 'article',
    image: project.cover.src
      ? {
          src: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt,
        }
      : home.image,
  }))

  return [home, japan, ...work]
}

/* ------------------------------------------------------------------------------------- */
/* Dati strutturati (schema.org, JSON-LD)                                                  */
/* ------------------------------------------------------------------------------------- */

/**
 * Dati strutturati della pagina: chi è la persona dietro FAB. (con i suoi profili social),
 * il sito e il contenuto della pagina (profilo, progetto o diario di viaggio), nella lingua
 * della pagina. Google e gli assistenti AI li leggono direttamente, senza interpretare il layout.
 */
export function structuredData(meta: PageMeta, base: string) {
  const content = getContent(meta.locale)
  const { contact, intro, japanJournal, portrait, profile, projects, site } = content
  const ids = {
    person: `${base}/#person`,
    website: `${base}/#website`,
  }
  const url = absolute(base, meta.path)
  const home = absolute(base, localizePath('/', meta.locale))
  const studiedAtIaad = projects.some((p) => p.context?.includes('IAAD'))

  const person = {
    '@type': 'Person',
    '@id': ids.person,
    name: site.person,
    alternateName: site.name,
    jobTitle: site.role.join(' '),
    url: absolute(base, '/'),
    image: portrait.src && absolute(base, portrait.src),
    email: contact.email ?? undefined,
    sameAs: contact.socials.flatMap((social) => (social.href ? [social.href] : [])),
    knowsAbout: [...intro.disciplines, ...profile.services],
    knowsLanguage: profile.languages.map((language) => ({
      '@type': 'Language',
      name: language.name,
      alternateName: language.code,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.city,
      addressCountry: profile.location.countryCode,
    },
    workLocation: {
      '@type': 'Place',
      name: `${profile.location.city}, ${profile.location.country}`,
    },
    // Servizi offerti: a Torino, in Italia e a distanza.
    makesOffer: profile.services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service,
        provider: { '@id': ids.person },
        areaServed: [
          { '@type': 'City', name: profile.location.city },
          { '@type': 'Country', name: profile.location.country },
          ...(profile.remote ? ['Worldwide (remote)'] : []),
        ],
        availableLanguage: profile.languages.map((language) => language.name),
      },
    })),
    // Dedotto dai progetti: tesi e lavori di Communication Design allo IAAD di Torino.
    alumniOf: studiedAtIaad
      ? { '@type': 'CollegeOrUniversity', name: 'IAAD — Istituto d’Arte Applicata e Design' }
      : undefined,
  }

  const website = {
    '@type': 'WebSite',
    '@id': ids.website,
    url: absolute(base, '/'),
    name: site.name,
    alternateName: `${site.person} — portfolio`,
    inLanguage: [...locales],
    author: { '@id': ids.person },
  }

  const breadcrumb = (name: string) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: site.name, item: home },
      { '@type': 'ListItem', position: 2, name, item: url },
    ],
  })

  const project = projects.find((p) => localizePath(projectPath(p.slug), meta.locale) === meta.path)
  let page: object[]

  if (project) {
    page = [creativeWork(project, url, base, meta.locale, ids), breadcrumb(project.title)]
  } else if (meta.alternates.en === japanPath) {
    page = [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: meta.locale,
        isPartOf: { '@id': ids.website },
        author: { '@id': ids.person },
        primaryImageOfPage: absolute(base, meta.image.src),
        about: { '@type': 'Country', name: 'Japan' },
        mentions: japanJournal.cities.map((city) => ({ '@type': 'City', name: city.name })),
      },
      breadcrumb('Japan Journal'),
    ]
  } else {
    page = [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#page`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: meta.locale,
        isPartOf: { '@id': ids.website },
        mainEntity: { '@id': ids.person },
      },
      {
        '@type': 'ItemList',
        name: 'Selected work',
        itemListElement: projects.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.title,
          url: absolute(base, localizePath(projectPath(p.slug), meta.locale)),
        })),
      },
    ]
  }

  return { '@context': 'https://schema.org', '@graph': [person, website, ...page] }
}

function creativeWork(
  project: Project,
  url: string,
  base: string,
  locale: Locale,
  ids: { person: string; website: string },
) {
  const images = [project.cover, ...(project.gallery ?? [])].flatMap((media) =>
    media.src ? [absolute(base, media.src)] : [],
  )
  return {
    '@type': 'CreativeWork',
    '@id': `${url}#work`,
    url,
    name: project.title,
    headline: project.subtitle,
    description: project.description.join(' '),
    inLanguage: locale,
    genre: project.discipline,
    keywords: [project.category, ...(project.alsoIn ?? []), project.deliverables]
      .filter(Boolean)
      .join(', '),
    image: images,
    creator: { '@id': ids.person },
    isPartOf: { '@id': ids.website },
    // Contesto del progetto (cliente, scuola o progetto personale), così com'è nei contenuti.
    about: project.context,
    sameAs: project.link?.href,
  }
}

/* ------------------------------------------------------------------------------------- */
/* sitemap.xml, robots.txt, llms.txt                                                       */
/* ------------------------------------------------------------------------------------- */

const xml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

/**
 * Elenco delle pagine per i motori di ricerca, in entrambe le lingue: ogni pagina indica
 * la sua versione nell'altra lingua (hreflang) e la sua immagine principale.
 */
export function sitemapXml(base: string) {
  const urls = pageMetas().map((meta) => {
    const alternates = [
      ...locales.map(
        (locale) =>
          `\n    <xhtml:link rel="alternate" hreflang="${locale}" href="${xml(absolute(base, meta.alternates[locale]))}"/>`,
      ),
      `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${xml(absolute(base, meta.alternates.en))}"/>`,
    ].join('')
    const image = meta.image.src.startsWith('/assets/')
      ? `\n    <image:image><image:loc>${xml(absolute(base, meta.image.src))}</image:loc></image:image>`
      : ''
    return `  <url>\n    <loc>${xml(absolute(base, meta.path))}</loc>${alternates}${image}\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
}

/** Tutti possono leggere il sito: motori di ricerca e assistenti AI compresi. */
export function robotsTxt(base: string) {
  return `# Tutti i motori di ricerca e gli assistenti AI possono leggere il sito.
User-agent: *
Allow: /

# Per escludere solo i bot che raccolgono testi e immagini per addestrare i modelli AI
# (restando visibili nelle ricerche di ChatGPT, Claude, Perplexity e Google), togli
# il "#" dalle righe qui sotto.
# User-agent: GPTBot
# User-agent: ClaudeBot
# User-agent: Google-Extended
# User-agent: Applebot-Extended
# User-agent: CCBot
# Disallow: /
${base ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`
}

/**
 * llms.txt: riassunto del sito in testo semplice per gli assistenti AI
 * (chi è Fab, cosa fa, i progetti con i link, i contatti). Vedi https://llmstxt.org
 */
export function llmsTxt(base: string) {
  const { contact, intro, japanJournal, profile, projects, site }: Content = getContent('en')
  const link = (path: string) => absolute(base, path)
  const role = site.role.join(' ')
  const location = `${profile.location.city}, ${profile.location.country}`
  const socials = contact.socials.flatMap((s) => (s.href ? [`- ${s.label}: ${s.href}`] : []))
  const work = projects.map(
    (p) => `- [${p.title}](${link(projectPath(p.slug))}): ${p.discipline}. ${p.description[0]}`,
  )

  return `# ${site.name} — ${site.person}

> ${site.person} (${site.name}) is a ${profile.location.city}-based ${role.toLowerCase().replace('&', 'and')}${profile.remote ? ', also working remotely' : ''}. The portfolio collects selected work in ${intro.disciplines.join(', ')}, a photography series and a Japan travel journal.

${intro.statement} ${intro.note}

The site is in English and Italian: every page has an Italian version under [${link('/it')}](${link('/it')}).

## Services

${profile.services.map((service) => `- ${service}`).join('\n')}

## Working with ${site.name}

- Based in: ${location}${profile.remote ? ', also working remotely' : ''}
- Available for: ${profile.availability.join(', ').toLowerCase()}
- Languages: ${profile.languages.map((language) => language.name).join(', ')}

## Contact

${contact.email ? `- Email: ${contact.email}\n` : ''}${socials.join('\n')}

## Selected work

${work.join('\n')}

## Japan Journal

- [Japan Journal](${link(japanPath)}): ${japanJournal.intro} Cities: ${japanJournal.cities.map((city) => city.name).join(', ')}.
`
}
