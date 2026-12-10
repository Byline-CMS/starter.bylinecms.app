'use client'

import { Alert } from '@byline/ui/react'
import cx from 'clsx'

import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import type { Locale } from '@/i18n/i18n-config'

export interface AnnouncementProps {
  content: Record<string, any>
  lng: Locale
}

export function Announcement({ content, lng }: AnnouncementProps): React.JSX.Element | null {
  if (content != null) {
    return (
      <Alert
        intent="primary"
        icon={false}
        className={cx(
          'dark bg-none rounded-none bg-theme-600 dark:bg-canvas-600 border-none w-full max-w-full m-0 pt-2 pb-1 px-[18px]',
          '[&_p]:m-0 [&_p]:mb-1 [&_a]:underline text-white z-10'
        )}
      >
        <LexicalRichText lng={lng} nodes={content?.root?.children} />
      </Alert>
    )
  }
  return null
}
