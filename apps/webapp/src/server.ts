import '../byline/server.config'

import handler, { createServerEntry } from '@tanstack/react-start/server-entry'

import { getBylineCore } from '@byline/core'
import { type SchedulerController, startBylineScheduler } from '@byline/core/scheduler'
import { serveUploads } from '@byline/host-tanstack-start/integrations/serve-uploads'

import { getServerConfig } from '@/config'
import { negotiateLocaleRedirect } from '@/i18n/server-locale-redirect'
import { getLogger } from '@/lib/logger'
import { createRequestScope, runInRequestScope } from '@/lib/request-scope'

getServerConfig()
declare global {
  var __pndBylineScheduler: SchedulerController | undefined
  var __pndShutdownRegistered: boolean | undefined
}
globalThis.__pndBylineScheduler ??= startBylineScheduler(getBylineCore())
// Nitro drains HTTP connections on these signals. Stop claiming scheduled work
// at the same time; Byline aborts active tasks and gives them a bounded grace.
if (process.env.NODE_ENV === 'production' && !globalThis.__pndShutdownRegistered) {
  globalThis.__pndShutdownRegistered = true
  for (const signal of ['SIGTERM', 'SIGINT'] as const) {
    process.once(signal, () => {
      void globalThis.__pndBylineScheduler?.stop().then(() => {
        getLogger().info({ signal }, 'Byline scheduler stopped')
      })
    })
  }
}

export default createServerEntry({
  fetch: (request) => {
    const scope = createRequestScope()
    return runInRequestScope(scope, async () => {
      let status = 500
      try {
        const response =
          (await serveUploads(request)) ??
          negotiateLocaleRedirect(request) ??
          (await handler.fetch(request))
        const headers = new Headers(response.headers)
        const location = headers.get('location')
        // nginx supplies an internal origin; same-origin redirects must stay relative.
        if (location) {
          const target = new URL(location, request.url)
          if (target.origin === new URL(request.url).origin) {
            headers.set('location', `${target.pathname}${target.search}${target.hash}`)
          }
        }
        headers.set('x-request-id', scope.requestId)
        status = response.status
        return new Response(response.body, { status, statusText: response.statusText, headers })
      } finally {
        getLogger().info(
          {
            requestId: scope.requestId,
            method: request.method,
            path: new URL(request.url).pathname,
            status,
            durationMs: Date.now() - scope.startedAt,
            ...scope.log,
          },
          'request'
        )
      }
    })
  },
})
