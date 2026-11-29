import { AnimatePresence, MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { getContent } from '@/content'
import { usePathname } from '@/hooks/usePathname'
import { SiteFooter } from '@/layouts/SiteFooter'
import { SiteHeader } from '@/layouts/SiteHeader'
import { LocaleContext, splitLocale } from '@/lib/locale'
import { japanPath, projectPath } from '@/lib/router'
import { homeTitle } from '@/lib/seo'
import { JapanPage } from '@/pages/JapanPage'
import { ProjectPage } from '@/pages/ProjectPage'
import { ContactCta } from '@/sections/ContactCta'
import { Hero } from '@/sections/Hero'
import { Intro } from '@/sections/Intro'
import { FoodColumn } from '@/sections/FoodColumn'
import { JapanTeaser } from '@/sections/JapanTeaser'
import { SelectedWork } from '@/sections/SelectedWork'
import { ThroughMyEyes } from '@/sections/ThroughMyEyes'

export default function App() {
  const pathname = usePathname()
  const { locale, path } = splitLocale(pathname)
  const activeProject = getContent(locale).projects.find((p) => projectPath(p.slug) === path)
  const isJapan = path === japanPath
  const isHome = !activeProject && !isJapan

  /*
   * La homepage compare la prima volta che si visita e poi resta montata: aprendo e
   * chiudendo un progetto non si perde la posizione. Chi arriva da un link diretto a un
   * progetto vede solo il progetto (così ogni pagina contiene solo il suo testo, anche
   * per i motori di ricerca); la homepage nasce quando si chiude.
   */
  const [homeVisited, setHomeVisited] = useState(isHome)
  if (isHome && !homeVisited) setHomeVisited(true)

  useEffect(() => {
    document.documentElement.lang = locale
    if (isHome) document.title = homeTitle(locale)
  }, [locale, isHome])

  return (
    <LocaleContext value={locale}>
      {/* reducedMotion="user": con "riduci movimento" attivo spariscono gli spostamenti, restano le dissolvenze. */}
      <MotionConfig reducedMotion="user">
        {homeVisited && (
          <>
            <SiteHeader />
            <main>
              <Hero />
              <Intro />
              <SelectedWork />
              <ThroughMyEyes />
              <JapanTeaser />
              <FoodColumn />
            </main>
            {/* Contatti e footer stanno insieme in un'altezza schermo: in fondo alla pagina si vedono interi */}
            <div className="flex min-h-svh flex-col bg-ink">
              <ContactCta />
              <SiteFooter />
            </div>
          </>
        )}
        <AnimatePresence>
          {activeProject && <ProjectPage key={activeProject.slug} project={activeProject} />}
          {isJapan && <JapanPage key="japan" />}
        </AnimatePresence>
      </MotionConfig>
    </LocaleContext>
  )
}
