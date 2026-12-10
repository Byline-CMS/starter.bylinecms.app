'use client'

import { Container } from '@byline/ui/react'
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

export function RichTextBlock({
  id,
  block,
  lng,
  className,
  constrainedLayout,
}: Props): React.JSX.Element {
  // Assign the 'broader' type of { k: string]: unknown;}[] for content, to the
  // slightly 'less' broad type of Record<string, any> to prevent typescript errors
  // when accessing properties of content.
  // TODO: a better approach would be to create an interface, or type for the
  // lexical richText field.
  const content: Record<string, any> = block?.richText
  const constrainedWith = block?.constrainedWidth

  return (
    <Container
      id={id}
      className={cx(
        'pt-4 bg-(--block-ground)',
        { 'max-w-full sm:max-w-full lg:max-w-full xl:max-w-full': constrainedWith === false },
        { 'px-0': constrainedLayout },
        className
      )}
    >
      <div className={cx('mx-auto', { 'max-w-[920px]': constrainedWith === true })}>
        <LexicalRichText lng={lng} nodes={content?.root?.children} />
      </div>
    </Container>
  )
}
