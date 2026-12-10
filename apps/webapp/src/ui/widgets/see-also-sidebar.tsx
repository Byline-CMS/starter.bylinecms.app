'use client'

import { ExternalLinkIcon } from '@byline/ui/react'

export interface SeeAlsoItem {
  id: string
  label: string
  url: string
}

interface SeeAlsoSidebarProps {
  headingText?: string
  items?: SeeAlsoItem[]
}

export function SeeAlsoSidebar({
  headingText = 'See Also',
  items,
}: SeeAlsoSidebarProps): React.JSX.Element | null {
  if (!items?.length) return null

  return (
    <div className="mb-8">
      <h2 className="accent-h2 m-0 mb-3 font-medium">{headingText}</h2>
      {items.map((item) => (
        <a
          key={item.id}
          className="group mb-2 block font-normal text-[0.9rem] no-underline"
          href={item.url}
          target="_blank"
          rel="noreferrer noopener"
        >
          <span className="flex items-center justify-between bg-gray-50/50 hover:bg-gray-100/50 dark:bg-canvas-800 dark:hover:bg-canvas-700">
            {/* Normal foreground rather than the inherited prose link colour —
                see the note in `attachments/attachments-component.tsx`. */}
            <span className="px-2 py-2 text-gray-900 leading-5 dark:text-gray-100">
              {item.label}
            </span>
            <span className="pr-2 text-gray-700 dark:text-canvas-200">
              <ExternalLinkIcon width="18px" height="18px" />
            </span>
          </span>
        </a>
      ))}
    </div>
  )
}
