import { Button, Container } from '@byline/ui/react'
import cx from 'clsx'

import { useSharedContentContext } from '@/context/shared-content-provider'
import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { RECENT_BLOCK_LIMIT } from '@/modules/content/recent'
import { NewsItemSidebar } from '@/modules/news/components/news-item-sidebar'
import type { Locale } from '@/i18n/i18n-config'
import type { RecentNewsBlockData } from '~/blocks/recent-news-block'

interface Props {
  id: string
  block: RecentNewsBlockData
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function RecentNewsBlock({
  id,
  block,
  className,
  constrainedLayout,
  lng,
}: Props): React.JSX.Element {
  const { recentNews } = useSharedContentContext()
  const { t } = useTranslations('common')

  return (
    <Container
      id={id}
      className={cx('pb-4 bg-(--block-ground) mb-6', { 'px-0': constrainedLayout }, className)}
    >
      <div className="mx-auto max-w-[920px] pl-[3px]">
        <h2 className="m-0 mb-4 text-[1.7rem] text-primary-400 dark:text-accent-400">
          {block.heading || t('Recent News')}
        </h2>
        {recentNews?.slice(0, RECENT_BLOCK_LIMIT).map((news) => (
          <NewsItemSidebar key={news.id} doc={news} lng={lng} />
        ))}
        <div className="flex justify-start mt-3 not-prose">
          <Button size="sm" render={<LangLink className="ml-2" to="/news" lng={lng} />}>
            {t('View All News')}
          </Button>
        </div>
      </div>
    </Container>
  )
}
