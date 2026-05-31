'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { content, type Locale } from './content'

type LocaleContextValue = {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const stored = localStorage.getItem('codading_lang')
    if (stored === 'en' || stored === 'id') setLocaleState(stored)
  }, [])

  function setLocale(l: Locale) {
    setLocaleState(l)
    localStorage.setItem('codading_lang', l)
  }

  function t(key: string): string {
    return content[locale][key] ?? content.en[key] ?? key
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  )
}

function useLocaleContext() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('Must be used within LocaleProvider')
  return ctx
}

export function useLocale(): [Locale, (l: Locale) => void] {
  const { locale, setLocale } = useLocaleContext()
  return [locale, setLocale]
}

export function useI18n(): (key: string) => string {
  return useLocaleContext().t
}
