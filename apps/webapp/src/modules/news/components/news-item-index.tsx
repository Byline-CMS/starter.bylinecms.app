'use client'

import { Button, Card } from '@byline/ui/react'
import cx from 'clsx'

import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { FeatureImage } from '@/ui/components/feature-image'
import { createQueryString } from '@/utils/utils.framework'
import { formatDate } from '@/utils/utils.general'
import type { Locale } from '@/i18n/i18n-config'
import type { Media, News } from '@/modules/content/types'

interface NewsItemIndexProps {
  lng: Locale
  doc: News
  className?: string
  searchParams?:
    | {
        query?: string
        page?: string
      }
    | undefined
}

export function NewsItemIndex({
  lng,
  doc,
  searchParams,
  className,
}: NewsItemIndexProps): React.JSX.Element {
  const { t } = useTranslations('common')
  const queryString = createQueryString(searchParams)
  return (
    <Card
      render={
        <LangLink
          to={`/news/${doc.slug}${queryString != null ? `?${queryString}` : ''}`}
          className="no-underline flex flex-col group"
          lng={lng}
          scroll={true}
        />
      }
      hover={true}
      className={cx('p-0 mb-8 sm:mb-0 shadow-none overflow-hidden', className)}
    >
      {doc.featureImage != null && (
        <FeatureImage
          className="h-[220px] sm:h-[340px] md:h-[320px] lg:h-[320px] xl:h-[320px]"
          media={doc.featureImage as Media}
          bleed={false}
          objectFit="cover"
          size="medium"
        />
      )}
      <div className="news-item-details flex flex-1 flex-col px-[12px] pt-[12px] pb-[24px]">
        <h3 className="m-0 mb-2">{doc.title}</h3>
        <div className="published mb-1">{formatDate(doc.publishedOn ?? '')}</div>
        <div className="flex-1 leading-[1.4rem] text-[1rem] font-normal pb-4">{doc.summary}</div>
        <div className="news-item-actions flex-1 flex items-end">
          <Button variant="outlined" size="sm">
            {t('Read More')}
          </Button>
        </div>
      </div>
    </Card>
  )
}
