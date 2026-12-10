import '../load-env'
import type { AdminStore } from '@byline/admin'
import { seedSuperAdmin } from '@byline/admin/admin-users'
import { getBylineCore } from '@byline/core'

const target = new URL(process.env.BYLINE_DB_POSTGRES_CONNECTION_STRING ?? '')
if (!['localhost', '127.0.0.1', '[::1]'].includes(target.hostname))
  throw new Error('Seed is restricted to local PostgreSQL')
await import('../server.config')

const email = process.env.BYLINE_SUPERADMIN_EMAIL
const password = process.env.BYLINE_SUPERADMIN_PASSWORD
if (!email || !password)
  throw new Error(
    'Set BYLINE_SUPERADMIN_EMAIL and BYLINE_SUPERADMIN_PASSWORD in the local environment'
  )
await seedSuperAdmin(getBylineCore<AdminStore>().adminStore!, { email, password })
console.log('Local Byline administrator seeded; credentials are in .env.local.')
process.exit(0)
