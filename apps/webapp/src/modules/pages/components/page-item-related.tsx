import { Card } from '@byline/ui/react'

import { useMediaQuery } from '@/hooks/use-media-query'
import { LangLink } from '@/i18n/components/lang-link'
import { truncate } from '@/utils/utils.general'
import type { Locale } from '@/i18n/i18n-config'
import type { Media, Page } from '@/modules/content/types'
import type { RelatedFormat } from '@/ui/byline/blocks/related-content-block/types'

export function PageItemRelated({
  doc,
  format,
  lng,
}: {
  doc: Page
  format: RelatedFormat
  lng: Locale
}): React.JSX.Element {
  const hasImage = doc.featureImage != null
  const mobile = useMediaQuery('(max-width: 670px)') ?? true

  const url = doc.area === 'root' ? `/${doc.slug}` : `/${doc.area}/${doc.slug}`

  return (
    <Card
      render={<LangLink to={url} lng={lng} />}
      hover={true}
      className="rounded-none shadow-none border dark:border-none group p-3 flex flex-row mb-5 sm:align-top gap-3"
    >
      {hasImage && (
        <div className="related--image not-prose min-w-[100px] max-w-[100px] ">
          <img
            className="m-0 block min-w-full sm:pt-[4px]"
            src={(doc.featureImage as Media)?.sizes?.thumbnail?.url ?? ''}
            alt={doc.title}
          />
        </div>
      )}
      <div className="related--details pb-2 sm-pb:0">
        <h3 className="text-[1.2rem] group-hover:underline mb-2 mt-1 leading-[1.2]">{doc.title}</h3>
        <div className="leading-6">
          {truncate(doc.summary ?? '', mobile ? 75 : 125, false, true)}
        </div>
      </div>
    </Card>
  )
}
