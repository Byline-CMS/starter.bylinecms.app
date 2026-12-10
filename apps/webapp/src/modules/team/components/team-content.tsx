import cx from 'clsx'

import { AvailableLanguages } from '@/i18n/components/available-languages'
import { LexicalRichText } from '@/ui/byline/components/richtext-lexical'
import { SocialShare } from '@/ui/components/social-share'
import { TeamBioPhoto } from './team-bio-photo'
import type { Locale } from '@/i18n/i18n-config'
import type { Bio, Biopic } from '@/modules/content/types'

export function TeamContent({
  lng,
  doc,
  showTitle = true,
}: {
  lng: Locale
  doc: Bio
  showTitle?: boolean
}): React.JSX.Element {
  const content: Record<string, any> = doc?.content ?? {}
  const _bioPic = doc.photo as Biopic
  return (
    <article
      className={cx(
        'doc mx-auto mt-0 max-w-[940px]',
        'prose prose-xl prose-canvas ',
        'md:prose-lg'
      )}
    >
      {showTitle && <h1 className="title">{doc?.name}</h1>}

      <div className="flex gap-4 flex-col sm:flex-row sm:items-center mb-5">
        <AvailableLanguages
          className="mb-0 mt-1"
          advertisedLocales={(doc as { availableLocales?: string[] }).availableLocales ?? []}
        />
        <SocialShare title={doc?.name ?? ''} />
      </div>
      <div className="relative sm:grid gap-7 sm:grid-cols-[270px_1fr]">
        <div className="pt-2 mb-4">
          <TeamBioPhoto view="details" doc={doc} />
          <div
            className={cx(
              'leading-[1.4rem] font-semibold pb-4 text-lg mx-auto  max-w-[260px] sm:max-w-[220px]',
              'text-primary-400 dark:text-accent-400'
            )}
          >
            {doc.position}
          </div>
        </div>
        <div className="mt-2 [&_p]:mt-0">
          <LexicalRichText lng={lng} nodes={content?.root?.children} />
        </div>
      </div>
    </article>
  )
}
