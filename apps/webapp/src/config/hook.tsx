'use client'

import { useContext } from 'react'

import { PublicConfigContext } from './provider'

/**
 * This hook is used in client components to access the public configuration.
 * Any component that uses this hook must be a client component (have 'use client' at the top).
 */
export const usePublicConfig = () => {
  const context = useContext(PublicConfigContext)
  if (context != null) {
    return context
  }
  throw new Error('usePublicConfig must be used within a PublicConfigProvider')
}
