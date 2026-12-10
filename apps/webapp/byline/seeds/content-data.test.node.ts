import { expect, it } from 'vitest'

import { sampleMedia, samplePages } from './content-data'

const about = samplePages.find((page) => page.path === 'about')
const text = (locale: 'en' | 'th') =>
  JSON.stringify(about?.content.map((b: any) => b.richText?.[locale]))

it('names a photographer for every sample photograph', () => {
  for (const item of sampleMedia) expect(item.author, item.key).toMatch(/\S/)
})

it('credits every sample photograph on the About page, in both languages', () => {
  expect(text('en')).toContain('Photo credits')
  for (const item of sampleMedia) {
    for (const locale of ['en', 'th'] as const) {
      expect(text(locale), `${item.key} ${locale}`).toContain(item.title)
      expect(text(locale), `${item.key} ${locale}`).toContain(item.author)
    }
  }
})

import { sampleNews, sampleStories } from './content-data'

it('gives every sample story and news item the sidebar a new one starts with', () => {
  const types = (blocks: unknown) => (blocks as Array<{ _type: string }>)?.map((b) => b._type)
  for (const story of sampleStories)
    expect(types(story.fields?.sidebarSecond), story.path).toEqual(['recentStoriesBlock'])
  for (const item of sampleNews)
    expect(types(item.fields?.sidebar), item.path).toEqual(['recentNewsBlock'])
})
