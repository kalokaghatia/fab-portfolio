/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { imagetools } from 'vite-imagetools'

/*
 * Indirizzo pubblico del sito: VITE_SITE_URL se impostata, altrimenti quello che
 * Vercel o Netlify forniscono durante la build. Un indirizzo localhost non vale.
 */
function siteUrl(mode: string) {
  const env = loadEnv(mode, process.cwd(), '')
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL
  const url = env.VITE_SITE_URL || (vercel && `https://${vercel}`) || env.URL
  if (!url || /^https?:\/\/(localhost|127\.0\.0\.1)\b/.test(url)) return undefined
  return url.replace(/\/+$/, '')
}

/*
 * WhatsApp, LinkedIn e Facebook vogliono l'immagine di anteprima con l'indirizzo
 * completo: in build i percorsi "/og-image.jpg" diventano "https://…/og-image.jpg"
 * e si aggiunge og:url. Senza indirizzo noto l'HTML resta com'è.
 */
function absoluteSocialMeta(mode: string): Plugin {
  return {
    name: 'absolute-social-meta',
    apply: 'build',
    transformIndexHtml(html) {
      const url = siteUrl(mode)
      if (!url) return html
      return html
        .replace(
          /(<meta\s+(?:property="og:image"|name="twitter:image")\s+content=")\/(?!\/)/g,
          `$1${url}/`,
        )
        .replace(
          /(<meta property="og:type"[^>]*>)/,
          `$1\n    <meta property="og:url" content="${url}/" />`,
        )
    },
  }
}

/*
 * Foto importate con `?responsive`: in build diventano WebP in più larghezze (mai oltre
 * l'originale), così il browser scarica quella adatta allo spazio in cui la mostra.
 */
const responsiveWidths = [360, 480, 640, 800, 1080, 1440]

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    absoluteSocialMeta(mode),
    react(),
    tailwindcss(),
    imagetools({
      defaultDirectives: async (url, metadata) => {
        if (!url.searchParams.has('responsive')) return new URLSearchParams()
        const directives = new URLSearchParams({ format: 'webp', as: 'img' })
        const { width } = await metadata()
        if (width) {
          directives.set('w', [...responsiveWidths.filter((w) => w < width), width].join(';'))
        }
        return directives
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    passWithNoTests: true,
  },
}))
