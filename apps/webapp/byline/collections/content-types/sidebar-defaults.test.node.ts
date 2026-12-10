import { expect, it } from 'vitest'

import { News } from './news/schema'
import { Stories } from './stories/schema'

const starts = (collection: { fields: readonly any[] }, name: string) =>
  (collection.fields.find((field) => field.name === name)?.defaultValue ?? []).map(
    (block: { blockType: string }) => block.blockType
  )

it('starts a new story with recent stories in its second sidebar', () => {
  expect(starts(Stories, 'sidebarSecond')).toEqual(['recentStoriesBlock'])
  expect(starts(Stories, 'sidebarFirst')).toEqual([])
})

it('starts a new news item with recent news in its sidebar', () => {
  expect(starts(News, 'sidebar')).toEqual(['recentNewsBlock'])
})
