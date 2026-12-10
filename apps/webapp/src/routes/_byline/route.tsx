/**
 * Pathless route definition for everything Byline-rendered (the admin
 * shell and the sign-in page). The `_byline` prefix doesn't contribute
 * to URL paths — `/_byline/content/...` resolves to `/content/...` and
 * `/_byline/content-sign-in` resolves to `/content-sign-in`.
 *
 * This file is intentionally light. The router needs the route definition
 * at startup to build the tree for URL matching, so anything *statically*
 * imported here ends up in the eager module graph (and Vite will
 * modulepreload its dependencies on every page).
 *
 * The component and providers live in the sibling `route.lazy.tsx` —
 * TanStack Router loads that file on demand when a `_byline/*` URL
 * matches, so the editor + admin shell deps stay out of public-route
 * bundles.
 *
 * Registering the Byline admin config has two complementary entry points
 * (both call `defineAdminConfig` idempotently):
 *  - the `beforeLoad` below — covers the *loader* phase, resolving before any
 *    `_byline/*` child loader reads the config;
 *  - the side-effect import in `route.lazy.tsx` — covers component render /
 *    initial hydration, where `beforeLoad` is not re-run.
 * Both use `byline/admin.config` (a dynamic import here), so its module graph
 * stays code-split out of the eager/public bundle — only the tiny `beforeLoad`
 * function is eager.
 */

import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_byline')({
  staticData: { themeContext: 'backend' },
  beforeLoad: async () => {
    // Register the Byline admin config (`defineAdminConfig` runs as a
    // side-effect of importing `byline/admin.config`) before any `_byline/*`
    // child loader reads it. Without this, the SSR pass runs the collection
    // list loader with an empty admin-config registry: the loader derives its
    // field selection from the admin columns, so it fetched only `name` —
    // relation columns (e.g. Bios → category) arrived unpopulated and
    // rendered as em-dashes until a client-side navigation re-ran the loader
    // in the browser (where `route.lazy.tsx` had registered the config).
    // Ported from the upstream bylinecms.dev webapp route.
    await import('../../../byline/admin.config')
  },
})
