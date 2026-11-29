# site-vetrina

Base per un sito vetrina: React 19, TypeScript (strict), Vite, Tailwind CSS 4.

## Requisiti

- Node.js `^22.22.2 || ^24.15.0 || >=26.0.0` (consigliata la 24, indicata in `.nvmrc`): con versioni precedenti i test non partono, perché jsdom richiede queste versioni
- npm

## Script

| Comando                | Descrizione                                                                 |
| ---------------------- | --------------------------------------------------------------------------- |
| `npm run dev`          | Server di sviluppo Vite                                                     |
| `npm run build`        | Type check + build di produzione in `dist/`, con pre-rendering delle pagine |
| `npm run preview`      | Anteprima locale della build                                                |
| `npm run lint`         | ESLint                                                                      |
| `npm run format`       | Formatta con Prettier                                                       |
| `npm run format:check` | Verifica la formattazione                                                   |
| `npm run typecheck`    | Controllo TypeScript                                                        |
| `npm test`             | Vitest in watch mode                                                        |
| `npm run test:run`     | Vitest, esecuzione singola                                                  |

## Struttura

```
src/
  components/  elementi riutilizzabili (MediaFrame, Reveal)
  content/     testi e dati del sito (segnaposto da sostituire)
  hooks/       hook React (useFinePointer)
  layouts/     header, menu mobile, footer
  lib/         router, metadati delle pagine (seo.ts), preset di animazione
  sections/    sezioni della homepage
  styles/      design tokens e CSS globali (Tailwind)
  test/        setup di Vitest e Testing Library
  types/       modello dei contenuti e tipi globali
  utils/       funzioni di utilità
  entry-server.tsx  ingresso per il pre-rendering
scripts/
  prerender.mjs  genera l'HTML di ogni pagina dopo la build
```

Sistema visivo: vedi `DESIGN.md`. Alias `@/` → `src/`.

## Variabili d'ambiente

Copia `.env.example` in `.env.local`. Solo le variabili `VITE_*` arrivano al browser: non inserire segreti.

`VITE_SITE_URL` (es. `https://www.esempio.it`) è l'indirizzo pubblico del sito: in build serve
per i link completi di `canonical`, `og:url` e `og:image`. Se manca, su Vercel e Netlify si usa
l'indirizzo di produzione che forniscono loro; un indirizzo localhost viene ignorato.

## Deploy

Build statica compatibile con Netlify e Vercel (rilevamento automatico di Vite):

- comando di build: `npm run build`
- cartella di output: `dist`

## Lingue

Il sito è in inglese (alla radice: `/`, `/work/pariani`, `/japan`) e in italiano (con il
prefisso `/it`: `/it`, `/it/work/pariani`, `/it/japan`). Il selettore EN / IT nell'header e
nelle pagine dei progetti porta alla stessa pagina nell'altra lingua, senza ricaricare.

- Testi inglesi: `src/content/site.ts`. Testi italiani: `src/content/it.ts`, con la stessa
  struttura (progetti per slug, immagini nello stesso ordine). Dove manca una traduzione
  resta l'inglese.
- Titoli di sezione, etichette e pulsanti restano in inglese in entrambe le lingue: fanno
  parte del design.
- I componenti leggono i testi con `useContent()` (`src/content/index.ts`); i link interni
  (`PageLink`) seguono da soli la lingua della pagina.
- Chi apre direttamente un progetto vede solo il progetto: la homepage si genera quando lo
  chiude. Così ogni pagina contiene solo il proprio testo, anche per i motori di ricerca.

## Pre-rendering e SEO

Dopo la build, `scripts/prerender.mjs` genera l'HTML completo di ogni pagina in entrambe le
lingue (homepage, `/japan`, un file per progetto in `dist/work/` e `dist/it/work/`), con
`<html lang>`, link `hreflang` reciproci, titolo, descrizione e anteprima presi da
`src/lib/seo.ts`. Motori di ricerca, assistenti AI e anteprime dei link leggono così il
contenuto senza eseguire JavaScript; nel browser React riprende la pagina (`hydrateRoot`).
Un progetto nuovo aggiunto in `src/content/site.ts` ottiene la sua pagina in automatico.

Le pagine sono file `.html` (es. `dist/work/pariani.html`): Vercel le serve senza estensione
grazie a `cleanUrls` in `vercel.json`, Netlify lo fa da sé. In locale `npm run preview` le mostra.
Ogni indirizzo che non esiste riceve `dist/404.html` (pagina statica bilingue, da non indicizzare).

Sempre da `src/lib/seo.ts`, lo script genera anche:

- **dati strutturati JSON-LD** in ogni pagina: la persona (nome, ruolo, profili social),
  il sito e il contenuto della pagina (profilo, progetto o Japan Journal);
- **`robots.txt`**: tutti possono leggere il sito, AI comprese. Contiene già, commentate, le
  righe per escludere solo i bot che addestrano i modelli AI;
- **`sitemap.xml`**: elenco delle pagine con la loro immagine principale. Serve l'indirizzo
  del sito (`VITE_SITE_URL`, o quello di Vercel/Netlify): senza, non viene generata;
- **`llms.txt`**: riassunto del sito in testo semplice per gli assistenti AI.
