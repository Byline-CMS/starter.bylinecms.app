import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'

vi.mock('@/i18n/client', () => ({ useTranslations: () => ({ t: (key: string) => key }) }))
vi.mock('@/i18n/components/lang-link', () => ({
  LangLink: ({ to, lng: _lng, ...rest }: { to: string; lng: string }) => <a href={to} {...rest} />,
}))
const shared = { recentStories: [] as unknown[], recentNews: [] as unknown[] }
vi.mock('@/context/shared-content-provider', () => ({ useSharedContentContext: () => shared }))

import { News } from './news'
import { NewsRow } from './news-row'
import { Stories } from './stories'
import { StoryTile } from './story-tile'
import type { News as NewsItem, Story } from '@/modules/content/types'

const photo = { alt: 'Camp', image: { storageUrl: '/camp.jpg', variants: [] } }
const story = (over: Partial<Story> = {}) =>
  ({
    slug: 'a-week-at-camp',
    title: 'A week at camp',
    summary: 'Snow and early starts.',
    publishedOn: '2026-12-06T00:00:00.000Z',
    featureImage: photo,
    ...over,
  }) as unknown as Story
const news = (over: Partial<NewsItem> = {}) =>
  ({
    slug: 'new-route',
    title: 'New route opened',
    summary: 'The pass is open.',
    publishedOn: '2026-12-01T00:00:00.000Z',
    ...over,
  }) as unknown as NewsItem

function dom(element: React.ReactElement): HTMLElement {
  const host = document.createElement('div')
  host.innerHTML = renderToStaticMarkup(element)
  return host
}

it('a story tile is one link to the story, with its title and photo', () => {
  const host = dom(<StoryTile lng="en" doc={story()} size="lead" />)
  const links = host.querySelectorAll('a')
  expect(links).toHaveLength(1)
  expect(links[0].getAttribute('href')).toBe('/stories/a-week-at-camp')
  expect(host.querySelector('h3')?.textContent).toBe('A week at camp')
  expect(host.querySelector('img')?.getAttribute('alt')).toBe('Camp')
})

it('a story without a feature image has no image element', () => {
  const host = dom(<StoryTile lng="en" doc={story({ featureImage: null as never })} size="small" />)
  expect(host.querySelector('img')).toBeNull()
  expect(host.querySelector('h3')?.textContent).toBe('A week at camp')
})

it('a video story keeps the play overlay', () => {
  const host = dom(<StoryTile lng="en" doc={story({ format: 'video' } as never)} size="small" />)
  expect(host.querySelector('.component--video-play-overlay')).not.toBeNull()
})

it('a news row is one link to the item; the thumbnail is optional', () => {
  const host = dom(<NewsRow lng="en" doc={news()} />)
  expect(host.querySelectorAll('a')).toHaveLength(1)
  expect(host.querySelector('a')?.getAttribute('href')).toBe('/news/new-route')
  expect(host.querySelector('img')).toBeNull()
  const withPhoto = dom(<NewsRow lng="en" doc={news({ featureImage: photo as never })} />)
  expect(withPhoto.querySelector('img')).not.toBeNull()
})

it('the stories and news sections render nothing when there is nothing to show', () => {
  shared.recentStories = []
  shared.recentNews = []
  expect(dom(<Stories lng="en" featured={null} />).innerHTML).toBe('')
  expect(dom(<News lng="en" />).innerHTML).toBe('')
})

it('the stories section leads with the featured story and lists two more', () => {
  shared.recentStories = [
    story({ slug: 'a' }),
    story({ slug: 'f' }),
    story({ slug: 'b' }),
    story({ slug: 'c' }),
  ]
  const host = dom(<Stories lng="en" featured={story({ slug: 'f' })} />)
  const hrefs = [...host.querySelectorAll('a[href^="/stories/"]')].map((a) =>
    a.getAttribute('href')
  )
  expect(hrefs).toEqual(['/stories/f', '/stories/a', '/stories/b'])
  expect(host.querySelector('a[href="/stories"]')?.textContent).toBe('All stories')
})

it('the news section lists up to five items', () => {
  shared.recentNews = [1, 2, 3, 4, 5, 6].map((n) => news({ slug: `n${n}` }))
  const host = dom(<News lng="en" />)
  expect(host.querySelectorAll('a[href^="/news/"]')).toHaveLength(5)
  expect(host.querySelector('a[href="/news"]')?.textContent).toBe('All news')
})

it('writes tile and row dates in the language of the page', () => {
  expect(
    dom(<StoryTile lng="th" doc={story()} size="small" />).querySelector('time')?.textContent
  ).toContain('ธ.ค.')
  expect(dom(<NewsRow lng="th" doc={news()} />).querySelector('time')?.textContent).toContain(
    'ธ.ค.'
  )
  expect(
    dom(<StoryTile lng="en" doc={story()} size="small" />).querySelector('time')?.textContent
  ).toContain('Dec')
})

it('keeps a story tile to elements a link may contain', () => {
  const tile = dom(<StoryTile lng="en" doc={story()} size="lead" />)
  expect(tile.querySelector('span h3')).toBeNull()
  expect(tile.querySelector('h3')?.textContent).toBe('A week at camp')
})
