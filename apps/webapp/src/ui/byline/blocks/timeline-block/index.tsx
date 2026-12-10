'use client'

/**
 * TODO: Refactor into related content types or styles, based on a style
 * option in the CMS
 */

import { Container, Timeline } from '@byline/ui/react'
import cx from 'clsx'

import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import type { Locale } from '@/i18n/i18n-config'

interface Props {
  id: string
  block: any // Populated Byline block; checked against the schemas in render-blocks.tsx
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function TimelineBlock({
  id,
  block,
  lng,
  className,
  constrainedLayout,
}: Props): React.JSX.Element | null {
  const fields = block

  if (fields?.items == null || fields?.items.length === 0) {
    return null
  }

  return (
    <Container
      id={id}
      className={cx('bg-(--block-ground) pt-4', { 'px-0': constrainedLayout }, className)}
    >
      <div className="mx-auto max-w-[920px]">
        <h2 className="mb-6 mt-0">{fields?.title}</h2>
        <Timeline className="ml-4 not-prose">
          <Timeline.Root>
            {fields.items?.map((item: any) => {
              const title = item.title
              const description: Record<string, any> = item.description
              const period = item.period
              return (
                <Timeline.Item key={item._id}>
                  <Timeline.Icon />
                  <Timeline.Heading className="text-primary-400 dark:text-accent-400">
                    {title}
                  </Timeline.Heading>
                  <Timeline.Date>{period}</Timeline.Date>
                  <Timeline.Content>
                    <LexicalRichText lng={lng} nodes={description?.root?.children} />
                  </Timeline.Content>
                </Timeline.Item>
              )
            })}
          </Timeline.Root>
        </Timeline>
      </div>
    </Container>
  )
}
