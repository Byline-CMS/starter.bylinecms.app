// A trip wire for the production build: starts the built server and checks
// over HTTP that a Response thrown from a server function keeps its status.
//
//   pnpm test:built-server-status     (builds first)
//
// The site's database must be running and migrated: Byline connects to it
// and checks its migrations before the server answers its first request.
//
// Unit tests cannot catch this. They run on Node's native Response, while
// Nitro can swap the global for srvx's FastResponse, which lost the status
// (h3js/srvx#343): Byline's sign-in and passkey errors reached the browser as
// 200. `bylineNitroFeatures()` in vite.config.ts turns that off. Run this after
// a Nitro or Byline update; if it fails, the update changed how responses work.
//
// Adapted from Byline's own `apps/webapp/tests/built-server-status`, which
// builds a stub app instead of the site itself.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import { fileURLToPath } from 'node:url'

const app = (file) => fileURLToPath(new URL(`../${file}`, import.meta.url))

// Server-function requests are encoded with seroval, as the client sends them.
const reactRequire = createRequire(import.meta.resolve('@tanstack/react-start'))
const startRequire = createRequire(reactRequire.resolve('@tanstack/start-server-core/package.json'))
const { toJSON } = startRequire('seroval')

const serverDir = app('.output/server/')
assert.ok(existsSync(`${serverDir}index.mjs`), 'No build found: run `pnpm build` first')

// Production server-function ids are hashes; the built resolver maps them to names.
const resolverFile = readdirSync(serverDir).find((file) =>
  file.includes('tanstack-start-server-fn-resolver')
)
assert.ok(resolverFile, 'server-function resolver not found in the build')
const resolver = readFileSync(`${serverDir}${resolverFile}`, 'utf8')
const ids = Object.fromEntries(
  [
    ...resolver.matchAll(/"([0-9a-f]{64})": \{\s*functionName: "(\w+)_createServerFn_handler"/g),
  ].map((match) => [match[2], match[1]])
)
assert.ok(ids.adminSignIn && ids.passkeySignInOptions, 'sign-in server functions not found')

const port = await new Promise((resolve) => {
  const probe = createServer().listen(0, '127.0.0.1', () => {
    const { port } = probe.address()
    probe.close(() => resolve(port))
  })
})
const base = `http://127.0.0.1:${port}`
const envFiles = ['.env', '.env.local']
  .filter((file) => existsSync(app(file)))
  .map((file) => `--env-file=${app(file)}`)
const server = spawn(process.execPath, [...envFiles, `${serverDir}index.mjs`], {
  cwd: app(''),
  // The CSRF middleware accepts server-function calls only from PUBLIC_SERVER_URL.
  // Variables set here win over --env-file.
  env: {
    ...process.env,
    NODE_ENV: 'production',
    HOST: '127.0.0.1',
    PORT: String(port),
    PUBLIC_SERVER_URL: base,
  },
  stdio: ['ignore', 'ignore', 'inherit'],
})

try {
  let ready = false
  for (let attempt = 0; attempt < 150 && !ready; attempt++) {
    // Any HTTP response, whatever its status, means the server is listening.
    ready = await fetch(base, { redirect: 'manual' }).then(
      () => true,
      () => new Promise((resolve) => setTimeout(() => resolve(false), 100))
    )
  }
  assert.ok(ready, 'built server did not start')

  const post = (name, data) =>
    fetch(`${base}/_serverFn/${ids[name]}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-tsr-serverFn': 'true', origin: base },
      body: JSON.stringify(toJSON({ data })),
    })

  // Invalid input is rejected with a thrown 400, before any query of its own.
  const cases = [
    ['adminSignIn', { email: 'not-an-email' }, 400, 'Invalid sign-in input'],
    ['passkeySignInOptions', { unexpected: true }, 400, 'Invalid passkey input'],
  ]
  for (const [name, data, status, body] of cases) {
    const response = await post(name, data)
    assert.notEqual(
      response.status,
      500,
      `${name}: server error. Is the site's database running and migrated? See the server output above.`
    )
    assert.equal(await response.text(), body, `${name}: body`)
    assert.equal(response.status, status, `${name}: status (a 200 means the status was lost)`)
  }
  console.log('Built server: Responses thrown from server functions keep their status.')
} finally {
  server.kill()
}
