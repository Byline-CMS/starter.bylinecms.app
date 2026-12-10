import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'

vi.mock('@/i18n/client', () => ({ useTranslations: () => ({ t: (key: string) => key }) }))
vi.mock('@/i18n/components/lang-link', () => ({
  LangLink: ({ to, lng: _lng, ...rest }: { to: string; lng: string }) => <a href={to} {...rest} />,
}))

import { Hero } from './hero'
import type { Media } from '@/modules/content/types'

const image = {
  alt: 'A fjord',
  image: {
    storageUrl: '/fjord.jpg',
    imageWidth: 3000,
    imageHeight: 2000,
    variants: [
      {
        name: 'desktop',
        format: 'avif',
        storageUrl: '/fjord-2100.avif',
        width: 2100,
        height: 1400,
      },
    ],
  },
} as unknown as Media

function dom(element: React.ReactElement): HTMLElement {
  const host = document.createElement('div')
  host.innerHTML = renderToStaticMarkup(element)
  return host
}

it('shows the headline as the page heading', () => {
  const host = dom(<Hero lng="en" headline="Notes from where the road ends" image={null} />)
  expect(host.querySelector('h1')?.textContent).toBe('Notes from where the road ends')
})

it('links to the stories', () => {
  const link = dom(<Hero lng="en" headline="x" image={null} />).querySelector('a')
  expect(link?.getAttribute('href')).toBe('/stories')
  expect(link?.textContent).toBe('Read the stories')
})

it('has no image element without an image', () => {
  expect(dom(<Hero lng="en" headline="x" image={null} />).querySelector('img')).toBeNull()
})

it('has no summary paragraph without a summary', () => {
  expect(dom(<Hero lng="en" headline="x" summary="" image={null} />).querySelector('p')).toBeNull()
  expect(
    dom(<Hero lng="en" headline="x" summary="A field journal" image={null} />).querySelector('p')
      ?.textContent
  ).toBe('A field journal')
})

it('labels each source with the format it holds and loads the image first', () => {
  const host = dom(<Hero lng="en" headline="x" image={image} />)
  const source = host.querySelector('source')
  expect(source?.getAttribute('type')).toBe('image/avif')
  expect(source?.getAttribute('srcset')).toBe('/fjord-2100.avif 2100w')
  expect(host.querySelector('source[type="image/webp"]')).toBeNull()
  const img = host.querySelector('img')
  expect(img?.getAttribute('alt')).toBe('A fjord')
  expect(img?.getAttribute('fetchpriority')).toBe('high')
})
