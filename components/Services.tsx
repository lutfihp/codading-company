'use client'

import { CodeXml, Package, Palette, RefreshCw } from 'lucide-react'
import { useI18n } from '@/lib/LocaleContext'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const SERVICES = [
  { icon: CodeXml, tileClass: 'bg-brand-500', titleKey: 'svc1.title', descKey: 'svc1.desc' },
  { icon: Package, tileClass: 'bg-clay-500', titleKey: 'svc2.title', descKey: 'svc2.desc' },
  { icon: Palette, tileClass: 'bg-sage-500', titleKey: 'svc3.title', descKey: 'svc3.desc' },
  { icon: RefreshCw, tileClass: 'bg-ink-800', titleKey: 'svc4.title', descKey: 'svc4.desc' },
]

export function Services() {
  const t = useI18n()
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="services" ref={ref} className="bg-paper border-y border-ink-100 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p
            className={`reveal ${isVisible ? 'is-visible' : ''} text-[0.75rem] font-bold text-brand-600 uppercase tracking-[0.18em] mb-4`}
            style={{ transitionDelay: '0ms' }}
          >
            {t('services.eyebrow')}
          </p>
          <h2
            className={`reveal ${isVisible ? 'is-visible' : ''} font-display font-[800] text-3xl sm:text-[2.6rem] text-ink-900 leading-tight tracking-tight mb-4`}
            style={{ transitionDelay: '60ms' }}
          >
            {t('services.title')}
          </h2>
          <p
            className={`reveal ${isVisible ? 'is-visible' : ''} text-ink-500`}
            style={{ transitionDelay: '120ms' }}
          >
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {SERVICES.map(({ icon: Icon, tileClass, titleKey, descKey }, i) => (
            <div
              key={titleKey}
              className={`reveal ${isVisible ? 'is-visible' : ''} group rounded-2xl border border-ink-100 bg-cream/60 p-7 hover:bg-paper hover:border-brand-200 hover:shadow-lift transition-all duration-300`}
              style={{ transitionDelay: `${(i + 3) * 60}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:-translate-y-0.5 ${tileClass}`}>
                <Icon size={22} className="text-white" />
              </div>
              <h3 className="font-display font-[700] text-xl text-ink-900 mb-2">{t(titleKey)}</h3>
              <p className="text-sm text-ink-500 leading-relaxed">{t(descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
