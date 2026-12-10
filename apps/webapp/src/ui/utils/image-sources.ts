import type { PersistedVariant, StoredFileValue } from '@byline/core'

/**
 * Maximum variant width (px) included in a srcSet for each `size` cap.
 *
 * - `auto`   — every variant.
 * - `medium` — drops the largest variant (`desktop` ≥ 2100w).
 * - `small`  — keeps only sub-tablet variants (≤ 768w).
 *
 * Tuned for the variant set declared in the reference Media collection
 * (`Media.image.upload.sizes`); safe to widen as the variant set grows.
 */
const SIZE_CAPS: Record<'auto' | 'medium' | 'small', number> = {
  auto: Number.POSITIVE_INFINITY,
  medium: 1280,
  small: 768,
}

/**
 * Image-format names the renderer pipeline knows about. Aligns with the
 * `format` values Sharp emits via `UploadConfig.sizes[].format`. AVIF is
 * preferred when present (smaller files at comparable quality); webp is
 * the standard fallback for older browsers.
 */
export type VariantFormat = 'avif' | 'webp'

/** MIME type emitted on the matching `<source type="…">` element. */
export const VARIANT_MIME: Record<VariantFormat, string> = {
  avif: 'image/avif',
  webp: 'image/webp',
}

type ResolvedVariant = PersistedVariant & { storageUrl: string; width: number }

/**
 * False for a variant cropped to a different shape than the original, such as
 * the media collection's 400×400 `cover` thumbnail. A cropped variant in a
 * srcSet or fallback changes the rendered aspect ratio whenever the browser
 * picks it (the Next site showed inline images at their true proportions).
 */
export function isUncropped(
  variant: Pick<PersistedVariant, 'width' | 'height'>,
  image: Pick<StoredFileValue, 'imageWidth' | 'imageHeight'>
): boolean {
  if (!variant.width || !variant.height || !image.imageWidth || !image.imageHeight) return true
  return Math.abs(variant.width / variant.height - image.imageWidth / image.imageHeight) < 0.02
}

function isResolvedVariant(v: PersistedVariant): v is ResolvedVariant {
  return v.storageUrl != null && v.width != null
}

/**
 * Build a srcSet (`<url> <width>w`) for variants of the given `format`,
 * sorted ascending by width and filtered by an optional size cap.
 * Variants without a `storageUrl` or `width` are skipped.
 */
export function getVariantSrcSet(
  image: StoredFileValue | undefined | null,
  format: VariantFormat,
  maxSize: 'auto' | 'medium' | 'small' = 'auto'
): string[] {
  if (image == null) return []
  const cap = SIZE_CAPS[maxSize]
  return (image.variants ?? [])
    .filter(isResolvedVariant)
    .filter((v) => isUncropped(v, image))
    .filter((v) => v.format === format && v.width <= cap)
    .sort((a, b) => a.width - b.width)
    .map((v) => `${v.storageUrl} ${v.width}w`)
}

/**
 * `true` when the upload value carries at least one variant in the
 * given format. Used to decide whether to emit a `<source>` element
 * for that format on a `<picture>`.
 */
export function hasVariantFormat(
  image: StoredFileValue | undefined | null,
  format: VariantFormat
): boolean {
  if (image == null) return false
  return (image.variants ?? []).some((v) => v.format === format)
}

/**
 * Find a named variant (matching `image.upload.sizes[].name`) on an
 * upload value. Returns `undefined` if the variant has not been
 * generated yet or has no storage URL.
 */
export function getVariant(
  image: StoredFileValue | undefined | null,
  name: string
): ResolvedVariant | undefined {
  const v = image?.variants?.find((variant) => variant.name === name)
  return v != null && isResolvedVariant(v) ? v : undefined
}

/**
 * Resolve a single URL from an upload value, walking a preference list
 * of variant names and finally falling back to the original
 * `storageUrl`. Useful for non-responsive contexts that need a single
 * `<img src>` (avatars, list thumbnails before they were swapped to
 * `<picture>`, social-share preview URLs, etc.).
 */
export function pickVariantUrl(
  image: StoredFileValue | undefined | null,
  ...preferred: string[]
): string | undefined {
  if (image == null) return undefined
  const variants = image.variants ?? []
  for (const name of preferred) {
    const hit = variants.find((v) => v.name === name)
    if (hit?.storageUrl != null) return hit.storageUrl
  }
  return image.storageUrl
}
