'use client'

import { Container } from '@byline/ui/react'

import { useSharedContentContext } from '@/context/shared-content-provider'
import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { selectHomeStories } from '../select-stories'
import { StoryTile } from './story-tile'
import type { Locale } from '@/i18n/i18n-config'
import type { Story } from '@/modules/content/types'

import '../home.css'

/**
 * The home page's stories: the featured story (or the most recent) as a large lead tile, and
 * the next two beside it. Renders nothing when there are no published stories.
 */
export function Stories({ lng, featured }: { lng: Locale; featured: Story | null }) {
  const { t } = useTranslations('common')
  const { recentStories } = useSharedContentContext()
  const { lead, rest } = selectHomeStories(featured, recentStories ?? [])
  if (lead == null) return null

  return (
    <section id="home-stories" className="home-section">
      <Container>
        <div className="home-section-head">
          <h2 className="home-heading site-display">{t('Stories')}</h2>
          <LangLink to="/stories" lng={lng} className="home-more">
            {t('All stories')}
          </LangLink>
        </div>
        <div className="home-stories-grid">
          <StoryTile lng={lng} doc={lead} size="lead" />
          {rest.map((doc) => (
            <StoryTile key={doc.slug} lng={lng} doc={doc} size="small" />
          ))}
        </div>
      </Container>
    </section>
  )
}
