import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useMatches,
  useRouter,
  useRouterState,
} from '@tanstack/react-router'

import { ToastProvider, ToastViewport } from '@byline/ui/react'

import { PublicConfigProvider } from '@/config/provider'
import { i18nConfig, isRoutableLocale } from '@/i18n/i18n-config'
import { getRootConfigFn } from '@/lib/public-config'
import { ConsoleCredit } from '@/ui/components/console-credit'
import { FlashToast } from '@/ui/components/flash-toast'
import { RootNotFound } from '@/ui/components/route-not-found'
import { LAYER_ORDER } from '@/ui/styles/layer-order'
import { EarlyThemeDetector } from '@/ui/theme/early-theme-detector'
import { ThemeProvider } from '@/ui/theme/provider'
import '@/ui/styles/global.css'

export const Route = createRootRoute({
  loader: () => getRootConfigFn(),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'light dark' },
      { name: 'theme-color', content: '#ed5e3d' },
      { name: 'apple-mobile-web-app-title', content: import.meta.env.VITE_SITE_NAME },
      { title: loaderData?.publicConfig.siteName ?? 'Byline Starter' },
    ],
    links: [
      { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'shortcut icon', href: '/favicon.ico' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  component: RootDocument,
  notFoundComponent: RootNotFound,
})

function RootDocument() {
  const { publicConfig, flash } = Route.useLoaderData()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const firstSegment = pathname.split('/')[1] ?? ''
  const matches = useMatches()
  const themeContext =
    [...matches].reverse().find((match) => match.staticData.themeContext)?.staticData
      .themeContext ?? 'public'
  const nonce = useRouter().options.ssr?.nonce
  return (
    <html
      // The language of the content, which may be a content-only one, not of the chrome.
      lang={isRoutableLocale(firstSegment) ? firstSegment : i18nConfig.defaultLocale}
      dir="ltr"
      suppressHydrationWarning
      data-theme-context={themeContext}
      data-scroll-behavior="smooth"
      // @byline/ui scopes its reset, base and theme layers to `.byline-ui`
      // (`@scope (.byline-ui)`); without it the public site gets none of them.
      className="byline-ui scroll-smooth"
      style={{ scrollBehavior: 'smooth' }}
    >
      <head>
        {/* Must precede every stylesheet: see layer-order.ts. */}
        <style>{LAYER_ORDER}</style>
        <EarlyThemeDetector nonce={nonce} />
        <HeadContent />
      </head>
      <body
        style={{ scrollMarginTop: '100px' }}
        className={
          themeContext === 'backend'
            ? 'bg-white dark:bg-canvas-900'
            : 'bg-white selection:text-white selection:bg-primary-400 dark:bg-canvas-900'
        }
      >
        <PublicConfigProvider config={publicConfig}>
          <ThemeProvider>
            <ToastProvider timeout={5000}>
              <Outlet />
              <FlashToast message={flash ?? null} />
              <ToastViewport position="bottom-right" />
            </ToastProvider>
          </ThemeProvider>
        </PublicConfigProvider>
        <ConsoleCredit />
        <Scripts />
      </body>
    </html>
  )
}
