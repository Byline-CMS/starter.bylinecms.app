// Pathless layout for the public website: the site chrome (admin bar,
// announcement, app bar, footer) around every public page. The Byline admin
// mounts under its own pathless `_byline` route (playbook §1.4).

import { createFileRoute, Outlet } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

import { AdminSessionRecovery } from '@byline/host-tanstack-start/integrations/admin-session-recovery'
import { AnalyticsAgent } from '@byline/host-tanstack-start/integrations/analytics-agent'
import { getCurrentAdminSessionSoft } from '@byline/host-tanstack-start/server-fns/auth'
import { getPreviewStateFn } from '@byline/host-tanstack-start/server-fns/preview'
import { ScrollToTop } from '@byline/ui/react'
import { z } from 'zod'

import { usePublicConfig } from '@/config/provider'
import { SharedContentProvider } from '@/context/shared-content-provider'
import { isRoutableLocale, type RoutableLocale, toInterfaceLocale } from '@/i18n/i18n-config'
import { analyticsIgnoredPaths } from '@/lib/analytics-paths'
import { ConsentProvider } from '@/lib/cookie-consent/components/consent-provider'
import { frontendSurfaceMiddleware } from '@/lib/server-fn'
import { useSiteSettings } from '@/modules/content/settings/provider'
import { Announcement } from '@/ui/components/announcement'
import { AppBar } from '@/ui/components/app-bar'
import { ContentAdminBar } from '@/ui/components/content-admin-bar'
import { GoogleAnalytics } from '@/ui/components/google-analytics'
import { SiteFooter } from '@/ui/components/site-footer'
import { routes } from '~/routes'
import { Route as LngRoute } from '../route'

const layoutContentFn = createServerFn({ method: 'GET' })
  .middleware([frontendSurfaceMiddleware])
  .validator(
    z.custom<RoutableLocale>((value) => typeof value === 'string' && isRoutableLocale(value))
  )
  .handler(async ({ data }) => (await import('./-layout.server')).loadLayoutContent(data))

export const Route = createFileRoute('/$lng/_frontend')({
  staticData: { themeContext: 'public' },
  loader: async ({ params }) => {
    const [cms, preview, shared] = await Promise.all([
      getCurrentAdminSessionSoft(),
      getPreviewStateFn(),
      // Content follows the URL's language, which may be a content-only one;
      // the chrome below falls back to an interface language.
      layoutContentFn({ data: params.lng as RoutableLocale }),
    ])
    return { cms, preview, shared }
  },
  component: FrontendLayout,
})

function FrontendLayout() {
  const { cms, preview, shared } = Route.useLoaderData()
  const { translations } = LngRoute.useLoaderData()
  const lng = toInterfaceLocale(Route.useParams().lng)
  const settings = useSiteSettings()
  const { bylineAnalyticsEnabled } = usePublicConfig()
  return (
    <>
      <AdminSessionRecovery renewable={cms.renewable} />
      {bylineAnalyticsEnabled && (
        <AnalyticsAgent
          src="/b.js"
          endpoint="/telemetry/events"
          ignoredPathPrefixes={analyticsIgnoredPaths}
        />
      )}
      <ConsentProvider lng={lng}>
        <SharedContentProvider recentNews={shared.recentNews} recentStories={shared.recentStories}>
          <div className="layout-container root flex min-h-screen flex-col">
            <ContentAdminBar user={cms.user} admin={routes.admin} preview={preview.preview} />
            {settings?.announcements?.enableAnnouncement && settings.announcements.announcement && (
              <Announcement
                lng={lng}
                content={settings.announcements.announcement as Record<string, any>}
              />
            )}
            <AppBar lng={lng} translations={translations.common} />
            <main className="flex flex-1 flex-col">
              <Outlet />
            </main>
            <SiteFooter lng={lng} />
            <ScrollToTop className="text-white" />
          </div>
        </SharedContentProvider>
        <GoogleAnalytics />
      </ConsentProvider>
    </>
  )
}
