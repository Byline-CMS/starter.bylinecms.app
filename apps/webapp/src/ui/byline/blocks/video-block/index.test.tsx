import type { PropsWithChildren } from 'react'
import { act } from 'react'

import { createRoot } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@byline/ui/react', () => ({
  Container: ({ children }: PropsWithChildren) => <div>{children}</div>,
  FadeInLift: ({ children }: PropsWithChildren) => <div>{children}</div>,
}))
vi.mock('@/ui/byline/components/richtext-lexical', () => ({ LexicalRichText: () => null }))
vi.mock('@/hooks/use-media-query.ts', () => ({ useMediaQuery: () => false }))

import { VideoBlock } from './index'

const block = () =>
  ({
    _type: 'videoBlock',
    _id: 'teaser',
    showControls: false,
    loop: true,
    autoPlay: false,
    autoPlayInViewPort: false,
    useSourceVideoCaption: true,
    video: {
      document: {
        fields: {
          file: { storageUrl: '/video.mp4', mimeType: 'video/mp4' },
          poster: { storageUrl: '/default.png', imageWidth: 1600, imageHeight: 900 },
        },
      },
    },
    poster: {
      document: {
        fields: {
          image: {
            storageUrl: '/block.png',
            imageWidth: 2740,
            imageHeight: 1543,
            variants: [{ name: 'card', storageUrl: '/card.avif' }],
          },
        },
      },
    },
  }) as any

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  delete document.documentElement.dataset.animations
})

describe('video playback settings', () => {
  it('uses the block poster and dimensions and honours loop and controls', () => {
    const html = renderToStaticMarkup(<VideoBlock id="teaser" block={block()} lng="en" />)
    expect(html).toContain('poster="/card.avif"')
    expect(html).toContain('loop=""')
    expect(html).not.toContain('controls=""')
  })

  it('serves the mobile encode below 768px, before the main source', () => {
    const value = {
      ...block(),
      videoMobile: {
        document: { fields: { file: { storageUrl: '/mobile.mp4', mimeType: 'video/mp4' } } },
      },
    }
    const html = renderToStaticMarkup(<VideoBlock id="teaser" block={value} lng="en" />)
    expect(html.indexOf('src="/mobile.mp4"')).toBeLessThan(html.indexOf('src="/video.mp4"'))
    expect(html).toContain('media="(max-width: 767px)"')
  })

  it('shows controls by default, for a block that stores no setting', () => {
    const { showControls: _unset, ...value } = block()
    const html = renderToStaticMarkup(<VideoBlock id="teaser" block={value} lng="en" />)
    expect(html).toContain('controls=""')
  })

  it('falls back to the video poster when the block has no resolved override', () => {
    const value = { ...block(), poster: undefined, loop: false, showControls: true }
    const html = renderToStaticMarkup(<VideoBlock id="teaser" block={value} lng="en" />)
    expect(html).toContain('poster="/default.png"')
    expect(html).toContain('controls=""')
    expect(html).not.toContain('loop=""')
  })

  it('autoplays in the viewport only when motion is enabled, and disconnects on unmount', () => {
    let notify!: IntersectionObserverCallback
    const disconnect = vi.fn()
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          notify = callback
        }
        observe = vi.fn()
        disconnect = disconnect
      }
    )
    vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => {})
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
    document.documentElement.dataset.animations = 'on'
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
    const container = document.createElement('div')
    document.body.append(container)
    const root = createRoot(container)
    act(() =>
      root.render(
        <VideoBlock
          id="teaser"
          block={{ ...block(), autoPlay: true, autoPlayInViewPort: true }}
          lng="en"
        />
      )
    )
    const enter = () =>
      act(() =>
        notify(
          [{ isIntersecting: true, intersectionRatio: 0.8 } as IntersectionObserverEntry],
          {} as IntersectionObserver
        )
      )
    expect(container.querySelector('video')?.autoplay).toBe(false)
    enter()
    expect(play).toHaveBeenCalledTimes(1)
    document.documentElement.dataset.animations = 'off'
    enter()
    expect(play).toHaveBeenCalledTimes(1)
    expect(pause).toHaveBeenCalled()
    act(() => root.unmount())
    container.remove()
    expect(disconnect).toHaveBeenCalled()
  })
})
