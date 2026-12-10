import { createServerFn } from '@tanstack/react-start'

import { neutralMiddleware } from './server-fn'

export const getRootConfigFn = createServerFn({ method: 'GET' })
  .middleware([neutralMiddleware])
  .handler(async () => {
    const { getPublicConfig } = await import('@/config')
    return { publicConfig: getPublicConfig() }
  })
