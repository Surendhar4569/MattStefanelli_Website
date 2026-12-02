'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type Locale = 'en' | 'fr'

interface LanguageContextValue {
  lang: Locale
  setLang: (locale: Locale) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Locale>('en')

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const urlLang = params.get('lang')
    if (urlLang === 'fr' || urlLang === 'en') {
      setLangState(urlLang)
      localStorage.setItem('preferredLocale', urlLang)
      document.documentElement.lang = urlLang
      return
    }
    const stored = localStorage.getItem('preferredLocale')
    if (stored === 'fr' || stored === 'en') {
      setLangState(stored)
      document.documentElement.lang = stored
    }
  }, [])

  const setLang = (locale: Locale) => {
    setLangState(locale)
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredLocale', locale)
      document.documentElement.lang = locale
      const url = new URL(window.location.href)
      if (locale === 'fr') {
        url.searchParams.set('lang', 'fr')
      } else {
        url.searchParams.delete('lang')
      }
      window.history.replaceState({}, '', url.toString())
    }
  }

  const toggleLang = () => {
    setLang(lang === 'en' ? 'fr' : 'en')
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
