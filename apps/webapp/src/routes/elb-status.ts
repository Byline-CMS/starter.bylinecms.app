import { createFileRoute } from '@tanstack/react-router'

// The health check Fly polls (fly.toml http_service.checks), unchanged from the Next site.
export const Route = createFileRoute('/elb-status')({
  server: {
    handlers: {
      GET: () => Response.json({ status: 'okay' }, { headers: { 'Cache-Control': 'no-store' } }),
    },
  },
})
