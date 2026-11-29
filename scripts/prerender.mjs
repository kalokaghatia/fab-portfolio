/*
 * Pre-rendering: dopo la build genera l'HTML completo di ogni pagina del sito
 * (homepage, Japan Journal, ogni progetto) con titolo, descrizione e anteprima giusti.
 * Motori di ricerca, assistenti AI e anteprime dei link leggono così il contenuto vero
 * senza dover eseguire JavaScript; nel browser React riprende la pagina com'è.
 *
 * Gira dopo `vite build` (client, in dist/) e `vite build --ssr` (in node_modules/.prerender/).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const server = join(root, 'node_modules', '.prerender', 'entry-server.js')

/*
 * Indirizzo pubblico del sito, per i link assoluti (canonical, og:url, og:image):
 * VITE_SITE_URL se impostata, altrimenti quello che Vercel o Netlify forniscono in build.
 * Un indirizzo localhost non vale. Senza indirizzo i link restano relativi.
 */
function siteUrl() {
  const env = { ...loadEnv('production', root, ''), ...process.env }
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL
  const url = env.VITE_SITE_URL || (vercel && `https://${vercel}`) || env.URL
  if (!url || /^https?:\/\/(localhost|127\.0\.0\.1)\b/.test(url)) return ''
  return url.replace(/\/+$/, '')
}

const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

const ogLocale = { en: 'en_US', it: 'it_IT' }

function headFor(meta, base) {
  const url = base ? `${base}${meta.path}` : ''
  const image = /^https?:/.test(meta.image.src) ? meta.image.src : `${base}${meta.image.src}`
  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    url && `<link rel="canonical" href="${escape(url)}" />`,
    // La stessa pagina nelle altre lingue: Google mostra a ognuno quella giusta.
    ...(base
      ? [
          ...Object.entries(meta.alternates).map(
            ([locale, path]) =>
              `<link rel="alternate" hreflang="${locale}" href="${escape(base + path)}" />`,
          ),
          `<link rel="alternate" hreflang="x-default" href="${escape(base + meta.alternates.en)}" />`,
        ]
      : []),
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:site_name" content="FAB." />`,
    `<meta property="og:locale" content="${ogLocale[meta.locale]}" />`,
    ...Object.keys(meta.alternates)
      .filter((locale) => locale !== meta.locale)
      .map((locale) => `<meta property="og:locale:alternate" content="${ogLocale[locale]}" />`),
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    url && `<meta property="og:url" content="${escape(url)}" />`,
    `<meta property="og:image" content="${escape(image)}" />`,
    meta.image.width && `<meta property="og:image:width" content="${meta.image.width}" />`,
    meta.image.height && `<meta property="og:image:height" content="${meta.image.height}" />`,
    `<meta property="og:image:alt" content="${escape(meta.image.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(meta.title)}" />`,
    `<meta name="twitter:description" content="${escape(meta.description)}" />`,
    `<meta name="twitter:image" content="${escape(image)}" />`,
    // Dati strutturati: "<" diventa \u003c, così il JSON non può chiudere il tag <script>.
    `<script type="application/ld+json">${JSON.stringify(structuredData(meta, base)).replaceAll('<', '\\u003c')}</script>`,
  ]
  return tags.filter(Boolean).join('\n    ')
}

/*
 * "/" → dist/index.html, "/work/pariani" → dist/work/pariani.html. Vercel (cleanUrls in
 * vercel.json) e Netlify servono quel file all'indirizzo senza ".html".
 */
const fileFor = (path) => (path === '/' ? join(dist, 'index.html') : join(dist, `${path}.html`))

const seoBlock = /<!-- seo -->[\s\S]*<!-- \/seo -->/
const isTemplate = (html) => seoBlock.test(html) && html.includes('<div id="root"></div>')

/*
 * Il modello è il dist/index.html appena uscito da `vite build`. Questo script lo
 * sovrascrive con la homepage, quindi ne tiene una copia: rilanciarlo da solo funziona.
 */
const templateCopy = join(root, 'node_modules', '.prerender', 'template.html')
const built = await readFile(join(dist, 'index.html'), 'utf8')
if (isTemplate(built)) await writeFile(templateCopy, built)
const template = isTemplate(built) ? built : await readFile(templateCopy, 'utf8')
if (!isTemplate(template)) {
  throw new Error('index.html: mancano il blocco <!-- seo --> o <div id="root"></div>')
}

const { render, renderNotFound, pageMetas, structuredData, sitemapXml, robotsTxt, llmsTxt } =
  await import(pathToFileURL(server).href)
const base = siteUrl()

const pages = pageMetas()
for (const meta of pages) {
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${meta.locale}">`)
    .replace(seoBlock, () => headFor(meta, base))
    .replace('<div id="root"></div>', () => `<div id="root">${render(meta.path)}</div>`)
  const file = fileFor(meta.path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

/*
 * Pagina 404 (Vercel la mostra per ogni indirizzo che non esiste): HTML statico,
 * senza JavaScript e da non indicizzare.
 */
const notFound = template
  .replace(
    seoBlock,
    '<title>Page not found — FAB.</title>\n    <meta name="robots" content="noindex" />',
  )
  .replace(/\s*<script type="module"[^>]*><\/script>/g, '')
  .replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
  .replace('<div id="root"></div>', () => `<div id="root">${renderNotFound()}</div>`)
await writeFile(join(dist, '404.html'), notFound)

/*
 * File per motori di ricerca e assistenti AI. La sitemap vuole indirizzi completi:
 * senza indirizzo del sito non viene generata.
 */
await writeFile(join(dist, 'robots.txt'), robotsTxt(base))
await writeFile(join(dist, 'llms.txt'), llmsTxt(base))
if (base) await writeFile(join(dist, 'sitemap.xml'), sitemapXml(base))

console.log(
  `Pre-rendering: ${pages.length} pagine generate${base ? ` per ${base}` : ' (link relativi: imposta VITE_SITE_URL)'}.`,
)
