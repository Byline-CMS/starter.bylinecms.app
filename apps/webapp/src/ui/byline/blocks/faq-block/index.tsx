'use client'

/**
 * TODO: Refactor into related content types or styles, based on a style
 * option in the CMS
 */

import { useEffect, useState } from 'react'

import { Accordion, ChevronDownIcon, Container } from '@byline/ui/react'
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

export function FAQBlock({
  id,
  block,
  lng,
  className,
  constrainedLayout,
}: Props): React.JSX.Element | null {
  const { faq } = block as { faq?: any[] }
  const [active, setActive] = useState<string[]>([])

  useEffect(() => {
    const url: URL = new URL(window.location.href)
    const params: URLSearchParams = url.searchParams
    const q: string | null = params.get('q')
    if (q != null && q.length > 0) {
      setActive([q])
    }
  }, []) // Run only once on load

  if (faq == null || faq.length === 0) {
    return null
  }

  return (
    <>
      <style>
        {`
        .accordion-chevron {
          transition: transform 300ms cubic-bezier(0.87, 0, 0.13, 1);
        }

        .accordion-trigger[data-state="open"] .accordion-chevron {
          transform: rotate(180deg);
        }
      `}
      </style>

      <Container
        id={id}
        className={cx('bg-(--block-ground) pt-4', { 'px-0': constrainedLayout }, className)}
      >
        <div className="mx-auto max-w-[920px]">
          <Accordion.Root
            render={<ul className="my-0 list-none list-outside p-0" />}
            multiple
            value={active}
            onValueChange={(value) => setActive(value as string[])}
          >
            {faq?.map((item) => {
              const question = item.question
              const answer: Record<string, any> = item.answer
              return (
                <Accordion.Item
                  key={item?._id}
                  value={item?._id as string}
                  render={
                    <li className="faq-item bg-primary-25 dark:bg-canvas-700/80 rounded-md mb-2" />
                  }
                >
                  <Accordion.Trigger
                    nativeButton={false}
                    render={
                      // biome-ignore lint/a11y/useHeadingContent: Accordion.Trigger injects its children ({question}) into this element, so the heading is not empty at runtime.
                      <h2 className="faq-question accordion-trigger flex justify-between font-semibold text-[1.3rem] m-0 pt-4 px-6 pb-4" />
                    }
                  >
                    {question}
                    <ChevronDownIcon className="accordion-chevron" />
                  </Accordion.Trigger>
                  <Accordion.Panel>
                    <div className="faq-content prose text-lg sm:text-base px-6 pb-2 mb-2 [&_p]:mt-0">
                      <LexicalRichText lng={lng} nodes={answer?.root?.children} />
                    </div>
                  </Accordion.Panel>
                </Accordion.Item>
              )
            })}
          </Accordion.Root>
        </div>
      </Container>
    </>
  )
}
