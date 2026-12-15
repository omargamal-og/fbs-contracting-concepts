import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LanguageContext } from './LanguageContext'
import type { SiteLanguage } from './types'

export default function BuildLanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const requested = new URLSearchParams(location.search).get('lang')
  const [previousLanguage, setPreviousLanguage] = useState<SiteLanguage>('en')
  const language = requested === 'ar' || requested === 'en' ? requested : previousLanguage

  // Keep queryless build links in the current language, including redirects
  // rendered on arrival. A fresh provider still defaults to English.
  if (language !== previousLanguage) setPreviousLanguage(language)

  const setLanguage = useCallback((next: SiteLanguage) => {
    const query = new URLSearchParams(location.search)
    query.set('lang', next)
    navigate({ pathname: location.pathname, search: '?' + query.toString(), hash: location.hash }, {
      replace: true,
      preventScrollReset: true,
      state: location.state,
    })
  }, [location.pathname, location.search, location.hash, location.state, navigate])

  // Write the retained language into queryless destinations so refreshes keep it.
  useEffect(() => {
    if (requested !== 'ar' && requested !== 'en') setLanguage(language)
  }, [requested, language, setLanguage])

  const value = useMemo(() => ({
    language,
    direction: language === 'ar' ? 'rtl' as const : 'ltr' as const,
    setLanguage,
    toggleLanguage: () => setLanguage(language === 'en' ? 'ar' : 'en'),
  }), [language, setLanguage])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
