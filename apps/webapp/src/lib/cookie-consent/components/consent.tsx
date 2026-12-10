'use client'

import { useConsent } from './consent-provider'
import type { CookieSettings } from '../types'

type ConsentProps = {
  children: React.ReactNode
  category: keyof CookieSettings
}

export function Consent({ children, category }: ConsentProps) {
  const { settings } = useConsent()
  const hasConsent = settings && category && settings[category]
  if (!hasConsent) {
    return null
  }

  return <>{children}</>
}
