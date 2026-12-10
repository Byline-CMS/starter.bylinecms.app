import { expect, it } from 'vitest'

import { selectHomeStories } from './select-stories'
import type { Story } from '@/modules/content/types'

const s = (slug: string) => ({ slug }) as Story
const slugs = (stories: Story[]) => stories.map((story) => story.slug)

it('leads with the featured story and skips it in the rest', () => {
  const { lead, rest } = selectHomeStories(s('f'), [s('a'), s('f'), s('b'), s('c')])
  expect(lead?.slug).toBe('f')
  expect(slugs(rest)).toEqual(['a', 'b'])
})

it('leads with the most recent story when none is featured', () => {
  const { lead, rest } = selectHomeStories(null, [s('a'), s('b'), s('c')])
  expect(lead?.slug).toBe('a')
  expect(slugs(rest)).toEqual(['b', 'c'])
})

it('shows a single story alone', () => {
  const { lead, rest } = selectHomeStories(null, [s('a')])
  expect(lead?.slug).toBe('a')
  expect(rest).toEqual([])
})

it('has no lead when there are no stories', () => {
  expect(selectHomeStories(null, [])).toEqual({ lead: null, rest: [] })
})
