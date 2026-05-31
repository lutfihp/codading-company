'use client'

import { useState, useEffect } from 'react'
import { CodeXml, Menu, X, ArrowRight } from 'lucide-react'
import { useI18n } from '@/lib/LocaleContext'
import { LocaleToggle } from './LocaleToggle'

const NAV_LINKS = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.services', href: '#services' },
  { key: 'nav.portfolio', href: '#portfolio' },
  { key: 'nav.blog', href: '#blog' },
  { key: 'nav.contact', href: '#contact' },
]

export function Navbar() {
  const t = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[rgba(250,247,241,.85)] backdrop-blur-md border-b border-ink-100 shadow-nav'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:-rotate-6">
            <CodeXml size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display font-[800] text-[1.35rem] text-ink-900 tracking-tight">
            Codading
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ key, href }) => (
            <li key={key}>
              <a
                href={href}
                className="px-3 py-1.5 rounded-full text-[0.9rem] font-medium text-ink-600 hover:text-ink-900 hover:bg-ink-100/70 transition-all duration-200"
              >
                {t(key)}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <LocaleToggle />
          <a
            href="#contact"
            className="hidden sm:flex items-center gap-1.5 bg-ink-900 text-cream rounded-full px-4 py-2 text-[0.875rem] font-semibold hover:bg-ink-800 transition-colors duration-200"
          >
            {t('nav.cta')}
            <ArrowRight size={14} />
          </a>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-ink-100 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen
              ? <X size={20} className="text-ink-900" />
              : <Menu size={20} className="text-ink-900" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-ink-100 bg-cream/95 backdrop-blur-md">
          <ul className="max-w-6xl mx-auto px-5 py-2">
            {NAV_LINKS.map(({ key, href }) => (
              <li key={key}>
                <a
                  href={href}
                  onClick={closeMenu}
                  className="block py-3 text-[0.95rem] font-medium text-ink-700 hover:text-ink-900 border-b border-ink-100 last:border-0"
                >
                  {t(key)}
                </a>
              </li>
            ))}
            <li className="pt-3 pb-2">
              <a
                href="#contact"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 w-full bg-ink-900 text-cream rounded-full py-3 text-[0.9rem] font-semibold"
              >
                {t('nav.cta')} <ArrowRight size={14} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
