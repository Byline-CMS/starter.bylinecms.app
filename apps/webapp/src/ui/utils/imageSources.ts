/**
 * Legacy Payload image shape, kept so the chrome compiles until CP3 moves these callers to
 * Byline's variants (`ui/utils/image-sources.ts`, plan section 4).
 */
type LegacySize = {
  filename?: string | null
  url?: string | null
  width?: number | null
  height?: number | null
}
type Media = {
  url?: string | null
  filename?: string | null
  alt?: string | null
  mimeType?: string | null
  width?: number | null
  height?: number | null
  // biome-ignore lint/suspicious/noExplicitAny: legacy shape, removed in CP3.
  sizes?: Record<string, LegacySize | undefined> & any
}

export interface ImageSources {
  large?: {
    source?: string | null
    webp?: string | null
    target: string
  }
  medium?: {
    source?: string | null
    webp?: string | null
    target: string
  }
  small?: {
    source?: string | null
    webp?: string | null
    target: string
  }
  original: {
    source?: string | null
  }
}

export function getImageSourceCollection(media: Media): ImageSources {
  const imageSources: ImageSources = { original: { source: media.url } }

  if (media?.sizes?.large?.filename != null) {
    imageSources.large = {
      source: media.sizes.large.url ?? undefined,
      webp: media?.sizes?.large_webp?.url ?? undefined,
      target: `${media.sizes.large.width}w`,
    }
  }
  if (media?.sizes?.medium?.filename != null) {
    imageSources.medium = {
      source: media.sizes.medium.url ?? undefined,
      webp: media?.sizes?.medium_webp?.url ?? undefined,
      target: `${media.sizes.medium.width}w`,
    }
  }
  if (media?.sizes?.small?.filename != null) {
    imageSources.small = {
      source: media.sizes.small.url ?? undefined,
      webp: media?.sizes?.small_webp?.url ?? undefined,
      target: `${media.sizes.small.width}w`,
    }
  }

  return imageSources
}

export function getMediaUrls(
  size: 'large' | 'medium' | 'small' | 'mobile',
  image: Media
): {
  source: string | undefined | null
  webp: string | undefined | null
} {
  if (size === 'large') {
    if (image?.sizes?.large?.filename != null) {
      return {
        source: image?.sizes?.large?.url ?? undefined,
        webp: image?.sizes?.large_webp?.url ?? undefined,
      }
    }
    if (image?.sizes?.medium?.filename != null) {
      return {
        source: image?.sizes?.medium?.url ?? undefined,
        webp: image?.sizes?.medium_webp?.url ?? undefined,
      }
    }

    if (image?.sizes?.small?.filename != null) {
      return {
        source: image?.sizes?.small?.url ?? undefined,
        webp: image?.sizes?.small_webp?.url ?? undefined,
      }
    }

    return {
      source: undefined,
      webp: undefined,
    }
  }

  if (size === 'medium') {
    if (image?.sizes?.medium?.filename != null) {
      return {
        source: image?.sizes?.medium?.url ?? undefined,
        webp: image?.sizes?.medium_webp?.url ?? undefined,
      }
    }

    if (image?.sizes?.small?.filename != null) {
      return {
        source: image?.sizes?.small?.url ?? undefined,
        webp: image?.sizes?.small_webp?.url ?? undefined,
      }
    }

    return {
      source: undefined,
      webp: undefined,
    }
  }

  if (size === 'small') {
    if (image?.sizes?.small?.filename != null) {
      return {
        source: image?.sizes?.small?.url ?? undefined,
        webp: image?.sizes?.small_webp?.url ?? undefined,
      }
    }
    return {
      source: undefined,
      webp: undefined,
    }
  }

  if (size === 'mobile') {
    if (image?.sizes?.mobile?.filename != null) {
      return {
        source: image?.sizes?.mobile?.url ?? undefined,
        webp: image?.sizes?.mobile_webp?.url ?? undefined,
      }
    }

    if (image?.sizes?.medium?.filename != null) {
      return {
        source: image?.sizes?.medium?.url ?? undefined,
        webp: image?.sizes?.medium_webp?.url ?? undefined,
      }
    }

    if (image?.sizes?.small?.filename != null) {
      return {
        source: image?.sizes?.small?.url ?? undefined,
        webp: image?.sizes?.small_webp?.url ?? undefined,
      }
    }

    return {
      source: undefined,
      webp: undefined,
    }
  }

  return {
    source: undefined,
    webp: undefined,
  }
}
