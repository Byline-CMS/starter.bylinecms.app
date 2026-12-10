'use client'

import { useSiteSettings } from '@/modules/content/settings/provider'
import { hasSocialLinks } from './social-links'
import type { Locale } from '@/i18n/i18n-config'

/** The footer's social links under their heading; nothing when Site settings hold no link. */
export function SocialBottom({
  lng: _lng,
  heading,
  headingClassName,
}: {
  lng: Locale
  heading: string
  headingClassName?: string
}): React.JSX.Element | null {
  const settings = useSiteSettings()
  if (!hasSocialLinks(settings?.socialMedia)) return null

  return (
    <div>
      <div className={headingClassName}>{heading}</div>
      <ul className="m-0 ml-[-0.5em] flex list-none gap-2 p-0 sm:ml-0 lg:mr-[-0.125em] lg:justify-end">
        {settings?.socialMedia?.facebook && (
          <li>
            <a
              href={settings.socialMedia.facebook}
              className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full border-none bg-white/15 p-[6px] transition-colors duration-200 ease-in-out hover:bg-white/30"
              title="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                role="presentation"
                className="block h-[75%] w-[75%] fill-white text-white"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
          </li>
        )}

        {settings?.socialMedia?.instagram && (
          <li>
            <a
              href={settings.socialMedia.instagram}
              className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full border-none bg-white/15 p-[6px] transition-colors duration-200 ease-in-out hover:bg-white/30"
              title="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                role="presentation"
                className="block h-[97%] w-[97%] fill-white text-white"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 568 586"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M552.47,426.03c0,74.41-60.53,134.94-134.94,134.94H152.47c-74.41,0-134.94-60.53-134.94-134.94V160.97c0-74.41,60.53-134.94,134.94-134.94h265.05c74.41,0,134.94,60.53,134.94,134.94v265.05h0ZM417.53,84.24H152.47c-42.31,0-76.73,34.42-76.73,76.73v265.05c0,42.31,34.42,76.73,76.73,76.73h265.05c42.31,0,76.73-34.42,76.73-76.73V160.97c0-42.31-34.42-76.73-76.73-76.73Z" />
                <path d="M427.2,184.22c-17.98,0-32.6-14.62-32.6-32.6s14.62-32.6,32.6-32.6,32.6,14.62,32.6,32.6-14.62,32.6-32.6,32.6Z" />
                <path d="M284.99,431.27c-75.96,0-137.77-61.81-137.77-137.78s61.81-137.77,137.77-137.77,137.78,61.81,137.78,137.77-61.81,137.78-137.78,137.78ZM284.99,213.95c-43.85,0-79.56,35.69-79.56,79.54s35.71,79.57,79.56,79.57,79.56-35.71,79.56-79.57c0-43.85-35.69-79.54-79.56-79.54Z" />
              </svg>
            </a>
          </li>
        )}
        {settings?.socialMedia?.youtube && (
          <li>
            <a
              href={settings.socialMedia.youtube}
              className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full border-none bg-white/15 p-[6px] transition-colors duration-200 ease-in-out hover:bg-white/30"
              title="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                role="presentation"
                className="block h-[100%] w-[100%] scale-125 fill-white text-white"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 512 512"
              >
                <path d="M422.6 193.6c-5.3-45.3-23.3-51.6-59-54 -50.8-3.5-164.3-3.5-215.1 0 -35.7 2.4-53.7 8.7-59 54 -4 33.6-4 91.1 0 124.8 5.3 45.3 23.3 51.6 59 54 50.9 3.5 164.3 3.5 215.1 0 35.7-2.4 53.7-8.7 59-54C426.6 284.8 426.6 227.3 422.6 193.6zM222.2 303.4v-94.6l90.7 47.3L222.2 303.4z" />
              </svg>
            </a>
          </li>
        )}

        {settings?.socialMedia?.x && (
          <li>
            <a
              href={settings.socialMedia.x}
              className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full border-none bg-white/15 p-[6px] transition-colors duration-200 ease-in-out hover:bg-white/30"
              title="X"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                role="presentation"
                className="block h-[75%] w-[75%] fill-white text-white"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="M18.205 2.25h3.308l-7.227 8.26l8.502 11.24H16.13l-5.214-6.817L4.95 21.75H1.64l7.73-8.835L1.215 2.25H8.04l4.713 6.231l5.45-6.231Zm-1.161 17.52h1.833L7.045 4.126H5.078L17.044 19.77Z"
                />
              </svg>
            </a>
          </li>
        )}

        {settings?.socialMedia?.linkedin && (
          <li>
            <a
              href={settings?.socialMedia?.linkedin}
              className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full border-none bg-white/15 p-[6px] transition-colors duration-200 ease-in-out hover:bg-white/30"
              title="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                role="presentation"
                className="block h-[75%] w-[75%] fill-white text-white"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
              </svg>
            </a>
          </li>
        )}
      </ul>
    </div>
  )
}
