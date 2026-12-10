import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'

vi.mock('@/i18n/client', () => ({ useTranslations: () => ({ t: (key: string) => `t:${key}` }) }))
vi.mock('@/i18n/components/lang-link', () => ({
  LangLink: ({ to, lng: _lng, ...rest }: { to: string; lng: string }) => <a href={to} {...rest} />,
}))
vi.mock('@/context/shared-content-provider', () => ({
  useSharedContentContext: () => ({ recentNews: [], recentStories: [] }),
}))

import { RecentNewsBlock } from './recent-news-block'
import { RecentStoriesBlock } from './recent-stories-block'

function dom(element: React.ReactElement): HTMLElement {
  const host = document.createElement('div')
  host.innerHTML = renderToStaticMarkup(element)
  return host
}
const block = (heading?: string) => ({ _id: '1', _type: 'x', heading }) as any

it('labels the recent blocks in the language of the page', () => {
  const news = dom(<RecentNewsBlock id="a" block={block()} lng="th" />)
  expect(news.querySelector('h2')?.textContent).toBe('t:Recent News')
  expect(news.querySelector('a')?.textContent).toBe('t:View All News')
  const stories = dom(<RecentStoriesBlock id="b" block={block()} lng="th" />)
  expect(stories.querySelector('h2')?.textContent).toBe('t:Recent Stories')
  expect(stories.querySelector('a')?.textContent).toBe('t:View All Stories')
})

it("uses the editor's heading when the block has one", () => {
  expect(
    dom(<RecentNewsBlock id="a" block={block('Latest')} lng="en" />).querySelector('h2')
      ?.textContent
  ).toBe('Latest')
  expect(
    dom(<RecentStoriesBlock id="b" block={block('From the trail')} lng="en" />).querySelector('h2')
      ?.textContent
  ).toBe('From the trail')
})
