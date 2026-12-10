import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'

vi.mock('@/ui/byline/render-blocks', () => ({
  RenderBlocks: ({ blocks }: { blocks: unknown[] }) => (
    <div data-testid="blocks">{blocks.length}</div>
  ),
}))

import { HomeSlot } from './home-slot'
import type { Part } from '@/modules/content/types'

const part = {
  slug: 'home-gallery',
  title: 'From the field',
  content: [{ _id: '1', _type: 'richTextBlock' }],
} as unknown as Part

/** Render to markup and parse it, so the assertions read the DOM a browser would build. */
function dom(element: React.ReactElement): HTMLElement {
  const host = document.createElement('div')
  host.innerHTML = renderToStaticMarkup(element)
  return host
}

it('renders nothing without a part', () => {
  expect(dom(<HomeSlot part={undefined} lng="en" />).innerHTML).toBe('')
})

it("renders the part's blocks", () => {
  const host = dom(<HomeSlot part={part} lng="en" />)
  expect(host.querySelector('[data-testid="blocks"]')?.textContent).toBe('1')
})

it("shows the part's title as a heading only when asked", () => {
  expect(dom(<HomeSlot part={part} lng="en" />).querySelector('h2')).toBeNull()
  expect(dom(<HomeSlot part={part} lng="en" heading />).querySelector('h2')?.textContent).toBe(
    'From the field'
  )
})

it('marks an ink slot so its text can be set light', () => {
  const slot = dom(<HomeSlot part={part} lng="en" tone="ink" />).firstElementChild
  expect(slot?.classList.contains('home-slot')).toBe(true)
  expect(slot?.classList.contains('home-slot--ink')).toBe(true)
  expect(
    dom(<HomeSlot part={part} lng="en" />).firstElementChild?.classList.contains('home-slot--ink')
  ).toBe(false)
})

it('puts the dark theme on an ink slot, so every block reads on slate', () => {
  const section = dom(<HomeSlot part={part} lng="en" tone="ink" />).querySelector('section')
  expect(section?.classList.contains('dark')).toBe(true)
  expect(dom(<HomeSlot part={part} lng="en" />).querySelector('section')?.classList).not.toContain(
    'dark'
  )
})
