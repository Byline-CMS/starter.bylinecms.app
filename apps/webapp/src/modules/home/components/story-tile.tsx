import cx from 'clsx'

import { LangLink } from '@/i18n/components/lang-link'
import { Photo } from '@/ui/components/photo'
import { formatDate } from '@/utils/utils.general'
import type { Locale } from '@/i18n/i18n-config'
import type { Media, Story } from '@/modules/content/types'

import '../home.css'

interface StoryTileProps {
  lng: Locale
  doc: Story
  /** `lead`: the photograph fills the tile with the text over it. `small`: photograph, then text. */
  size: 'lead' | 'small'
}

/** One story on the home page. The whole tile is the link. */
export function StoryTile({ lng, doc, size }: StoryTileProps): React.JSX.Element {
  const lead = size === 'lead'
  return (
    <LangLink
      to={`/stories/${doc.slug}`}
      lng={lng}
      className={cx('home-story', lead ? 'home-story--lead' : 'home-story--small')}
    >
      <div
        className={cx('home-story-photo', {
          'component--video-play-overlay': doc.format === 'video',
        })}
      >
        <Photo
          media={doc.featureImage as Media | null}
          sizes={lead ? '(min-width: 66rem) 66vw, 100vw' : '(min-width: 66rem) 33vw, 100vw'}
        />
      </div>
      <div className="home-story-text">
        {lead && <span className="home-story-bar" aria-hidden />}
        <h3 className="home-story-title site-display">{doc.title}</h3>
        {doc.publishedOn && (
          <time className="home-story-date" dateTime={doc.publishedOn}>
            {formatDate(doc.publishedOn, lng)}
          </time>
        )}
        {lead && doc.summary && <span className="home-story-summary">{doc.summary}</span>}
      </div>
    </LangLink>
  )
}
