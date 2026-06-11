'use client'

import Image from 'next/image'
import { ExternalLink, Info } from 'lucide-react'
import { useI18n } from '@/lib/LocaleContext'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { IMAGES } from '@/lib/images'

type ProjectCardProps = {
  title: string
  desc: string
  stack: string[]
  imageUrl: string
  badge: 'personal' | 'concept'
  badgeLabel: string
  conceptNote: string
  liveLabel?: string
  liveUrl?: string
  wide?: boolean
  isVisible: boolean
  delay: number
}

function ProjectCard({
  title, desc, stack, imageUrl, badge, badgeLabel, conceptNote,
  liveLabel, liveUrl, wide, isVisible, delay,
}: ProjectCardProps) {
  return (
    <div
      className={`reveal ${isVisible ? 'is-visible' : ''} group rounded-3xl border border-ink-100 bg-paper shadow-card hover:shadow-lift transition-shadow duration-300 overflow-hidden ${wide ? 'md:flex md:flex-row' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image area */}
      <div className={`relative ${wide ? 'md:w-1/2 aspect-[4/3] md:aspect-auto' : 'aspect-[16/10]'} flex-shrink-0`}>
        {imageUrl ? (
          <Image src={imageUrl} alt={title} fill className="object-cover" />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, #F1EBDF 0, #F1EBDF 2px, #FAF7F1 2px, #FAF7F1 8px)',
            }}
          />
        )}
        {badge === 'personal' ? (
          <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-brand-500 text-white rounded-full px-3 py-1 text-[0.72rem] font-bold">
            <span className="w-1 h-1 rounded-full bg-white" />
            {badgeLabel}
          </span>
        ) : (
          <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-paper/95 border border-ink-200 text-ink-700 rounded-full px-3 py-1 text-[0.72rem] font-bold">
            <span className="w-1 h-1 rounded-full bg-sage-500" />
            {badgeLabel}
          </span>
        )}
      </div>

      {/* Content */}
      <div className={`p-6 sm:p-7 flex flex-col ${wide ? 'justify-center' : ''}`}>
        <h3 className="font-display font-[700] text-xl text-ink-900 mb-2">{title}</h3>
        <p className="text-sm text-ink-500 leading-relaxed mb-4 flex-1">{desc}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {stack.map((tag) => (
            <span key={tag} className="bg-ink-100 text-ink-600 rounded-md px-2.5 py-1 text-xs">
              {tag}
            </span>
          ))}
        </div>
        {liveLabel && liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 group/link"
          >
            {liveLabel}
            <ExternalLink size={14} className="transition-transform duration-200 group-hover/link:translate-x-0.5" />
          </a>
        )}
        {badge === 'concept' && (
          <p className="inline-flex items-center gap-1.5 text-xs text-ink-400 italic">
            <Info size={12} />
            {conceptNote}
          </p>
        )}
      </div>
    </div>
  )
}

export function Portfolio() {
  const t = useI18n()
  const { ref, isVisible } = useScrollReveal()
  const conceptNote = t('badge.conceptNote')

  return (
    <section id="portfolio" ref={ref} className="bg-cream py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p
            className={`reveal ${isVisible ? 'is-visible' : ''} text-[0.75rem] font-bold text-brand-600 uppercase tracking-[0.18em] mb-4`}
            style={{ transitionDelay: '0ms' }}
          >
            {t('portfolio.eyebrow')}
          </p>
          <h2
            className={`reveal ${isVisible ? 'is-visible' : ''} font-display font-[800] text-3xl sm:text-[2.6rem] text-ink-900 leading-tight tracking-tight mb-4`}
            style={{ transitionDelay: '60ms' }}
          >
            {t('portfolio.title')}
          </h2>
          <p
            className={`reveal ${isVisible ? 'is-visible' : ''} text-ink-500`}
            style={{ transitionDelay: '120ms' }}
          >
            {t('portfolio.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          <ProjectCard
            title={t('proj1.title')}
            desc={t('proj1.desc')}
            stack={['Next.js', 'TypeScript', 'Tailwind CSS', 'Embla Carousel']}
            imageUrl={IMAGES.proj1}
            badge="concept"
            badgeLabel={t('badge.concept')}
            conceptNote={conceptNote}
            liveLabel={t('proj1.live')}
            liveUrl="https://concept-cafe.codading.site"
            isVisible={isVisible}
            delay={180}
          />
          <ProjectCard
            title={t('proj2.title')}
            desc={t('proj2.desc')}
            stack={['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion']}
            imageUrl={IMAGES.proj2}
            badge="concept"
            badgeLabel={t('badge.concept')}
            conceptNote={conceptNote}
            liveLabel={t('proj2.live')}
            liveUrl="https://concept-clinic.codading.site"
            isVisible={isVisible}
            delay={240}
          />
          <div className="md:col-span-2">
            <ProjectCard
              title={t('proj3.title')}
              desc={t('proj3.desc')}
              stack={['SvelteKit', 'FastAPI', 'MongoDB', 'TypeScript', 'Python']}
              imageUrl={IMAGES.proj3}
              badge="personal"
              badgeLabel={t('badge.personal')}
              conceptNote={conceptNote}
              liveLabel={t('proj3.live')}
              liveUrl="https://mutawazinprivate.com"
              wide
              isVisible={isVisible}
              delay={300}
            />
          </div>
          <ProjectCard
            title={t('proj4.title')}
            desc={t('proj4.desc')}
            stack={['Next.js 15', 'TypeScript', 'Tailwind CSS', 'next-intl']}
            imageUrl={IMAGES.proj4}
            badge="concept"
            badgeLabel={t('badge.concept')}
            conceptNote={conceptNote}
            liveLabel={t('proj4.live')}
            liveUrl="https://concept-school.codading.site"
            isVisible={isVisible}
            delay={360}
          />
          <ProjectCard
            title={t('proj5.title')}
            desc={t('proj5.desc')}
            stack={['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS']}
            imageUrl={IMAGES.proj5}
            badge="concept"
            badgeLabel={t('badge.concept')}
            conceptNote={conceptNote}
            liveLabel={t('proj5.live')}
            liveUrl="https://concept-wedding-planner.codading.site"
            isVisible={isVisible}
            delay={420}
          />
        </div>
      </div>
    </section>
  )
}
