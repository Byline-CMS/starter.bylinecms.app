'use client'

import type { StoredFileValue } from '@byline/core'
import { DownloadIcon } from '@byline/ui/react'

import { formatFileSize } from '@/utils/utils.general'

export interface AttachmentItem {
  id: string
  file: StoredFileValue
  /**
   * Editorial link text, kept on the `attachments` upload collection: "Trail leaflet" for
   * `TRAIL_2026.pdf`. The filename is only the fallback for an attachment added without one.
   */
  label?: string
  description?: string
  /** Language `name` as authored in the languages collection ('English', 'ไทย'). */
  language?: string
}

export interface AttachmentsComponentProps {
  headingText?: string
  format?: 'widgets' | 'links'
  attachments?: AttachmentItem[]
}

function labelFor({ file, label }: AttachmentItem): string {
  return label?.trim() || file.originalFilename || file.filename
}

function Widget({ attachment }: { attachment: AttachmentItem }) {
  const { file, description, language } = attachment
  if (file.storageUrl == null) return null

  return (
    <a
      className="group mb-2 block font-normal text-[0.9rem] no-underline"
      href={file.storageUrl}
      target="_blank"
      rel="noreferrer noopener"
    >
      {/* Normal foreground, not the inherited prose link colour: these panels
          reserve the accent for the panel heading, and the recent-news
          widget already reads this way (its title is an `h3`, which prose
          colours with the neutral `--prose-headings`). The colour is set on the
          label rather than the anchor so the link semantics stay intact. */}
      <span className="block break-words bg-gray-50/50 px-2 py-1 text-gray-900 leading-5 group-hover:bg-gray-100/50 dark:bg-canvas-800 dark:text-gray-100 dark:group-hover:bg-canvas-700">
        {labelFor(attachment)}
      </span>
      {description ? (
        <span className="block bg-gray-50/30 px-2 py-1 pt-0 text-[0.85rem] text-gray-700 leading-5 group-hover:bg-gray-100/50 dark:bg-canvas-800 dark:text-canvas-200 dark:group-hover:bg-canvas-700">
          {description}
        </span>
      ) : null}
      <span className="flex justify-between">
        <span className="flex-1 bg-gray-50/20 px-2 py-1 text-gray-700 group-hover:bg-gray-100/50 dark:bg-canvas-800/50 dark:text-canvas-200 dark:group-hover:bg-canvas-700">
          {language}
        </span>
        <span className="flex shrink-0 items-center gap-2 p-1 text-[0.85rem] text-gray-900 group-hover:bg-gray-100/50 dark:bg-canvas-800/50 dark:text-white dark:group-hover:bg-canvas-700">
          {formatFileSize(file.fileSize, 2)}
          <DownloadIcon />
        </span>
      </span>
    </a>
  )
}

function Link({ attachment }: { attachment: AttachmentItem }) {
  const { file, description, language } = attachment
  if (file.storageUrl == null) return null

  // Legacy renders the parenthetical as `description, language, size` and drops
  // the segments it has no value for, leaving no stray comma or empty bracket.
  const meta = [description, language, formatFileSize(file.fileSize, 2)].filter(
    (part): part is string => typeof part === 'string' && part.length > 0
  )

  return (
    <div className="mb-2 sm:mb-0">
      <a
        className="mr-2 inline-block text-[0.94rem] text-gray-900 leading-[1.5] underline dark:text-gray-100"
        href={file.storageUrl}
        target="_blank"
        rel="noreferrer noopener"
      >
        {labelFor(attachment)}
      </a>
      {meta.length > 0 ? (
        <span className="inline-block text-[0.85rem] leading-[1.5] text-gray-900 dark:text-white">
          ({meta.join(', ')})
        </span>
      ) : null}
    </div>
  )
}

export function AttachmentsComponent({
  headingText = 'Downloads',
  format = 'widgets',
  attachments,
}: AttachmentsComponentProps): React.JSX.Element | null {
  if (!attachments?.length) return null

  return (
    <div className="mb-8">
      <h2 className="accent-h2 m-0 mb-3 font-medium">{headingText}</h2>
      {attachments.map((attachment) =>
        format === 'widgets' ? (
          <Widget key={attachment.id} attachment={attachment} />
        ) : (
          <Link key={attachment.id} attachment={attachment} />
        )
      )}
    </div>
  )
}
