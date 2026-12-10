import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { ANALYTICS_AGENT_SOURCE } from '@byline/analytics-agent/source'
import { describe, expect, it } from 'vitest'

const publicAgentPath = fileURLToPath(new URL('../public/b.js', import.meta.url))

// `AnalyticsAgent` loads `/b.js`; without the file every page view is lost
// silently (a 404 behind a deferred script tag). The comparison is by content,
// so a Byline version bump with an unchanged script still passes. When it
// fails, refresh the copy from apps/webapp and commit it:
//   cp node_modules/@byline/analytics-agent/dist/b.js public/b.js
describe('public analytics agent', () => {
  it('matches the standalone artifact from the installed package', () => {
    expect(readFileSync(publicAgentPath, 'utf8')).toBe(ANALYTICS_AGENT_SOURCE)
  })
})
