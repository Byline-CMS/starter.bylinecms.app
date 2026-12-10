import { readFileSync } from 'node:fs'

import { parse } from 'dotenv'
import { expect, it } from 'vitest'

it('only commits explicitly public, non-secret environment keys', () => {
  const env = parse(readFileSync('.env'))
  expect(Object.keys(env).length).toBeGreaterThan(0)
  for (const key of Object.keys(env)) {
    expect(key).toMatch(/^VITE_/)
    expect(key).not.toMatch(
      /SECRET|PRIVATE|PASSWORD|TOKEN|CONNECTION_STRING|CLIENT_SECRET|SMTP_USER|ACCESS_KEY/
    )
  }
})
