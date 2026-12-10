'use client'

import type { SeeAlsoBlockData } from '@byline/generated-types'
import { Container } from '@byline/ui/react'
import cx from 'clsx'

import { SeeAlsoSidebar } from '@/ui/widgets/see-also-sidebar'

interface Props {
  id: string
  block: SeeAlsoBlockData
  constrainedLayout?: boolean
  className?: string
}

export function SeeAlsoBlock({ id, block, className }: Props) {
  if (!block.links?.length) return null

  return (
    <Container id={id} className={cx('px-0', className)}>
      <div className="max-w-[920px] mx-auto">
        <SeeAlsoSidebar
          headingText={block.headingText}
          items={block.links.map((link) => ({
            id: link._id,
            label: link.label,
            url: link.url,
          }))}
        />
      </div>
    </Container>
  )
}
