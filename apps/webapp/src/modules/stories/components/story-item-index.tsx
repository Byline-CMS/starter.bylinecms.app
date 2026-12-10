'use client'

import { Button, Card } from '@byline/ui/react'
import cx from 'clsx'

import { useMediaQuery } from '@/hooks/use-media-query'
import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { FeatureImage } from '@/ui/components/feature-image'
import { createQueryString } from '@/utils/utils.framework'
import { formatDate, truncate } from '@/utils/utils.general'
import type { Locale } from '@/i18n/i18n-config'
import type { Media, Story } from '@/modules/content/types'

interface StoryItemIndexProps {
  lng: Locale
  doc: Story
  searchParams?:
    | {
        query?: string
        page?: string
      }
    | undefined
}

export function StoryItemIndex({ lng, doc, searchParams }: StoryItemIndexProps): React.JSX.Element {
  const large = useMediaQuery('(min-width: 1320px)') ?? false
  const summaryTruncateLength = large ? 160 : 120
  const titleTruncateLength = large ? 80 : 60
  const { t } = useTranslations('common')
  const queryString = createQueryString(searchParams)
  return (
    <Card
      render={
        <LangLink
          to={`/stories/${doc.slug}${queryString != null ? `?${queryString}` : ''}`}
          className="no-underline flex flex-col group hover:no-underline"
          lng={lng}
          scroll={true}
        />
      }
      hover={true}
      className="mb-8 sm:mb-0 overflow-hidden"
    >
      {doc.featureImage != null && (
        <FeatureImage
          className={cx(
            { 'component--video-play-overlay': doc.format === 'video' },
            'h-[220px] sm:h-[340px] md:h-[320px] lg:h-[320px] xl:h-[320px] mb-1'
          )}
          media={doc.featureImage as Media}
          bleed={false}
          objectFit="cover"
          size="medium"
        />
      )}
      <div className="story-item-details flex-1 flex flex-col px-[12px] pt-[12px] pb-[24px]">
        <h3 className="m-0 mb-2"> {truncate(doc.title, titleTruncateLength, false, true)}</h3>
        <div className="published mb-1">{formatDate(doc.publishedOn ?? '')}</div>
        <div className="flex-1 leading-[1.4rem] font-normal pb-4">
          {truncate(doc.summary ?? '', summaryTruncateLength, true, true)}
        </div>
        <div className="story-item-actions">
          <Button variant="outlined" size="sm">
            {t('Read More')}
          </Button>
        </div>
      </div>
    </Card>
  )
}
