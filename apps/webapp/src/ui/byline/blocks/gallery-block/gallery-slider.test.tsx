import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, it, vi } from 'vitest'

const seen: Array<Record<string, any>> = []
vi.mock('yet-another-react-lightbox', () => ({
  default: (props: Record<string, any>) => {
    seen.push(props)
    return <div data-testid="lightbox" />
  },
}))
vi.mock('yet-another-react-lightbox/plugins/captions', () => ({ default: 'captions' }))
vi.mock('yet-another-react-lightbox/plugins/inline', () => ({ default: 'inline' }))
vi.mock('yet-another-react-lightbox/plugins/slideshow', () => ({ default: 'slideshow' }))
vi.mock('yet-another-react-lightbox/styles.css', () => ({}))
vi.mock('yet-another-react-lightbox/plugins/captions.css', () => ({}))
vi.mock('@/ui/byline/components/richtext-lexical', () => ({ LexicalRichText: () => null }))

import { GallerySlider } from './gallery-slider'

const photo = {
  document: { fields: { title: 'Camp', alt: 'Camp', image: { storageUrl: '/c.jpg' } } },
}
const block = (count: number) => ({
  gallery: { document: { fields: { items: Array.from({ length: count }, () => ({ photo })) } } },
})
const reducedMotion = (reduce: boolean) =>
  vi.stubGlobal('matchMedia', () => ({ matches: reduce }) as MediaQueryList)

afterEach(() => {
  seen.length = 0
  vi.unstubAllGlobals()
})

it('plays through the photographs on its own, with a pause control', () => {
  reducedMotion(false)
  renderToStaticMarkup(<GallerySlider block={block(3)} lng="en" />)
  expect(seen[0].plugins).toContain('slideshow')
  expect(seen[0].slideshow.autoplay).toBe(true)
  expect(seen[0].slideshow.delay).toBeGreaterThanOrEqual(5000)
})

it('stays still for a reader who asked for reduced motion', () => {
  reducedMotion(true)
  renderToStaticMarkup(<GallerySlider block={block(3)} lng="en" />)
  expect(seen[0].slideshow.autoplay).toBe(false)
})

it('renders nothing for a gallery with no photographs', () => {
  reducedMotion(false)
  expect(renderToStaticMarkup(<GallerySlider block={block(0)} lng="en" />)).toBe('')
})
