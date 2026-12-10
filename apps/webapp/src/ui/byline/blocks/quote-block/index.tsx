'use client'

/**
 * TODO: Refactor into related content types or styles, based on a style
 * option in the CMS
 */

import { Container } from '@byline/ui/react'
import cx from 'clsx'

import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import { mediaOf } from '@/ui/utils/media-view'
import type { Locale } from '@/i18n/i18n-config'

interface Props {
  id: string
  block: any // Populated Byline block; checked against the schemas in render-blocks.tsx
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function QuoteBlock({
  id,
  block,
  lng,
  className,
  constrainedLayout,
}: Props): React.JSX.Element | null {
  const quote = block
  const quoteText: Record<string, any> = quote.quoteText
  const image = mediaOf(quote?.image)

  if (quote == null) {
    return null
  }

  return (
    <Container
      id={id}
      className={cx(
        'blockquote-wrapper bg-(--block-ground) py-8 not-prose',
        { 'px-0': constrainedLayout },
        className
      )}
    >
      <blockquote
        className={cx(
          'blockquote my-0 relative not-italic w-full max-w-[800px] mx-auto pl-[20px] pt-9 pb-8 prose ',
          'border-l-0 border-t border-b border-t-canvas-200 border-b-canvas-200',
          'after:absolute after:content-["“"] after:leading-[0] after:text-[7rem] after:top-[80px] after:left-[5px]',
          'after:text-primary-700 dark:after:text-white'
        )}
      >
        <div
          className={cx(
            'super-quote font-display font-[600] text-[2.2rem] leading-10 sm:text-[2.2rem]',
            'text-primary-700 dark:text-gray-200 mb-3 pl-10'
          )}
        >
          {quote.highlightQuote}
        </div>

        <div
          className={cx(
            'body flex flex-col sm:flex-row gap-6 items-start justify-center sm:pl-4',
            { 'max-w-[800px]': image != null },
            { 'max-w-[700px]': image == null }
          )}
        >
          {image?.sizes?.thumbnail_webp?.url != null && (
            <div className="image basis-[90px] flex items-center justify-center mt-2">
              <img
                className="not-prose block max-w-[100px] w-[100px] max-h-[100px] h-[100px] sm:max-w-[120px] sm:w-[120px] sm:max-h-[120px] sm:h-[120px] rounded-full overflow-hidden"
                src={image?.sizes?.thumbnail_webp?.url}
                alt={quote.source}
              />
            </div>
          )}
          <div className="details">
            <div className="quote-text text-lg mb-2 font-normal [&_p]:my-3 [&_p:first-of-type]:mt-0 text-gray-900 dark:text-gray-200">
              <LexicalRichText lng={lng} nodes={quoteText?.root?.children} />
            </div>
            <cite className="source text-primary-400 dark:text-gray-200">
              &mdash;&nbsp;{quote.source}
            </cite>
          </div>
        </div>
      </blockquote>
    </Container>
  )
}
