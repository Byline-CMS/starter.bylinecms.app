import type { StoredFileValue } from '@byline/core'

/**
 * The Open Graph / Twitter card image for a media or photo document: the media
 * collection's 1200px JPEG `social` variant when present, otherwise the
 * original upload (photos have no social variant, and scrapers do not read
 * AVIF).
 */
export function socialImage(media: { image?: StoredFileValue; alt?: string } | null | undefined) {
  const file = media?.image
  if (!file?.storageUrl) return undefined
  const social = file.variants?.find((variant) => variant.name === 'social' && variant.storageUrl)
  return social
    ? {
        url: social.storageUrl as string,
        width: social.width ?? undefined,
        height: social.height ?? undefined,
        type: 'image/jpeg',
        alt: media?.alt,
      }
    : {
        url: file.storageUrl,
        width: file.imageWidth ?? undefined,
        height: file.imageHeight ?? undefined,
        type: file.mimeType,
        alt: media?.alt,
      }
}

/** A named variant's URL (for example `thumbnail`), falling back to the original. */
export function variantUrl(file: StoredFileValue | null | undefined, name: string) {
  return file?.variants?.find((variant) => variant.name === name)?.storageUrl ?? file?.storageUrl
}
