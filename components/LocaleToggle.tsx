'use client'

import { useLocale } from '@/lib/LocaleContext'
import { type Locale } from '@/lib/content'

export function LocaleToggle() {
  const [locale, setLocale] = useLocale()

  return (
    <div className="flex items-center bg-ink-100 rounded-full p-0.5">
      {(['en', 'id'] as Locale[]).map((l) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={`px-3 py-1 rounded-full text-[0.78rem] font-semibold transition-all duration-200 ${
            locale === l
              ? 'bg-white text-ink-900 shadow-sm'
              : 'text-ink-500 hover:text-ink-700'
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
