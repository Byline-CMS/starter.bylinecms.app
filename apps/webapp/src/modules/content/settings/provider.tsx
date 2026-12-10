'use client'

import { createContext, type ReactNode, useContext } from 'react'

import type { PublicSiteSettings } from './@types'

const NO_PROVIDER = Symbol('no-site-settings-provider')

export const SiteSettingsContext = createContext<PublicSiteSettings | null | typeof NO_PROVIDER>(
  NO_PROVIDER
)

export const SiteSettingsProvider = ({
  settings,
  children,
}: {
  settings: PublicSiteSettings | null
  children: ReactNode
}) => {
  return <SiteSettingsContext value={settings}>{children}</SiteSettingsContext>
}

/** Site settings, or null before the settings singleton has been saved. */
export const useSiteSettings = (): PublicSiteSettings | null => {
  const context = useContext(SiteSettingsContext)
  if (context === NO_PROVIDER) {
    throw new Error('useSiteSettings must be used within a SiteSettingsProvider')
  }
  return context
}
