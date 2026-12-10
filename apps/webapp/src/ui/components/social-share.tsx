'use client'

import { useState } from 'react'

import { Button, CheckIcon } from '@byline/ui/react'

import { useTranslations } from '@/i18n/client'

/**
 * Share the current page with one button.
 *
 * Where the browser has `navigator.share` (phones, Safari, Chrome on Windows) the button opens
 * the device's own share sheet: every app the reader actually has, with no third-party script
 * and no per-network buttons to maintain. Where it does not (Firefox, Chrome on Linux) the
 * button copies the link and its label says so for a moment, because a copy with no feedback
 * reads as a dead button.
 */
export function SocialShare({
  title,
  className,
}: {
  title: string
  className?: string
}): React.JSX.Element {
  const { t } = useTranslations('common')
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = window.location.href

    // Nothing is awaited before `navigator.share`, so it still runs inside the click's user
    // activation.
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url })
        return
      } catch (error) {
        // The reader closed the sheet: not a failure, and nothing to fall back from.
        if (error instanceof DOMException && error.name === 'AbortError') return
        // Anything else (no share target, a permissions policy) falls through to copying.
      }
    }

    // Only confirm what happened: "Link copied" with an empty clipboard is worse than nothing.
    if (!(await copyText(url))) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  // No `aria-label`: the visible text is the accessible name, and it cannot say "Share" or
  // "Copy link" before the click knows which the browser can do. `aria-live` announces the
  // confirmation, which is otherwise a silent change of label.
  return (
    <Button
      type="button"
      size="sm"
      variant="outlined"
      className={className}
      onClick={() => void share()}
    >
      {copied ? <CheckIcon width="16px" height="16px" aria-hidden /> : <ShareIcon />}
      <span aria-live="polite">{copied ? t('Link copied') : t('Share')}</span>
    </Button>
  )
}

/**
 * `navigator.clipboard` needs a secure context and can still be refused by policy, so the
 * older `execCommand` path stays as a last resort: it is synchronous and needs no permission.
 */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fall through.
  }
  const field = document.createElement('textarea')
  field.value = text
  // Off screen, not hidden: a `display: none` field cannot be selected.
  field.setAttribute('aria-hidden', 'true')
  field.style.cssText = 'position:fixed;top:-9999px;opacity:0'
  document.body.appendChild(field)
  field.select()
  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
  }
}

function ShareIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  )
}
