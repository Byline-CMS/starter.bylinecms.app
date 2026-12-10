'use client'

import { createContext, useContext, useEffect, useState } from 'react'

import { usePathname } from '@/lib/navigation'
import { CookieConsentModal } from './cookie-consent'
import { ManageCookieSettings } from './manage-settings'
import type { Locale } from '@/i18n/i18n-config'
import type { CookieSettings } from '../types'

const COOKIE_SETTINGS_KEY = 'cookie_settings'

type ConsentContextType = {
  settings: CookieSettings | null
}

export const ConsentContext = createContext<ConsentContextType>({
  settings: null,
})

export function ConsentProvider({ children, lng }: { children: React.ReactNode; lng: Locale }) {
  const [settings, setSettings] = useState<CookieSettings | null>(null)
  const [showConsentModal, setShowConsentModal] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const savedSettings = localStorage.getItem(COOKIE_SETTINGS_KEY)
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings) as CookieSettings)
    } else {
      setShowConsentModal(true)
    }
  }, [])

  const handleSaveSettings = (newSettings: CookieSettings) => {
    localStorage.setItem(COOKIE_SETTINGS_KEY, JSON.stringify(newSettings))
    setSettings(newSettings)
    setShowConsentModal(false)
    window.location.reload() // Reload to apply script changes
  }

  const isCookiesPage = pathname.endsWith('/legal/cookies')

  return (
    <ConsentContext.Provider value={{ settings }}>
      {children}
      {!showConsentModal && !isCookiesPage ? null : (
        <>
          {showConsentModal && !settings && (
            <CookieConsentModal lng={lng} onSave={handleSaveSettings} />
          )}
          {isCookiesPage && settings && (
            <ManageCookieSettings
              lng={lng}
              currentSettings={settings}
              onSave={handleSaveSettings}
            />
          )}
        </>
      )}
    </ConsentContext.Provider>
  )
}

export const useConsent = () => {
  const context = useContext(ConsentContext)
  if (context != null) {
    return context
  }
  throw new Error('useConsent must be used within a ConsentProvider')
}
