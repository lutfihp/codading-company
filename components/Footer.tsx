'use client'

import { CodeXml, MapPin } from 'lucide-react'
import { useI18n } from '@/lib/LocaleContext'
import { LocaleToggle } from './LocaleToggle'

const NAV_LINKS = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.services', href: '#services' },
  { key: 'nav.portfolio', href: '#portfolio' },
  { key: 'nav.blog', href: '#blog' },
  { key: 'nav.contact', href: '#contact' },
]

export function Footer() {
  const t = useI18n()

  return (
    <footer className="bg-paper border-t border-ink-100">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid lg:grid-cols-12 gap-10 mb-10">
          {/* Brand block */}
          <div className="lg:col-span-5">
            <a href="#" className="flex items-center gap-2.5 mb-4 group w-fit">
              <div className="w-8 h-8 bg-brand-500 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:-rotate-6">
                <CodeXml size={16} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display font-[800] text-[1.2rem] text-ink-900">Codading</span>
            </a>
            <p className="text-sm italic text-ink-500 mb-3">{t('footer.tagline')}</p>
            <p className="flex items-center gap-1.5 text-sm text-ink-400">
              <MapPin size={13} />
              {t('footer.madein')}
            </p>
          </div>

          {/* Navigate */}
          <div className="lg:col-span-3">
            <p className="text-[0.75rem] font-bold text-ink-900 uppercase tracking-[0.1em] mb-4">
              {t('footer.navTitle')}
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="text-sm text-ink-500 hover:text-brand-600 transition-colors duration-200"
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div className="lg:col-span-4">
            <p className="text-[0.75rem] font-bold text-ink-900 uppercase tracking-[0.1em] mb-4">
              {t('footer.connectTitle')}
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://wa.me/PLACEHOLDER"
                  className="font-mono text-sm text-ink-500 hover:text-brand-600 transition-colors duration-200"
                >
                  wa.me/PLACEHOLDER
                </a>
              </li>
              <li>
                <a
                  href="mailto:lutfihp@gmail.com"
                  className="font-mono text-sm text-ink-500 hover:text-brand-600 transition-colors duration-200"
                >
                  lutfihp@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-ink-100 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-ink-400">{t('footer.rights')}</p>
          <LocaleToggle />
        </div>
      </div>
    </footer>
  )
}
