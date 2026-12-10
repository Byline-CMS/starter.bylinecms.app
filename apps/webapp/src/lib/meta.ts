import { getServerConfig } from '@/config'
import { i18nConfig, type RoutableLocale } from '@/i18n/i18n-config'
import { getSettings } from '@/modules/content/settings/get-settings'
import { socialImage } from '@/ui/utils/social-image'

export interface MetaOptions {
  title?: string
  path?: string // must start with a forward slash
  description?: string
  availableTranslations?: Record<string, boolean | null | undefined> | undefined // { en: true, th: true, ... }
  image?: {
    url?: string
    width?: number
    height?: number
    type?: string
    alt?: string
  }
}

/** A path as this locale serves it: the default locale has no prefix, and a home page no trailing slash. */
export function localizedPath(lng: string, path = '/'): string {
  const prefix = lng === i18nConfig.defaultLocale ? '' : `/${lng}`
  return path === '/' ? prefix || '/' : `${prefix}${path}`
}

function buildLanguages(
  path: string,
  availableTranslations: Record<string, boolean | null | undefined>
): Record<string, string> | undefined {
  // { en: true, th: true, ... }
  let languages: Record<string, string> | undefined
  if (availableTranslations != null) {
    languages = Object.keys(availableTranslations).reduce((acc: Record<string, string>, lang) => {
      if (availableTranslations[lang as keyof object] === true) {
        acc[lang] = localizedPath(lang, path)
      }
      return acc
    }, {})
  }
  return languages
}

/** The sharing image of a populated media relation; undefined when it has no file. */
export function relationSocialImage(relation: unknown) {
  const fields = (relation as { document?: { fields?: Record<string, any> } } | null)?.document
    ?.fields
  return socialImage(fields && { image: fields.image, alt: fields.altText ?? fields.title })
}

interface SiteOpenGraphImage {
  url: string
  width: number
  height: number
  alt: string
  type: string
}

export async function getMeta(
  lng: RoutableLocale,
  options: MetaOptions | null = null
): Promise<any> {
  const config = getServerConfig()
  const siteSettings = await getSettings(lng)
  const siteName = siteSettings?.site?.name ?? config.siteName
  const siteDescription = siteSettings?.site?.summary ?? config.siteDescription
  const siteUrl = config.publicServerUrl ?? 'https://localhost:3000'
  const languages = buildLanguages(options?.path ?? '/', options?.availableTranslations ?? {})

  let siteOpenGraph: SiteOpenGraphImage = {
    url: '/opengraph-image.jpg?v=5',
    width: 2400,
    height: 1260,
    alt: siteDescription,
    type: 'image/jpeg',
  }
  const heroImage = relationSocialImage(siteSettings?.site?.heroImage)
  if (heroImage?.width != null && heroImage.height != null) {
    siteOpenGraph = {
      url: heroImage.url,
      width: heroImage.width,
      height: heroImage.height,
      alt: heroImage.alt ?? siteDescription,
      type: heroImage.type ?? 'image/jpeg',
    }
  }

  const canonical = localizedPath(lng, options?.path)

  return {
    metadataBase: String(siteUrl),
    title: `${siteName} - ${options?.title ?? 'Home'}`,
    applicationName: siteName,
    description: options?.description ?? siteDescription,
    manifest: '/site.webmanifest',
    alternates: {
      canonical,
      // Conditionally add a languages property if we have translations
      ...(languages != null && Object.keys(languages).length > 0 ? { languages } : {}),
    },
    openGraph: {
      title: `${siteName} - ${options?.title ?? 'Home'}`,
      description: options?.description ?? siteDescription,
      url: canonical,
      type: 'website',
      images: [
        {
          url: options?.image?.url ?? siteOpenGraph.url,
          width: options?.image?.width ?? siteOpenGraph.width,
          height: options?.image?.height ?? siteOpenGraph.height,
          alt: options?.image?.alt ?? siteOpenGraph.alt,
          type: options?.image?.type ?? siteOpenGraph.type,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${siteName} - ${options?.title ?? 'Home'}`,
      description: options?.description ?? siteDescription,
      images: [
        {
          url: options?.image?.url ?? siteOpenGraph.url,
          width: options?.image?.width ?? siteOpenGraph.width,
          height: options?.image?.height ?? siteOpenGraph.height,
          alt: options?.image?.alt ?? siteOpenGraph.alt,
          type: options?.image?.type ?? siteOpenGraph.type,
        },
      ],
    },
  }
}
