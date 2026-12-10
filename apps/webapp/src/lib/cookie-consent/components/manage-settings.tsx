'use client'

import { useState } from 'react'

import { Button } from '@byline/ui/react'

import { useTranslations } from '@/i18n/client'
import { CookieSettingsModal } from './cookie-settings'
import type { Locale } from '@/i18n/i18n-config'
import type { CookieSettings } from '../types'

export function ManageCookieSettings({
  lng,
  currentSettings,
  onSave,
}: {
  lng: Locale
  currentSettings: CookieSettings
  onSave: (settings: CookieSettings) => void
}) {
  const { t } = useTranslations('common')
  const [showSettings, setShowSettings] = useState(false)

  return (
    <>
      <div className="border fixed bottom-4 right-2 left-2 md:left-auto md:right-4 z-50 md:w-[400px] bg-white dark:bg-canvas-600 rounded-lg shadow-lg p-6">
        <h3 className="mb-4">{t('Manage cookies settings')}</h3>
        <div className="flex items-center justify-center">
          <Button
            className="w-full"
            type="button"
            onClick={() => {
              setShowSettings(true)
            }}
            intent="primary"
          >
            Settings
          </Button>
        </div>
      </div>

      {showSettings && (
        <CookieSettingsModal
          currentSettings={currentSettings}
          onClose={() => setShowSettings(false)}
          onSaved={(settings) => {
            setShowSettings(false)
            onSave(settings)
          }}
        />
      )}
    </>
  )
}
