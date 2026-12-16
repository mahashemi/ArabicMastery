import { lazy, Suspense, useEffect, useState } from 'react'
import { UiLanguageProvider } from './i18n'

const LanguageFirstApp = lazy(() => import('./LanguageFirst'))
const ArabicSurvival = lazy(() => import('./ArabicSurvival'))

function AppLoading() {
  return (
    <main className="app-loading" role="status" aria-live="polite">
      <span className="app-loading-mark" lang="ar">عَرَبِيَّة</span>
      <p>Preparing your Arabic lesson…</p>
    </main>
  )
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash)

  useEffect(() => {
    const syncRoute = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  return (
    <Suspense fallback={<AppLoading />}>
      <UiLanguageProvider>{route.startsWith('#/game/survival') ? <ArabicSurvival /> : <LanguageFirstApp route={route} />}</UiLanguageProvider>
    </Suspense>
  )
}
