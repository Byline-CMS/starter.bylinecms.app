import { createServerFn } from '@tanstack/react-start'

import { neutralMiddleware } from './server-fn'

export const getRootConfigFn = createServerFn({ method: 'GET' })
  .middleware([neutralMiddleware])
  .handler(async () => {
    const { getPublicConfig } = await import('@/config')
    const { getRequestScope } = await import('./request-scope')
    return { publicConfig: getPublicConfig(), flash: getRequestScope()?.flash }
  })
