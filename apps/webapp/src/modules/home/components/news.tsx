'use client'

import { Container } from '@byline/ui/react'

import { useSharedContentContext } from '@/context/shared-content-provider'
import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { RECENT_LIMIT } from '@/modules/content/recent'
import { NewsRow } from './news-row'
import type { Locale } from '@/i18n/i18n-config'

import '../home.css'

/** The home page's news: a dated list on a stone band. Renders nothing without published news. */
export function News({ lng }: { lng: Locale }) {
  const { t } = useTranslations('common')
  const { recentNews } = useSharedContentContext()
  if (recentNews == null || recentNews.length === 0) return null

  return (
    <section id="home-news" className="home-section home-section--stone">
      <Container className="home-news-grid">
        <div className="home-section-head home-section-head--stacked">
          <h2 className="home-heading site-display">{t('News')}</h2>
          <LangLink to="/news" lng={lng} className="home-more">
            {t('All news')}
          </LangLink>
        </div>
        <div className="home-news-list">
          {recentNews.slice(0, RECENT_LIMIT).map((doc) => (
            <NewsRow key={doc.slug} lng={lng} doc={doc} />
          ))}
        </div>
      </Container>
    </section>
  )
}
