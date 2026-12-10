'use client'

import { useState } from 'react'

import { Button, Checkbox } from '@byline/ui/react'

import type { CookieSettings } from '../types'

type Props = {
  onClose: () => void
  onSaved: (settings: CookieSettings) => void
  currentSettings?: CookieSettings
}

const defaultSettings: CookieSettings = {
  functional: true,
  performance: true,
  targeting: false,
}

export function CookieSettingsModal({ onClose, onSaved, currentSettings }: Props) {
  const [settings, setSettings] = useState<CookieSettings>(currentSettings ?? defaultSettings)
  const [isPending, setIsPending] = useState(false)

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsPending(true)
    onSaved(settings)
    // The parent will handle closing and reloading.
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-2">
      <div className="bg-white dark:bg-canvas-600 rounded-lg shadow-lg max-w-lg w-full p-6">
        <h2 className="mb-4">Cookie Settings</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center justify-between gap-4 pr-3">
            <div>
              <span className="font-medium">Essential Cookies</span>
              <p className="text-xs text-gray-600 dark:text-gray-200">
                Required for basic website functionality. Always enabled.
              </p>
            </div>
            <Checkbox
              id="essential"
              intent="success"
              name="essential"
              label=""
              reverse
              checked
              disabled
            />
          </div>
          <div className="flex items-center justify-between gap-4 pr-3">
            <div>
              <span className="font-medium">Functional Cookies</span>
              <p className="text-xs text-gray-600 dark:text-gray-200">
                Enable enhanced functionality and personalization including language and theme
                settings. We strongly recommend enabling these cookies for a better experience.
              </p>
            </div>
            <Checkbox
              id="functional"
              label=""
              reverse
              name="functional"
              checked={settings.functional}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, functional: checked as boolean }))
              }
            />
          </div>
          <div className="flex items-center justify-between gap-4 pr-3">
            <div>
              <span className="font-medium">Performance / Analytics Cookies</span>
              <p className="text-xs text-gray-600 dark:text-gray-200">
                Help us understand how visitors interact with our website.
              </p>
            </div>
            <Checkbox
              id="performance"
              name="performance"
              label=""
              reverse
              checked={settings.performance}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, performance: checked as boolean }))
              }
            />
          </div>

          <div className="flex items-center justify-between gap-4 pr-3">
            <div>
              <span className="font-medium">Targeting / Advertising Cookies</span>
              <p className="text-xs text-gray-600 dark:text-gray-200">
                Used to deliver relevant ads and track ad performance.
              </p>
            </div>
            <Checkbox
              id="targeting"
              label=""
              reverse
              name="targeting"
              checked={settings.targeting}
              onCheckedChange={(checked) =>
                setSettings((s) => ({ ...s, targeting: checked as boolean }))
              }
            />
          </div>
          <div className="flex justify-end gap-2 mt-8">
            <Button type="button" onClick={onClose} intent="noeffect" disabled={isPending}>
              Cancel
            </Button>
            <Button type="submit" intent="primary" disabled={isPending}>
              Save Preferences
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
