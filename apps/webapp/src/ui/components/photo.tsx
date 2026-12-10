import {
  getVariantSrcSet,
  pickVariantUrl,
  VARIANT_MIME,
  type VariantFormat,
} from '@/ui/utils/image-sources'
import type { Media } from '@/modules/content/types'

const FORMATS: VariantFormat[] = ['avif', 'webp']

interface PhotoProps {
  media: Media | null | undefined
  /** The `sizes` attribute: how wide the photograph is drawn, e.g. `(min-width: 1056px) 66vw, 100vw`. */
  sizes: string
  /** Variant names to try for the fallback `src`, in order. */
  prefer?: string[]
  /** Load ahead of everything else: for the one photograph at the top of a page. */
  priority?: boolean
  className?: string
}

/**
 * A responsive photograph from a media document: one `<source>` for each format the upload has
 * variants in, and the browser picks a width from `sizes`. Renders nothing without an image.
 */
export function Photo({
  media,
  sizes,
  prefer = ['desktop', 'tablet', 'mobile'],
  priority = false,
  className,
}: PhotoProps): React.JSX.Element | null {
  const file = media?.image
  const src = pickVariantUrl(file, ...prefer)
  if (src == null) return null
  return (
    <picture className={className}>
      {FORMATS.map((format) => {
        const srcSet = getVariantSrcSet(file, format)
        return srcSet.length > 0 ? (
          <source
            key={format}
            type={VARIANT_MIME[format]}
            srcSet={srcSet.join(', ')}
            sizes={sizes}
          />
        ) : null
      })}
      <img
        src={src}
        alt={media?.alt ?? ''}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  )
}
