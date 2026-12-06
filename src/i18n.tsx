import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type UiLanguage = 'en' | 'ur'
type UiLanguageContextValue = { language: UiLanguage; setLanguage: (language: UiLanguage) => void }
const UiLanguageContext = createContext<UiLanguageContextValue | null>(null)

export function UiLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<UiLanguage>(() => {
    try { return localStorage.getItem('arabic-ui-language') === 'ur' ? 'ur' : 'en' } catch { return 'en' }
  })
  useEffect(() => {
    try { localStorage.setItem('arabic-ui-language', language) } catch { /* storage may be unavailable */ }
    document.documentElement.dataset.uiLanguage = language
    document.documentElement.lang = language
    document.documentElement.dir = 'ltr'
  }, [language])
  return <UiLanguageContext.Provider value={{ language, setLanguage }}>{children}</UiLanguageContext.Provider>
}

export function useUiLanguage() {
  const value = useContext(UiLanguageContext)
  if (!value) throw new Error('useUiLanguage must be used inside UiLanguageProvider')
  return value
}

export function tr(language: UiLanguage, en: string, ur: string) {
  return language === 'ur' ? ur : en
}

export function LanguageSwitcher() {
  const { language, setLanguage } = useUiLanguage()
  return <label className="language-switcher">
    <span className="sr-only">Explanation language</span>
    <select value={language} onChange={event => setLanguage(event.target.value as UiLanguage)} aria-label="Explanation language">
      <option value="en">English</option>
      <option value="ur">اردو</option>
    </select>
  </label>
}
