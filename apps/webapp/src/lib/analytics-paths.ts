/**
 * Paths the analytics agent and ingestion ignore: the Byline admin, API and
 * sign-in, and Start internals (playbook Part 5). Listed with each explicit
 * locale prefix as well.
 */
export const analyticsIgnoredPaths = ['', '/en', '/th'].flatMap((locale) =>
  ['/admin', '/api', '/sign-in', '/_serverFn', '/telemetry'].map((path) => `${locale}${path}`)
)
