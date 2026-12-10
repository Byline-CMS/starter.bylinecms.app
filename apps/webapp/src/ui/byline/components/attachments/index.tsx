'use client'

import { DownloadIcon } from '@byline/ui/react'

import { mediaOf } from '@/ui/utils/media-view'
import { formatFileSize } from '@/utils/utils.general'
import type { Locale } from '@/i18n/i18n-config'

function Widget({ file, language }: { file: any; language: any }) {
  return (
    <a
      className="no-underline border border-gray-200/50 dark:border-gray-800 block hover:text-gray-900 dark:hover-gray-200 font-normal group mb-3"
      href={file?.url as string}
      target="_blank"
      rel="noreferrer noopener"
    >
      {file?.label != null && (
        <span className="block text-[1rem] font-medium leading-5 px-2 py-1 bg-gray-50 group-hover:bg-gray-100/50 dark:text-gray-200 dark:bg-canvas-700/50 dark:group-hover:bg-canvas-700">
          {file?.label}
        </span>
      )}

      {file?.description != null && file?.description.length > 0 && (
        <span className="block text-[0.85rem] leading-5 px-2 py-1 pt-0 bg-gray-25 dark:text-gray-300 group-hover:bg-gray-100/50 dark:bg-canvas-800 dark:group-hover:bg-canvas-700/50 ">
          {file?.description}
        </span>
      )}

      <span className="flex justify-between">
        <span className="text-[0.9rem] bg-gray-25 dark:bg-canvas-800/50 dark:text-gray-400 py-1 px-2 flex-1 group-hover:bg-gray-100/20 dark:group-hover:bg-canvas-800">
          {language?.name}
        </span>
        <span className="text-[0.85rem] border-l border-l-gray-200 dark:border-l-gray-800 dark:text-gray-300 flex items-center gap-2 dark:bg-canvas-900 text-gray-900 group-hover:bg-gray-25/70 dark:group-hover:bg-canvas-800 p-1">
          {formatFileSize(file?.filesize, 2)}
          <DownloadIcon />
        </span>
      </span>
    </a>
  )
}

function Link({ file, language }: { file: any; language: any }) {
  return (
    <div className="mb-2 sm:mb-0">
      <a
        className="inline-block underline text-[0.94rem] leading-[1.5] mr-2"
        href={file?.url as string}
        target="_blank"
        rel="noreferrer noopener"
      >
        {file?.label}
      </a>

      <span className="inline-block text-gray-900 dark:text-white text-[0.85rem] leading-[1.5]">
        (
        {file?.description != null && file?.description.length > 0 && (
          <span>{file?.description},&nbsp;</span>
        )}
        {language?.name}, &nbsp;
        {formatFileSize(file?.filesize, 2)})
      </span>
    </div>
  )
}

interface AttachmentsComponentProps {
  lng: Locale
  headingText?: string | null
  format?: 'widgets' | 'links' | null
  attachments?: any[] | null
}

export function AttachmentsComponent({
  lng,
  headingText = 'Downloads',
  format = 'widgets',
  attachments,
}: AttachmentsComponentProps): React.JSX.Element | null {
  if (attachments == null) {
    return null
  }

  return (
    <>
      {attachments != null && attachments?.length > 0 && (
        <div className="mb-8">
          <h2 className="m-0 mb-4 text-[1.7rem] text-primary-400 dark:text-accent-400">
            {headingText}
          </h2>
          {attachments.map((item) => {
            const file = mediaOf(item?.attachment)
            if (file == null) return null
            const language = item?.attachment?.document?.fields?.language?.document?.fields
            if (format === 'widgets') {
              return <Widget key={item?._id} file={file} language={language} />
            }
            return <Link key={item?._id} file={file} language={language} />
          })}
        </div>
      )}
    </>
  )
}
