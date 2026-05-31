'use client'

import { ArrowRight, User } from 'lucide-react'
import { useI18n } from '@/lib/LocaleContext'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const POSTS = [
  { titleKey: 'post1.title', excerptKey: 'post1.excerpt' },
  { titleKey: 'post2.title', excerptKey: 'post2.excerpt' },
  { titleKey: 'post3.title', excerptKey: 'post3.excerpt' },
]

export function Insights() {
  const t = useI18n()
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="blog" ref={ref} className="bg-paper border-y border-ink-100 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div className="max-w-lg">
            <p
              className={`reveal ${isVisible ? 'is-visible' : ''} text-[0.75rem] font-bold text-brand-600 uppercase tracking-[0.18em] mb-4`}
              style={{ transitionDelay: '0ms' }}
            >
              {t('blog.eyebrow')}
            </p>
            <h2
              className={`reveal ${isVisible ? 'is-visible' : ''} font-display font-[800] text-3xl sm:text-[2.6rem] text-ink-900 leading-tight tracking-tight`}
              style={{ transitionDelay: '60ms' }}
            >
              {t('blog.title')}
            </h2>
          </div>
          <div
            className={`reveal ${isVisible ? 'is-visible' : ''} flex items-center gap-2 border border-ink-200 rounded-full px-4 py-2 text-[0.8rem] text-ink-500 self-start sm:self-auto flex-shrink-0`}
            style={{ transitionDelay: '120ms' }}
          >
            <User size={14} />
            {t('blog.byline')}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {POSTS.map(({ titleKey, excerptKey }, i) => (
            <div
              key={titleKey}
              className={`reveal ${isVisible ? 'is-visible' : ''} group flex flex-col rounded-2xl border border-ink-100 bg-cream/60 p-6 hover:bg-cream hover:border-brand-200 transition-all duration-300`}
              style={{ transitionDelay: `${(i + 3) * 60}ms` }}
            >
              <p className="font-mono text-[0.75rem] text-ink-400 mb-3">{t('post.meta')}</p>
              <h3 className="font-display font-[700] text-lg text-ink-900 mb-3 leading-snug">
                {t(titleKey)}
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-5">{t(excerptKey)}</p>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 group/link"
              >
                {t('blog.readmore')}
                <ArrowRight size={14} className="transition-transform duration-200 group-hover/link:translate-x-0.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
