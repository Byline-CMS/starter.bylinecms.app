import type React from 'react'

import { LangLink } from '@/i18n/components/lang-link'
import { SiteLogo } from '@/ui/components/site-logo'
import type { Locale } from '@/i18n/i18n-config'

export function BrandingDefault({ lng }: { lng: Locale }): React.JSX.Element {
  return (
    <div className="branding flex items-center pl-3 sm:pl-6 pr-4">
      <LangLink
        to="/"
        lng={lng}
        className="no-underline"
        aria-label={import.meta.env.VITE_SITE_NAME}
      >
        <SiteLogo />
      </LangLink>
    </div>
  )
}
