/**
 * Install Byline's core storage in the dedicated local database named by
 * BYLINE_DB_POSTGRES_CONNECTION_STRING.
 *
 * This is the CLI's own baseline step (`@byline/cli` `lib/database/postgres.js`,
 * `applyPostgresBaseline`): `installCoreStorage` from
 * `@byline/db-postgres/migrations` applies the baseline that ships with the
 * installed adapter, or verifies an existing install. `byline setup` cannot run
 * it here because its preflight expects the CLI's own scaffold layout.
 *
 * Like the CLI, it refuses a database that already holds tables Byline does not
 * own. It installs the pgcrypto extension first, which the baseline requires.
 * Re-running it on a Byline database only verifies the install. Search and
 * analytics own their own migration streams, which the app applies at boot.
 *
 *   node --import tsx byline/scripts/db-init.ts
 */
import '../load-env'

import { installCoreStorage } from '@byline/db-postgres/migrations'
import pg from 'pg'

const connectionString = process.env.BYLINE_DB_POSTGRES_CONNECTION_STRING ?? ''
// Local databases only: a hosted database is provisioned by a dump and
// restore of a reviewed local one, never by this script.
const target = new URL(connectionString)
if (
  !['postgres:', 'postgresql:'].includes(target.protocol) ||
  !['localhost', '127.0.0.1', '[::1]'].includes(target.hostname) ||
  target.search
)
  throw new Error('db-init requires local PostgreSQL without connection query overrides')

const client = new pg.Client({ connectionString })
await client.connect()
try {
  const { rows } = await client.query<{ name: string }>(
    `SELECT table_name AS name FROM information_schema.tables
      WHERE table_schema = 'public' AND table_type IN ('BASE TABLE', 'VIEW')`
  )
  const foreign = rows.map((row) => row.name).filter((name) => !name.startsWith('byline_'))
  if (foreign.length > 0) {
    throw new Error(
      `Refusing a database with tables Byline does not own: ${foreign.join(', ')}. ` +
        'Byline needs a dedicated database.'
    )
  }
  // The baseline needs pgcrypto and only checks for it. The CLI installs it
  // while provisioning the database (`provisionPostgresTarget`), so do the
  // same here. It is a trusted extension: the database's owner can install it.
  try {
    await client.query('CREATE EXTENSION IF NOT EXISTS pgcrypto')
  } catch (cause) {
    throw new Error(
      'Could not install the pgcrypto extension, which Byline needs. As a superuser or the ' +
        'database owner, run: CREATE EXTENSION IF NOT EXISTS pgcrypto;',
      { cause }
    )
  }
} finally {
  await client.end()
}

const { applied } = await installCoreStorage(connectionString)
console.log(
  applied.length
    ? `installed core storage versions ${applied.join(', ')}`
    : 'core storage already installed and current'
)
