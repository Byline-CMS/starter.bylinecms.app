import { createMiddleware } from '@tanstack/react-start'

/**
 * Server-function gates. Every server function is a literal
 * `createServerFn(...)` whose first middleware is one of these (playbook
 * §1.4). This is a content-only site: it has no signed-in users of its own,
 * so there is no session boundary (playbook Part 5). Byline's admin session
 * is managed by `@byline/host-tanstack-start` and its own server functions.
 */

/** Served on every surface: root configuration and other neutral reads. */
export const neutralMiddleware = createMiddleware({ type: 'function' }).server(({ next }) => next())

/** The public website: content reads. */
export const frontendSurfaceMiddleware = createMiddleware({ type: 'function' }).server(({ next }) =>
  next()
)
