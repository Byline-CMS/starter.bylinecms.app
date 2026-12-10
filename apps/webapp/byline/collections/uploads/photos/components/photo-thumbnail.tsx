import type { FormatterProps, StoredFileValue } from '@byline/core'

import styles from './photo-thumbnail.module.css'

/**
 * Preview cell for a photo, in the list view and the relation picker.
 *
 * `title` is optional on Photos and imported records often have none, so a
 * text-only row can be blank, which makes the picker hard to use for choosing
 * gallery images. Every record does have
 * a generated `thumbnail` variant, so the image is the reliable identifier and
 * the text is the fallback, not the other way round.
 *
 * Mirrors `uploads/media/components/media-thumbnail.tsx`; the two differ only
 * in their placeholder copy. Worth folding into one shared formatter if a
 * third upload collection needs it.
 */
export function PhotoThumbnail({ record }: FormatterProps) {
  const fields = (record as Record<string, any>).fields ?? {}
  const image = fields.image as StoredFileValue | null | undefined

  if (!image?.storageUrl) {
    return <span className={styles.placeholder}>—</span>
  }

  const thumbnail = image.variants?.find((variant) => variant.name === 'thumbnail')

  return (
    <img
      src={thumbnail?.storageUrl ?? image.storageUrl}
      alt={photoLabelText(fields) ?? image.originalFilename ?? image.filename}
      className={styles.thumbnail}
      loading="lazy"
    />
  )
}

/**
 * Row label: `title`, then `alt`, then the original filename, for records
 * with neither field.
 */
export function PhotoLabel({ record }: FormatterProps) {
  const fields = (record as Record<string, any>).fields ?? {}
  const label = photoLabelText(fields)

  if (label) return <span>{label}</span>

  const image = fields.image as StoredFileValue | null | undefined
  const filename = image?.originalFilename ?? image?.filename
  return <span className={styles.untitled}>{filename ?? 'Untitled'}</span>
}

function photoLabelText(fields: Record<string, any>): string | undefined {
  for (const value of [fields.title, fields.alt]) {
    if (typeof value === 'string' && value.trim()) return value.trim()
  }
  return undefined
}
