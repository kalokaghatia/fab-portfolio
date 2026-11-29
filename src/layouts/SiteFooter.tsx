import { Wordmark } from '@/components/Wordmark'
import { site } from '@/content/site'

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-ink px-page pt-[clamp(1.25rem,5svh,6rem)] pb-[clamp(1rem,3svh,1.5rem)] text-paper">
      {/* Logo in proporzione al resto della pagina: si adatta alla larghezza del riquadro */}
      <div className="flex items-end justify-between gap-6">
        <div aria-hidden className="w-1/2 max-w-[32svh] md:w-1/3 lg:w-1/4">
          <Wordmark />
        </div>
        <div className="flex flex-col items-end gap-3 label text-grey-400">
          <a href="#top" className="group inline-flex items-center gap-2 hover:text-paper">
            Back to top
            <span
              aria-hidden
              className="transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </a>
          <p>
            ©{site.year} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
