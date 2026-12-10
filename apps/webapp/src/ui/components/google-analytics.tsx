import { useEffect } from 'react'

import { usePublicConfig } from '@/config/provider'
import { Consent } from '@/lib/cookie-consent/components/consent'

const GTM_ID = 'GTM-TTX949L'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

function addScript(src: string) {
  if (document.querySelector(`script[src="${src}"]`)) return
  const script = document.createElement('script')
  script.src = src
  script.async = true
  document.head.append(script)
}

function GoogleTags({ measurementId }: { measurementId: string }) {
  useEffect(() => {
    window.dataLayer = window.dataLayer ?? []
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    // gtag's documented shape: the array-like `arguments`, not a plain array.
    function gtag(..._args: unknown[]) {
      // biome-ignore lint/complexity/noArguments: gtag requires the arguments object.
      window.dataLayer?.push(arguments)
    }
    gtag('js', new Date())
    gtag('config', measurementId)
    addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`)
    addScript(`https://www.googletagmanager.com/gtag/js?id=${measurementId}`)
  }, [measurementId])
  return null
}

/**
 * GTM and GA4, only after the visitor accepts performance cookies (owner, 2026-11-06).
 * Loaded from an effect: React does not run a script element it inserts on the client.
 */
export function GoogleAnalytics() {
  const { ga4 } = usePublicConfig()
  if (!ga4.enabled || !ga4.measurementId) return null
  return (
    <Consent category="performance">
      <GoogleTags measurementId={ga4.measurementId} />
    </Consent>
  )
}
