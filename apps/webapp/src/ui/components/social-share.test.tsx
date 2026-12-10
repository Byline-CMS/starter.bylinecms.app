import { act } from 'react'

import { createRoot, type Root } from 'react-dom/client'
import { afterEach, expect, it, vi } from 'vitest'

vi.mock('@/i18n/client', () => ({ useTranslations: () => ({ t: (key: string) => key }) }))

import { SocialShare } from './social-share'

// React's act() needs this flag outside a test renderer.
;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let root: Root | undefined
let host: HTMLElement | undefined

async function mount(): Promise<HTMLButtonElement> {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => root?.render(<SocialShare title="A week at camp" />))
  return host.querySelector('button') as HTMLButtonElement
}

afterEach(() => {
  act(() => root?.unmount())
  host?.remove()
  vi.unstubAllGlobals()
  Reflect.deleteProperty(navigator, 'share')
  Reflect.deleteProperty(navigator, 'clipboard')
})

it('is one button labelled Share', async () => {
  const button = await mount()
  expect(button.textContent).toBe('Share')
  expect(host?.querySelectorAll('button, a')).toHaveLength(1)
})

it("hands the page to the device's share sheet when there is one", async () => {
  const share = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, 'share', { value: share, configurable: true })
  const button = await mount()
  await act(async () => button.click())
  expect(share).toHaveBeenCalledWith({ title: 'A week at camp', url: window.location.href })
  expect(button.textContent).toBe('Share')
})

it('copies the link and says so when there is no share sheet', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  const button = await mount()
  await act(async () => button.click())
  expect(writeText).toHaveBeenCalledWith(window.location.href)
  expect(button.textContent).toBe('Link copied')
})

it('does not claim a copy that failed', async () => {
  const writeText = vi.fn().mockRejectedValue(new Error('denied'))
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  document.execCommand = vi.fn().mockReturnValue(false)
  const button = await mount()
  await act(async () => button.click())
  expect(button.textContent).toBe('Share')
})
