import { Button, Container } from '@byline/ui/react'
import cx from 'clsx'

import { useSharedContentContext } from '@/context/shared-content-provider'
import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { RECENT_BLOCK_LIMIT } from '@/modules/content/recent'
import { StoryItemSidebar } from '@/modules/stories/components/story-item-sidebar'
import type { Locale } from '@/i18n/i18n-config'
import type { RecentStoriesBlockData } from '~/blocks/recent-stories-block'

interface Props {
  id: string
  block: RecentStoriesBlockData
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function RecentStoriesBlock({
  id,
  block,
  className,
  constrainedLayout,
  lng,
}: Props): React.JSX.Element {
  const { recentStories } = useSharedContentContext()
  const { t } = useTranslations('common')

  return (
    <Container
      id={id}
      className={cx('pb-4 bg-(--block-ground) mb-6', { 'px-0': constrainedLayout }, className)}
    >
      <div className="mx-auto max-w-[920px] pl-[3px]">
        <h2 className="m-0 mb-4 text-[1.7rem] text-primary-400 dark:text-accent-400">
          {block.heading || t('Recent Stories')}
        </h2>
        {recentStories?.slice(0, RECENT_BLOCK_LIMIT).map((story) => (
          <StoryItemSidebar key={story.id} doc={story} lng={lng} />
        ))}
        <div className="flex justify-start my-3 not-prose">
          <Button size="sm" render={<LangLink className="ml-2" to="/stories" lng={lng} />}>
            {t('View All Stories')}
          </Button>
        </div>
      </div>
    </Container>
  )
}
