import { Resolver } from 'node:dns'

import { stdSerializers } from 'pino'

import { getServerConfig } from '../../config'
import { getLogger } from '../logger'

export async function resolveInternalDNS(): Promise<{ ipv6Addresses: string[] }> {
  const config = getServerConfig()
  const domain = config.privateNetworkDomain

  // Create a custom DNS resolver
  const resolver = new Resolver()
  resolver.setServers(['[fdaa::3]']) // Use Fly.io's custom DNS server

  return new Promise((resolve, reject) => {
    resolver.resolve6(domain, (err, addresses) => {
      if (err) {
        return reject(err)
      }
      resolve({ ipv6Addresses: addresses })
    })
  })
}

export async function invalidateClusterCacheTag(tag: string) {
  return await invalidateClusterCache(tag, 'tag')
}

export async function invalidateClusterCacheKey(key: string) {
  return await invalidateClusterCache(key, 'key')
}

export async function invalidateClusterCache(
  value: string,
  type: 'tag' | 'key'
): Promise<{ ip: string; status: 'success' | 'failed' | 'idle'; data?: any; error?: string }[]> {
  const config = getServerConfig()
  const logger = getLogger()
  const endpoint = '/routes/cache'
  const port = config.privateNetworkApplicationPort
  const results: {
    ip: string
    status: 'success' | 'failed' | 'idle'
    data?: any
    error?: string
  }[] = []

  try {
    const { ipv6Addresses } = await resolveInternalDNS()
    if (ipv6Addresses == null || ipv6Addresses.length === 0) {
      logger.error({
        cluster_cache: {
          status: 'failed',
          message: 'no ipv6 addresses found via resolveInternalDNS in clusterInvalidateCache',
          method: 'clusterInvalidateCache',
        },
      })
      results.push({
        ip: 'unknown',
        status: 'failed',
        error: 'no ipv6 addresses found via resolveInternalDNS in clusterInvalidateCache',
      })
    }

    for (const ip of ipv6Addresses) {
      const queryString = type === 'tag' ? `tag=${value}` : `key=${value}`
      const url = `http://[${ip}]:${port}${endpoint}?${queryString}` // Format the URL for IPv6

      try {
        const response = await fetch(url)
        if (response.ok) {
          const data = await response.json()
          logger.info({
            cluster_cache: {
              status: 'success',
              message: 'clusterInvalidateCache successfully called',
              data,
              method: 'clusterInvalidateCache',
            },
          })
          results.push({ ip, status: 'success', data })
        } else {
          logger.error({
            cluster_cache: {
              status: 'failed',
              message: 'response not okay clusterInvalidateCache',
              method: 'clusterInvalidateCache',
              error: `HTTP ${response.status} ${response.statusText}`,
            },
          })
          results.push({
            ip,
            status: 'failed',
            error: `HTTP ${response.status} ${response.statusText}`,
          })
        }
      } catch (error) {
        logger.error({
          cluster_cache: {
            status: 'failed',
            message: 'error in clusterInvalidateCache',
            method: 'clusterInvalidateCache',
            error: stdSerializers.err(error as Error),
          },
        })
        results.push({
          ip,
          status: 'failed',
          error: error instanceof Error ? error.message : 'Unknown error',
        })
      }
    }
  } catch (error) {
    logger.error({
      cluster_cache: {
        status: 'failed',
        message: 'error resolving DNS in clusterInvalidateCache',
        method: 'clusterInvalidateCache',
        error: stdSerializers.err(error as Error),
      },
    })
    results.push({
      ip: 'unknown',
      status: 'failed',
      error: 'error resolving DNS in clusterInvalidateCache',
    })
  }

  return results
}
