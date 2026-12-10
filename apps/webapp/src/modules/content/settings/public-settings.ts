import { createServerFn } from '@tanstack/react-start'

import { isInterfaceLocale, type Locale } from '@/i18n/i18n-config'
import { frontendSurfaceMiddleware } from '@/lib/server-fn'

export const getPublicSiteSettingsFn = createServerFn({ method: 'GET' })
  .middleware([frontendSurfaceMiddleware])
  .validator((locale: Locale) => {
    if (!isInterfaceLocale(locale)) throw new Response('Bad Request', { status: 400 })
    return locale
  })
  .handler(async ({ data }) => (await import('./get-settings')).getPublicSiteSettings(data))
