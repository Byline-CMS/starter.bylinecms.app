import type { ReactNode } from 'react'

import { CookiesProvider } from 'react-cookie'

import { ProgressBarProvider } from '@/context/progress-bar-provider'
import { SiteSettingsProvider } from '@/modules/content/settings/provider'
import type { PublicSiteSettings } from '@/modules/content/settings/@types'

export function SiteProviders({
  settings,
  children,
}: {
  settings: PublicSiteSettings | null
  children: ReactNode
}) {
  return (
    <SiteSettingsProvider settings={settings}>
      <ProgressBarProvider>
        <CookiesProvider defaultSetOptions={{ path: '/' }}>{children}</CookiesProvider>
      </ProgressBarProvider>
    </SiteSettingsProvider>
  )
}
