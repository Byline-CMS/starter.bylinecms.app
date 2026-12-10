import { resolveRoutes } from '@byline/core'

// Content-only site: Byline takes its default routes (playbook Part 5).
export const routes = resolveRoutes({ admin: '/admin', api: '/api', signIn: '/sign-in' })
