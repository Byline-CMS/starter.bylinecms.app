import type { CSSProperties, ImgHTMLAttributes } from 'react'

export type StaticImageData =
  | string
  | {
      src: string
      width: number
      height: number
      /** Pre-rendered formats from `?image` imports (vite/static-image.ts). */
      sources?: { type: string; srcSet: string }[]
    }

/** Static artwork uses native images; CMS images use Byline's responsive variants. */
export default function Image({
  src,
  width,
  height,
  fill,
  priority,
  preload,
  quality: _quality,
  placeholder: _placeholder,
  blurDataURL: _blur,
  unoptimized: _unoptimized,
  style,
  ...rest
}: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: StaticImageData
  fill?: boolean
  priority?: boolean
  preload?: boolean
  quality?: number
  placeholder?: string
  blurDataURL?: string
  unoptimized?: boolean
}) {
  const image = typeof src === 'string' ? { src, width, height, sources: undefined } : src
  // One given dimension scales the other, as next/image did for a static import.
  const ratio = Number(image.width) / Number(image.height)
  const displayWidth =
    width ?? (height != null && ratio ? Math.round(Number(height) * ratio) : image.width)
  const displayHeight =
    height ?? (width != null && ratio ? Math.round(Number(width) / ratio) : image.height)
  const layout: CSSProperties = fill
    ? { position: 'absolute', inset: 0, width: '100%', height: '100%' }
    : {}
  const img = (
    <img
      {...rest}
      alt={rest.alt ?? ''}
      src={image.src}
      width={fill ? undefined : displayWidth}
      height={fill ? undefined : displayHeight}
      loading={priority || preload ? 'eager' : (rest.loading ?? 'lazy')}
      fetchPriority={priority || preload ? 'high' : undefined}
      decoding="async"
      style={{ ...layout, ...style }}
    />
  )
  if (!image.sources?.length) return img
  // Without `sizes` the browser assumes 100vw; default to the intrinsic width.
  const sizes = rest.sizes ?? `(max-width: ${displayWidth}px) 100vw, ${displayWidth}px`
  // `display: contents` keeps layout identical to a bare <img>, including the
  // `hidden dark:block` swaps applied to the <img> itself.
  return (
    <picture style={{ display: 'contents' }}>
      {image.sources.map((source) => (
        <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={sizes} />
      ))}
      {img}
    </picture>
  )
}
