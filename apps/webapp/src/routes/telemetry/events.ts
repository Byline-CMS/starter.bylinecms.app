import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/telemetry/events')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // Switched off: discard direct or stale-agent events too, not just stop the agent.
        if (process.env.BYLINE_ANALYTICS_ENABLED === 'false')
          return new Response(null, { status: 204 })
        const [
          { createAnalyticsEventHandler, localAnalyticsRequestContext, trustedAnalyticsHeaders },
          { getRequestIP },
        ] = await Promise.all([
          import('@byline/host-tanstack-start/integrations/analytics-events'),
          import('@tanstack/react-start/server'),
        ])
        return createAnalyticsEventHandler({
          // Production nginx overwrites these headers from its verified client
          // address and optional Cloudflare country. Direct local requests use
          // the host runtime instead of trusting forwarding headers.
          resolveRequestContext: trustedAnalyticsHeaders({
            clientIpHeader: 'x-byline-client-ip',
            countryHeader: 'x-byline-client-country',
            fallback: localAnalyticsRequestContext({
              resolveClientIp: () => getRequestIP(),
              developmentFallbackClientIp: import.meta.env.DEV ? 'vite-development' : undefined,
            }),
          }),
        })(request)
      },
    },
  },
})
