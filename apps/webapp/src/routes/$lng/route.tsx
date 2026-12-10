import { createFileRoute, notFound, Outlet } from '@tanstack/react-router'

import { TranslationsProvider } from '@/i18n/client'
import { isRoutableLocale, toInterfaceLocale } from '@/i18n/i18n-config'
import { getTranslations } from '@/i18n/translations'
import { getPublicSiteSettingsFn } from '@/modules/content/settings/public-settings'
import { SiteProviders } from '@/ui/components/site-providers'

export const Route = createFileRoute('/$lng')({
  beforeLoad: ({ params }) => {
    if (!isRoutableLocale(params.lng)) throw notFound()
  },
  loader: async ({ params }) => {
    const lng = toInterfaceLocale(params.lng)
    const [translations, settings] = await Promise.all([
      getTranslations(lng),
      getPublicSiteSettingsFn({ data: lng }),
    ])
    return { translations, settings, lng }
  },
  component: LocaleLayout,
})

function LocaleLayout() {
  const { translations, settings, lng } = Route.useLoaderData()
  return (
    <TranslationsProvider translations={translations}>
      <SiteProviders settings={settings}>
        <Outlet />
      </SiteProviders>
    </TranslationsProvider>
  )
}
