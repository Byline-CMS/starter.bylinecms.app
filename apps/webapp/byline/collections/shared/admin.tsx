import { DateTimeFormatter } from '@byline/admin/react'
import type {
  ColumnDefinition,
  FieldAdminConfig,
  FormatterProps,
  GroupDefinition,
  StoredFileValue,
} from '@byline/core'

import { SummaryLength } from '../../components/summary-length'

import './admin-group.css'

export function dateColumn(fieldName: string, label: string): ColumnDefinition {
  return { fieldName, label, sortable: true, formatter: { component: DateTimeFormatter } }
}

/** Shared table columns; orderable collections keep Byline's manual ordering. */
export function contentColumns(
  titleField = 'title',
  extra: ColumnDefinition[] = [],
  showStatus = true
): ColumnDefinition[] {
  return [
    { fieldName: titleField, label: titleField === 'name' ? 'Name' : 'Title', sortable: true },
    ...extra,
    ...(showStatus ? [{ fieldName: 'status', label: 'Status' }] : []),
    dateColumn('updatedAt', 'Last updated'),
  ]
}

function thumbnailUrl(value: unknown): string | undefined {
  const file = value as StoredFileValue | null | undefined
  return (
    file?.variants?.find((variant) => variant.name === 'thumbnail')?.storageUrl ?? file?.storageUrl
  )
}

export function UploadThumbnail({ value }: FormatterProps) {
  const url = thumbnailUrl(value)
  return url ? (
    <img className="h-14 w-14 rounded object-cover" src={url} alt="" loading="lazy" />
  ) : (
    <span>—</span>
  )
}

/** Uncropped, for logos and other images whose edges matter. */
export function ContainedThumbnail({ value }: FormatterProps) {
  const url = thumbnailUrl(value)
  return url ? (
    <img className="h-14 w-14 object-contain" src={url} alt="" loading="lazy" />
  ) : (
    <span>—</span>
  )
}

/**
 * Preview column for an upload or inline image field, in list tables and in
 * `itemView` (the relation picker's rows). `contain` shows the whole image.
 */
export function thumbnailColumn(
  fieldName: string,
  fit: 'cover' | 'contain' = 'cover'
): ColumnDefinition {
  return {
    fieldName,
    label: 'Preview',
    className: 'w-[72px] shrink-0',
    formatter: { component: fit === 'contain' ? ContainedThumbnail : UploadThumbnail },
  }
}

/** Summary textArea with a live character count against the 100–300 meta description range. */
export const summaryFieldAdmin: FieldAdminConfig = { components: { HelpText: SummaryLength } }

/** Bordered fieldset around the `options` schema group; its legend is the group's only heading. */
export const displayOptionsGroup: GroupDefinition = {
  name: 'displayOptions',
  label: 'Display options',
  fields: ['options'],
}
