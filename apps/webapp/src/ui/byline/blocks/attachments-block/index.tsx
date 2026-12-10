'use client'

import { Container } from '@byline/ui/react'
import cx from 'clsx'

import { AttachmentsComponent } from '@/ui/byline/components/attachments'
import type { Locale } from '@/i18n/i18n-config'

interface Props {
  id: string
  block: any // Populated Byline block; checked against the schemas in render-blocks.tsx
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function AttachmentsBlock({
  id,
  block,
  className,
  constrainedLayout,
  lng,
}: Props): React.JSX.Element {
  return (
    <Container
      id={id}
      className={cx('pt-2 pb-4 bg-(--block-ground)', { 'px-0': constrainedLayout }, className)}
    >
      <div className="mx-auto max-w-[920px]">
        <AttachmentsComponent
          lng={'en'}
          headingText={block.headingText}
          format={block.format}
          attachments={block.attachments}
        />
      </div>
    </Container>
  )
}
