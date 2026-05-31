'use client'

import { Award, MessageCircle, Clock } from 'lucide-react'
import { useI18n } from '@/lib/LocaleContext'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const PILLARS = [
  {
    icon: Award,
    tileClass: 'bg-brand-50 text-brand-600',
    titleKey: 'about.pillar1.title',
    descKey: 'about.pillar1.desc',
  },
  {
    icon: MessageCircle,
    tileClass: 'bg-clay-100 text-clay-600',
    titleKey: 'about.pillar2.title',
    descKey: 'about.pillar2.desc',
  },
  {
    icon: Clock,
    tileClass: 'bg-sage-100 text-sage-600',
    titleKey: 'about.pillar3.title',
    descKey: 'about.pillar3.desc',
  },
]

export function About() {
  const t = useI18n()
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="about" ref={ref} className="bg-cream py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Narrative */}
          <div className="lg:col-span-7">
            <p
              className={`reveal ${isVisible ? 'is-visible' : ''} text-[0.75rem] font-bold text-brand-600 uppercase tracking-[0.18em] mb-4`}
              style={{ transitionDelay: '0ms' }}
            >
              {t('about.eyebrow')}
            </p>
            <h2
              className={`reveal ${isVisible ? 'is-visible' : ''} font-display font-[800] text-3xl sm:text-[2.6rem] text-ink-900 leading-tight tracking-tight mb-6`}
              style={{ transitionDelay: '60ms' }}
            >
              {t('about.title')}
            </h2>
            <p
              className={`reveal ${isVisible ? 'is-visible' : ''} text-lg text-ink-600 mb-4`}
              style={{ transitionDelay: '120ms' }}
            >
              {t('about.lead')}
              <strong className="text-ink-900 font-semibold">{t('about.lead.strong')}</strong>
              {t('about.lead.after')}
            </p>
            <p
              className={`reveal ${isVisible ? 'is-visible' : ''} text-ink-500`}
              style={{ transitionDelay: '180ms' }}
            >
              {t('about.body')}
            </p>
          </div>

          {/* Pillars */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {PILLARS.map(({ icon: Icon, tileClass, titleKey, descKey }, i) => (
              <div
                key={titleKey}
                className={`reveal ${isVisible ? 'is-visible' : ''} flex gap-4 rounded-2xl border border-ink-100 bg-paper p-5 shadow-card`}
                style={{ transitionDelay: `${(i + 2) * 60}ms` }}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${tileClass}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-display font-[700] text-xl text-ink-900 mb-1">{t(titleKey)}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed">{t(descKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
