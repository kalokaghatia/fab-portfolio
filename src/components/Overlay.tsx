import { motion } from 'motion/react'
import { useEffect, type ReactNode } from 'react'
import { Glyph } from '@/components/Glyph'
import { LanguageSwitch } from '@/components/LanguageSwitch'
import { site } from '@/content/site'
import { ease } from '@/lib/motion'
import { closeToHome } from '@/lib/router'

interface OverlayProps {
  /** Titolo della scheda del browser mentre la pagina è aperta. */
  title: string
  /** id del titolo principale, per il nome accessibile della finestra. */
  labelledBy: string
  /** Barra facoltativa sotto quella in alto, fissa anche lei durante lo scorrimento. */
  toolbar?: ReactNode
  children: ReactNode
}

/**
 * Pagina aperta sopra la homepage come un foglio che sale, con barra in alto
 * e pulsante Close (anche con Esc). La homepage sotto resta ferma dov'era.
 */
export function Overlay({ title, labelledBy, toolbar, children }: OverlayProps) {
  // Torna sempre alla homepage: se dal sito si sono aperti più progetti uno dopo l'altro
  // ("Next project"), li chiude tutti insieme; da un link diretto apre la homepage.
  const close = closeToHome

  useEffect(() => {
    // Il titolo della homepage lo rimette App alla chiusura, nella lingua corrente.
    document.title = title
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  })

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      className="fixed inset-0 z-50 overflow-y-auto bg-paper"
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="sticky top-0 z-10 bg-paper/90 backdrop-blur-sm">
        <div className="flex items-center justify-between px-page py-4">
          <span className="text-xl leading-none font-extrabold tracking-[-0.05em]">
            {site.name}
          </span>
          <div className="flex items-center gap-6">
            <LanguageSwitch />
            <button
              type="button"
              onClick={close}
              className="group flex items-center gap-2 label"
              autoFocus
            >
              Close
              <span
                aria-hidden
                className="text-base transition-transform duration-500 ease-editorial group-hover:rotate-90"
              >
                <Glyph name="close" />
              </span>
            </button>
          </div>
        </div>
        {toolbar}
      </div>

      {children}
    </motion.div>
  )
}
