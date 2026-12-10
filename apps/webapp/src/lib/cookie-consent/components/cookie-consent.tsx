'use client'

import { useState } from 'react'

import { Button } from '@byline/ui/react'

import { useTranslations } from '@/i18n/client'
import { LangLink } from '@/i18n/components/lang-link'
import { CookieSettingsModal } from './cookie-settings'
import type { Locale } from '@/i18n/i18n-config'
import type { CookieSettings } from '../types'

type Props = {
  lng: Locale
  onSave: (settings: CookieSettings) => void
}

export function CookieConsentModal({ lng, onSave }: Props) {
  const { t } = useTranslations('common')
  const [showSettings, setShowSettings] = useState(false)

  const handleAcceptAll = () => {
    onSave({ functional: true, performance: true, targeting: true })
  }

  const handleRejectAll = () => {
    onSave({ functional: false, performance: false, targeting: false })
  }

  return (
    <>
      <div className="border fixed bottom-4 right-2 left-2 md:left-auto md:right-4 z-50 md:w-[525px] bg-white dark:bg-canvas-600 rounded-lg shadow-lg p-6">
        <h2 className="mb-4">{t('We use cookies')}</h2>
        <p className="mb-6 text-sm">
          {t('We use cookies to enhance')}{' '}
          <LangLink
            to="/legal/cookies"
            lng={lng}
            className="underline text-blue-700 dark:text-blue-300"
          >
            {t('Cookies Policy')}.
          </LangLink>
        </p>
        <div className="flex flex-col gap-2">
          <Button type="button" onClick={handleAcceptAll} intent="primary">
            {t('Accept all cookies')}
          </Button>
          <Button type="button" onClick={handleRejectAll} intent="noeffect">
            {t('Necessary cookies only')}
          </Button>
          <button
            type="button"
            onClick={() => setShowSettings(true)}
            className="underline text-sm text-blue-700 dark:text-blue-300 mt-2"
          >
            {t('Manage cookies settings')}
          </button>
        </div>
      </div>

      {showSettings && (
        <CookieSettingsModal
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
