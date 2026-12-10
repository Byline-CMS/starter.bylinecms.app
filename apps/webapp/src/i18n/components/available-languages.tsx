import type React from 'react'

import { CheckIcon } from '@byline/ui/react'
import cx from 'clsx'
import { twMerge } from 'tailwind-merge'

import { useLocale, useLocaleNavigation } from '@/i18n/hooks/use-locale-navigation'
import { availableLanguageMap as languageMap } from '@/infonomic.config'
import type { ContentLocale } from '../i18n-config'

export function AvailableLanguages({
  advertisedLocales,
  className,
}: {
  advertisedLocales: readonly string[]
  className?: string
}): React.JSX.Element | null {
  const lng = useLocale()
  const { switchContentLocale } = useLocaleNavigation()
  const handleOnClick = (requestedLocale: string) => () => {
    switchContentLocale(requestedLocale as ContentLocale)
  }

  if (advertisedLocales.length > 1) {
    const keys = advertisedLocales
    return (
      <div className={twMerge('not-prose flex gap-2 items-center justify-start mb-2', className)}>
        <span className="text-[0.9rem]">Language:</span>
        {keys.map((availableLanguage) => {
          const active = availableLanguage === lng
          return (
            <button
              type="button"
              aria-label={`select language ${availableLanguage}`}
              tabIndex={0}
              key={availableLanguage}
              onClick={handleOnClick(availableLanguage)}
              className={cx(
                'flex flex-row gap-1 items-center justify-center text-[0.8rem] border min-w-[70px] py-[3px] px-[5px]',
                'bg-gray-50 hover:bg-gray-100 dark:bg-canvas-600/50 dark:hover:bg-canvas-600 dark:border-canvas-700',
                active ? 'text-left' : 'text-center'
              )}
            >
              {active && (
                <span>
                  <CheckIcon
                    width="18px"
                    height="18px"
                    svgClassName="fill-green-600 dark:fill-green-600"
                  />
                </span>
              )}
              <span className="inline-block w-full flex-1 text-black dark:text-gray-300 leading-[1.4]">
                {languageMap[availableLanguage]?.nativeName}
              </span>
            </button>
          )
        })}
      </div>
    )
  }
  return null
}
