'use client'

import type React from 'react'

import { Container } from '@byline/ui/react'

import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { Photo } from '@/ui/components/photo'
import type { Locale } from '@/i18n/i18n-config'
import type { Media } from '@/modules/content/types'

import '../home.css'

interface HeroProps {
  lng: Locale
  /** The large line: Site settings' hero headline, or the site name. */
  headline: string
  summary?: string | null
  /** Site settings' hero image. Without one the hero is a slate band with the same text. */
  image?: Media | null
}

/**
 * The home page hero: a full-width photograph with the headline, summary and one link at its
 * foot. The header sits over its top edge (see `site-header.css`).
 */
export function Hero({ lng, headline, summary, image }: HeroProps): React.JSX.Element {
  const { t } = useTranslations('common')

  return (
    <section id="hero" className="home-hero">
      <Photo media={image} sizes="100vw" priority className="home-hero-media" />
      <div className="home-hero-shade" aria-hidden />
      <Container className="home-hero-inner">
        <div className="home-hero-text">
          <span className="home-hero-bar" aria-hidden />
          <h1 className="home-hero-headline site-display">{headline}</h1>
          {summary != null && summary !== '' && <p className="home-hero-summary">{summary}</p>}
          <LangLink to="/stories" lng={lng} className="site-button-blaze">
            {t('Read the stories')}
          </LangLink>
        </div>
      </Container>
    </section>
  )
}
