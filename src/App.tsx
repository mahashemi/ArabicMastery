import { lazy, Suspense, useEffect, useState } from 'react'

const LanguageFirstApp = lazy(() => import('./LanguageFirst'))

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
      <LanguageFirstApp route={route} />
    </Suspense>
  )
}
