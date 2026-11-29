import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@/styles/index.css'
import App from '@/App'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Elemento #root non trovato in index.html')
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// In produzione l'HTML della pagina è già generato (scripts/prerender.mjs): React lo
// riprende così com'è. In sviluppo #root è vuoto e l'app si disegna da zero.
if (rootElement.hasChildNodes()) hydrateRoot(rootElement, app)
else createRoot(rootElement).render(app)
