/*
 * Ingresso per il pre-rendering (vedi scripts/prerender.mjs): in build genera l'HTML
 * completo di ogni pagina, che il browser poi "idrata" senza ridisegnarla.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from '@/App'
import { setServerPathname } from '@/lib/router'

export { llmsTxt, pageMetas, robotsTxt, sitemapXml, structuredData } from '@/lib/seo'

export function render(pathname: string) {
  setServerPathname(pathname)
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
