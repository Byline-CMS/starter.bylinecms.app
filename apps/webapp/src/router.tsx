import { createRouter } from '@tanstack/react-router'
import { createIsomorphicFn } from '@tanstack/react-start'

import { localeInputRewrite, localeOutputRewrite } from '@/i18n/locale-rewrite'
import { RouteNotFound } from '@/ui/components/route-not-found'
import { routeTree } from './routeTree.gen'

// The per-request CSP nonce lives in the server request scope (set by the CSP
// middleware in `src/start.ts`). It is read through the scope's global symbol
// so this isomorphic module never imports server-only code; on the client the
// router reads the nonce from `<meta property="csp-nonce">` itself.
const getSsrNonce = createIsomorphicFn()
  .server((): string | undefined => {
    const storage = (globalThis as Record<symbol, unknown>)[Symbol.for('starter.requestScope')] as
      | { getStore(): { nonce?: string } | undefined }
      | undefined
    return storage?.getStore()?.nonce
  })
  .client(() => undefined)

// Pages inside these layouts become their own not-found boundary.
const NOT_FOUND_AREAS = ['/$lng/_frontend/']

export function getRouter() {
  const nonce = getSsrNonce()
  const router = createRouter({
    routeTree,
    // Isomorphic locale rewrite (spec: Internationalisation): `input` makes
    // the matcher always see a locale segment on localizable paths; `output`
    // strips only the default locale, so `en` URLs stay clean.
    rewrite: {
      input: ({ url }) => localeInputRewrite(url),
      output: ({ url }) => localeOutputRewrite(url),
    },
    scrollRestoration: true,
    defaultPreload: 'intent',
    ...(nonce != null ? { ssr: { nonce } } : {}),
  })
  // Router-core picks the not-found boundary by walking up from the route
  // that threw to the first with an explicit `notFoundComponent`;
  // `defaultNotFoundComponent` does not count. Without this a page's
  // `notFound()` reached `__root` and rendered outside the site chrome, and a
  // layout route's own `notFoundComponent` would replace the chrome. Each
  // page under an area layout is its own boundary instead, so the page
  // renders in the layout's outlet. See `ui/components/route-not-found.tsx`.
  for (const route of Object.values(router.routesById)) {
    if (NOT_FOUND_AREAS.some((area) => route.id.startsWith(area)))
      route.options.notFoundComponent ??= RouteNotFound
  }
  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
  interface StaticDataRouteOption {
    /** Which theme palette the document uses (see `data-theme-context`). */
    themeContext?: 'public' | 'backend'
  }
}
