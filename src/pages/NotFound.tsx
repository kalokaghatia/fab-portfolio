import { Glyph } from '@/components/Glyph'
import { site } from '@/content/site'

/**
 * Pagina 404, generata come HTML statico in build (dist/404.html) e mostrata da Vercel
 * per ogni indirizzo che non esiste. Nello stile del sito, in inglese e in italiano,
 * con i link per tornare alla homepage nelle due lingue.
 */
export function NotFound() {
  return (
    <main className="flex min-h-svh flex-col bg-paper px-page pt-4 pb-6 text-ink md:pt-5">
      <a href="/" className="text-xl leading-none font-extrabold tracking-[-0.05em]">
        {site.name}
      </a>

      <div className="mt-auto">
        <p className="label text-grey-500">(404) Page not found</p>
        <h1 className="mt-4 text-display font-extrabold uppercase">Lost?</h1>

        <div className="mt-10 grid gap-8 border-t border-ink pt-4 md:grid-cols-2 md:gap-6">
          <p lang="en" className="max-w-[34ch] text-lead font-medium">
            This page doesn’t exist or has moved.{' '}
            <a href="/" className="inline-flex items-center gap-2 border-b border-ink">
              Back to the homepage <Glyph name="arrow-right" />
            </a>
          </p>
          <p lang="it" className="max-w-[34ch] text-lead font-medium text-grey-600">
            Questa pagina non esiste o è stata spostata.{' '}
            <a href="/it" className="inline-flex items-center gap-2 border-b border-current">
              Torna alla homepage <Glyph name="arrow-right" />
            </a>
          </p>
        </div>
      </div>
    </main>
  )
}
