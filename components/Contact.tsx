'use client'

import { Mail, Clock, ArrowRight } from 'lucide-react'
import { useI18n } from '@/lib/LocaleContext'
import { useScrollReveal } from '@/hooks/useScrollReveal'

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export function Contact() {
  const t = useI18n()
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="contact" ref={ref} className="bg-cream py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="relative rounded-[2rem] bg-ink-900 px-7 py-12 sm:px-14 sm:py-16 overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand-500/30 blur-[80px]" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-clay-500/25 blur-[80px]" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            {/* Left */}
            <div>
              <p
                className={`reveal ${isVisible ? 'is-visible' : ''} text-[0.75rem] font-bold text-brand-300 uppercase tracking-[0.18em] mb-4`}
                style={{ transitionDelay: '0ms' }}
              >
                {t('contact.eyebrow')}
              </p>
              <h2
                className={`reveal ${isVisible ? 'is-visible' : ''} font-display font-[800] text-3xl sm:text-[2.6rem] text-cream leading-tight tracking-tight mb-5`}
                style={{ transitionDelay: '60ms' }}
              >
                {t('contact.title')}
              </h2>
              <p
                className={`reveal ${isVisible ? 'is-visible' : ''} text-ink-200/90 leading-relaxed mb-6`}
                style={{ transitionDelay: '120ms' }}
              >
                {t('contact.body')}
              </p>
              <p
                className={`reveal ${isVisible ? 'is-visible' : ''} flex items-center gap-2 text-sm text-ink-300`}
                style={{ transitionDelay: '180ms' }}
              >
                <Clock size={14} />
                {t('contact.reply')}
              </p>
            </div>

            {/* Right — action cards */}
            <div
              className={`reveal ${isVisible ? 'is-visible' : ''} flex flex-col gap-4`}
              style={{ transitionDelay: '240ms' }}
            >
              {/* WhatsApp */}
              <a
                href="https://wa.me/PLACEHOLDER"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between bg-[#25D366] text-white rounded-2xl px-6 py-5 shadow-lift hover:brightness-105 transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <WhatsAppIcon />
                  <div>
                    <div className="font-semibold">{t('contact.whatsapp')}</div>
                    <div className="font-mono text-[0.75rem] text-white/80">wa.me/PLACEHOLDER</div>
                  </div>
                </div>
                <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              {/* Email */}
              <a
                href="mailto:lutfihp@gmail.com"
                className="group flex items-center justify-between bg-paper text-ink-900 rounded-2xl px-6 py-5 shadow-card hover:shadow-lift transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="font-semibold">{t('contact.email')}</div>
                    <div className="font-mono text-[0.75rem] text-ink-400">lutfihp@gmail.com</div>
                  </div>
                </div>
                <ArrowRight size={18} className="text-ink-400 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
