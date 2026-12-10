import type { ReactElement, ReactNode } from 'react'
import { act, cloneElement } from 'react'

import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@tanstack/react-router', () => ({ useRouter: () => ({ invalidate: vi.fn() }) }))
vi.mock('@byline/host-tanstack-start/server-fns/auth', () => ({ adminSignOut: vi.fn() }))
vi.mock('@byline/host-tanstack-start/server-fns/preview', () => ({
  disablePreviewModeFn: vi.fn(),
  enablePreviewModeFn: vi.fn(),
}))
vi.mock('@byline/ui/react', () => {
  const Icon = () => null
  return {
    Button: ({ render, children }: { render?: ReactElement; children?: ReactNode }) =>
      render ? cloneElement(render, {}, children) : <button type="button">{children}</button>,
    BylineIcon: Icon,
    DocumentIcon: Icon,
    EditIcon: Icon,
    EyeClosedIcon: Icon,
    EyeOpenIcon: Icon,
    SignOutIcon: Icon,
  }
})

import { ContentAdminBar } from './content-admin-bar'

const user = { id: 'user-1', email: 'editor@example.org' } as any

let root: Root | undefined
let host: HTMLElement | undefined

afterEach(() => {
  act(() => root?.unmount())
  document.body.innerHTML = ''
  root = undefined
  host = undefined
})

function render(meta?: { collection: string; id?: string }) {
  // Mirrors the meta element the public routes render (e.g. stories/$slug).
  if (meta) {
    const el = document.createElement('div')
    el.id = 'cms-meta'
    el.setAttribute('data-collection', meta.collection)
    if (meta.id) el.setAttribute('data-id', meta.id)
    document.body.append(el)
  }
  host = document.createElement('div')
  document.body.append(host)
  ;(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true
  act(() => {
    root = createRoot(host as HTMLElement)
    root.render(<ContentAdminBar user={user} admin="/admin" />)
  })
  return host
}

describe('ContentAdminBar', () => {
  it('links to the document a route declares in its cms-meta element', () => {
    const bar = render({ collection: 'stories', id: 'doc-42' })
    expect(bar.querySelector('a[aria-label="Edit document"]')?.getAttribute('href')).toBe(
      '/admin/collections/stories/doc-42'
    )
    expect(bar.querySelector('a[aria-label="Create new document"]')?.getAttribute('href')).toBe(
      '/admin/collections/stories/create'
    )
  })

  it('offers only create on a collection listing', () => {
    const bar = render({ collection: 'news' })
    expect(bar.querySelector('a[aria-label="Edit document"]')).toBeNull()
    expect(bar.querySelector('a[aria-label="Create new document"]')).not.toBeNull()
  })

  it('omits edit and create on a page without cms-meta', () => {
    const bar = render()
    expect(bar.querySelector('a[aria-label="Edit document"]')).toBeNull()
    expect(bar.querySelector('a[aria-label="Create new document"]')).toBeNull()
  })
})
