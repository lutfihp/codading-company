'use client'

import { ArrowRight } from 'lucide-react'
import { useI18n } from '@/lib/LocaleContext'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export function Hero() {
  const t = useI18n()
  const { ref, isVisible } = useScrollReveal()

  return (
    <section ref={ref} className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* Dotted texture */}
      <div
        className="absolute inset-0 -z-10 opacity-70"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(34,31,27,.06) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      {/* Amber blob */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-200/55 blur-[90px] -z-10" />
      {/* Clay blob */}
      <div className="absolute top-1/3 -left-40 w-[400px] h-[400px] rounded-full bg-clay-100/70 blur-[100px] -z-10" />
      {/* Sage blob */}
      <div className="absolute -bottom-20 right-1/3 w-[350px] h-[350px] rounded-full bg-sage-100/70 blur-[90px] -z-10" />
      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-cream -z-10" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <div
            className={`reveal ${isVisible ? 'is-visible' : ''} inline-flex items-center gap-2 border border-ink-200 bg-paper/70 rounded-full px-4 py-1.5 text-[0.75rem] font-bold text-ink-600 uppercase tracking-[0.18em] mb-6`}
            style={{ transitionDelay: '0ms' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
            {t('hero.eyebrow')}
          </div>

          <h1
            className={`reveal ${isVisible ? 'is-visible' : ''} font-display font-[800] text-[2.2rem] sm:text-6xl leading-[1.1] sm:leading-[1.03] tracking-tight text-ink-900 mb-6`}
            style={{ transitionDelay: '60ms' }}
          >
            {t('hero.title')}
          </h1>

          <p
            className={`reveal ${isVisible ? 'is-visible' : ''} text-lg sm:text-xl text-ink-600 max-w-2xl mb-8`}
            style={{ transitionDelay: '120ms' }}
          >
            {t('hero.subtitle')}
            <strong className="text-ink-900 font-semibold">{t('hero.subtitle.strong')}</strong>
            {t('hero.subtitle.after')}
          </p>

          <div
            className={`reveal ${isVisible ? 'is-visible' : ''} flex flex-col sm:flex-row gap-3 mb-8`}
            style={{ transitionDelay: '180ms' }}
          >
            <a
              href="#portfolio"
              className="flex items-center justify-center gap-2 bg-brand-500 text-white rounded-full px-6 py-3.5 font-semibold shadow-card hover:bg-brand-600 hover:shadow-lift transition-all duration-200"
            >
              {t('hero.cta1')} <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 bg-paper border border-ink-200 text-ink-900 rounded-full px-6 py-3.5 font-semibold hover:border-ink-300 hover:bg-ink-100/50 transition-all duration-200"
            >
              {t('hero.cta2')}
            </a>
          </div>

          <p
            className={`reveal ${isVisible ? 'is-visible' : ''} text-sm text-ink-500`}
            style={{ transitionDelay: '240ms' }}
          >
            {t('hero.trust')}
          </p>
        </div>
      </div>
    </section>
  )
}
