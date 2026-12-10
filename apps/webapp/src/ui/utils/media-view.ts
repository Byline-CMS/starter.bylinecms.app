import type { StoredFileValue } from '@byline/core'

/**
 * The card, block and hero components read Payload's named sizes. Byline's own variants fill the
 * same names, so these are real CMS variants; a size with no variant falls back to the original.
 */
const SIZE_VARIANTS: Record<string, string[]> = {
  thumbnail: ['thumbnail', 'card'],
  square: ['card', 'thumbnail'],
  mobile: ['mobile', 'card'],
  small: ['mobile', 'card'],
  medium: ['tablet', 'desktop', 'mobile', 'card'],
  large: ['desktop', 'tablet', 'mobile', 'card'],
}

export function legacySizes(file: StoredFileValue) {
  const variants = file.variants ?? []
  const sizes: Record<string, unknown> = {}
  for (const [name, candidates] of Object.entries(SIZE_VARIANTS)) {
    const variant = candidates.map((c) => variants.find((v) => v.name === c)).find(Boolean)
    const size = {
      url: variant?.storageUrl ?? file.storageUrl,
      filename: variant?.storageUrl ?? file.storageUrl,
      width: variant?.width ?? file.imageWidth,
      height: variant?.height ?? file.imageHeight,
      mimeType: variant ? 'image/avif' : file.mimeType,
    }
    sizes[name] = size
    sizes[`${name}_webp`] = size
  }
  return sizes
}

/** A populated upload relation as the renderers read it: url, alt, sizes and its own fields. */
export function mediaOf(relation: any): any {
  const document = relation?.document
  if (!document) return null
  const { fields } = document
  const file: StoredFileValue | undefined = fields.image ?? fields.file
  if (!file) return null
  return {
    ...fields,
    id: document.id,
    file,
    url: file.storageUrl ?? undefined,
    alt: String(fields.altText ?? fields.alt ?? fields.title ?? ''),
    filename: file.originalFilename || file.filename,
    mimeType: file.mimeType,
    width: file.imageWidth ?? undefined,
    height: file.imageHeight ?? undefined,
    filesize: file.fileSize,
    sizes: legacySizes(file),
  }
}

/** True when a rich-text value holds any text. */
export function hasText(value: any): boolean {
  const walk = (node: any): boolean =>
    node?.type === 'text' ? Boolean(node.text?.trim()) : (node?.children ?? []).some(walk)
  return walk(value?.root)
}
