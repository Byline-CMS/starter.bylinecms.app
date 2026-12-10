import { LangLink } from '@/i18n/components/lang-link'
import { Photo } from '@/ui/components/photo'
import { formatDate } from '@/utils/utils.general'
import type { Locale } from '@/i18n/i18n-config'
import type { Media, News } from '@/modules/content/types'

import '../home.css'

/** One news item in the home page's dated list. The whole row is the link. */
export function NewsRow({ lng, doc }: { lng: Locale; doc: News }): React.JSX.Element {
  return (
    <LangLink to={`/news/${doc.slug}`} lng={lng} className="home-news-row">
      {doc.publishedOn && (
        <time className="home-news-date" dateTime={doc.publishedOn}>
          {formatDate(doc.publishedOn, lng)}
        </time>
      )}
      <span className="home-news-text">
        <span className="home-news-title">{doc.title}</span>
        {doc.summary && <span className="home-news-summary">{doc.summary}</span>}
      </span>
      {/* The square `card` crop; the wider variants are the fallback. */}
      <Photo
        media={doc.featureImage as Media | null}
        sizes="88px"
        prefer={['card', 'mobile']}
        className="home-news-thumb"
      />
    </LangLink>
  )
}
